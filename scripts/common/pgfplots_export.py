#!/usr/bin/env python3
"""Shared figure-output helpers used by every plotting module: auto-ranged axis limits, a
LaTeX/pgfplots export styled to match the user's own validated paper figures (tick-label
formatting, line widths, legend style, `dat/` subfolder convention for the actual numbers --
see e.g. `Figure-Effective-Mass.tex`'s `dat/ZnO-PBESOL-X-CB1.gnu` references), and a PDF
compile step via the vendored Tectonic engine.

Usage:
    from pgfplots_export import auto_range, Curve, export_pgfplots

    curves = [Curve(x=energies, y=alpha_x, label="X"), Curve(x=energies, y=alpha_y, label="Y")]
    dat_paths = export_pgfplots("figure.tex", curves, xlabel="Energy (eV)",
                                 ylabel=r"$(\\alpha h\\nu)^2$", legend=True,
                                 legend_position="north east")
    # dat_paths: the per-curve data files written to <same dir>/dat/ -- add these to your
    # module's own output-file list so they end up in the result zip alongside the .tex.
"""

import math
import os
import re
import shutil
import subprocess
import sys
import tempfile
from dataclasses import dataclass
from typing import Iterable, Optional, Sequence

PLACEHOLDER_TOKEN = "%%PGFPLOTS_AXIS%%"

# Vendored self-contained LaTeX engine (github.com/tectonic-typesetting/tectonic) -- no system
# TeX Live needed, so this runs the same way in a Vercel Python function as it does locally.
_TECTONIC_PATH = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bin", "tectonic")

# Tectonic normally lazy-fetches its TeX package bundle (fonts, .sty/.code.tex files) over the
# network on first use and caches it under $XDG_CACHE_HOME/tectonic. On a cold Vercel function
# container that cache is always empty, and a from-scratch fetch takes ~3 minutes (confirmed by
# timing it directly) -- far past this module's own subprocess timeout, so every production PDF
# compile was silently timing out and being swallowed by the except-Exception below. Fix: ship a
# pre-populated cache (every file actually touched by this app's two LaTeX templates -- the
# shared pgfplots template below and tauc_latex_export.py's independent one -- captured by
# compiling one real document from each with network enabled) and point XDG_CACHE_HOME at a
# writable copy of it, so compiles are fully offline and finish in ~1s instead of failing.
_TECTONIC_CACHE_SRC = os.path.join(os.path.dirname(os.path.abspath(__file__)), "bin", "tectonic-cache")
_TECTONIC_CACHE_RUNTIME = "/tmp/tectonic-cache-home"


def _tectonic_cache_env(env):
    """Copy the bundled offline Tectonic cache to a writable /tmp dir (once per container --
    skipped if already present from an earlier warm invocation) and point XDG_CACHE_HOME at it.
    No-op (silently) if the bundled cache wasn't shipped for some reason, leaving Tectonic to
    fall back to its normal network-fetch behavior.

    The copy goes to a private folder first and is renamed into place, so a second request
    arriving during the copy (or a container stopped halfway) can never see a partial cache.
    """
    if not os.path.isdir(_TECTONIC_CACHE_SRC):
        return env
    cache_root = os.path.join(_TECTONIC_CACHE_RUNTIME, "tectonic")
    if not os.path.isdir(cache_root):
        os.makedirs(_TECTONIC_CACHE_RUNTIME, exist_ok=True)
        staging = tempfile.mkdtemp(prefix="staging-", dir=_TECTONIC_CACHE_RUNTIME)
        try:
            shutil.copytree(_TECTONIC_CACHE_SRC, staging, dirs_exist_ok=True)
            os.rename(staging, cache_root)
        except OSError:
            shutil.rmtree(staging, ignore_errors=True)
            if not os.path.isdir(cache_root):  # not just a concurrent request winning the race
                raise
    env["XDG_CACHE_HOME"] = _TECTONIC_CACHE_RUNTIME
    return env

DEFAULT_LINE_WIDTH = 1.5


@dataclass
class Curve:
    x: Sequence[float]
    y: Sequence[float]
    label: str = ""
    color: Optional[str] = None
    dashed: bool = False
    marker: Optional[str] = None  # a MARKER_STYLES key: draw points only, no connecting line


# GUI marker name -> (matplotlib marker, pgfplots mark), so the PNG and the LaTeX/PDF versions
# of one figure always use the same symbol.
MARKER_STYLES = {
    "circle": ("o", "*"),
    "square": ("s", "square*"),
    "triangle": ("^", "triangle*"),
    "diamond": ("D", "diamond*"),
}

LINE_WIDTH_LIMITS = (0.2, 6.0)


def resolve_line_width(value, default: float) -> float:
    """The student's line width in pt if it is a number inside LINE_WIDTH_LIMITS, else `default`."""
    try:
        width = float(str(value).strip().replace(",", "."))  # "0,8" is how French users type 0.8
    except (TypeError, ValueError):
        return default
    return width if LINE_WIDTH_LIMITS[0] <= width <= LINE_WIDTH_LIMITS[1] else default


# ---------------------------------------------------------------------------
# Student-typed text (legend labels, k-point names, material/direction labels) inside LaTeX.
# TeX can read files and run macros, so typed text is only ever passed through as literal
# characters, plus simple math built from the commands listed here.
# ---------------------------------------------------------------------------

_TEX_ESCAPES = {
    "\\": r"\textbackslash{}", "{": r"\{", "}": r"\}", "$": r"\$", "&": r"\&", "#": r"\#",
    "%": r"\%", "_": r"\_", "^": r"\textasciicircum{}", "~": r"\textasciitilde{}",
}
_SAFE_MATH_COMMANDS = set(
    "alpha beta gamma delta epsilon varepsilon zeta eta theta kappa lambda mu nu xi pi rho sigma "
    "tau phi varphi chi psi omega Gamma Delta Theta Lambda Xi Pi Sigma Phi Psi Omega "
    "mathrm mathbf mathit parallel perp bar hat vec times cdot pm to rightarrow infty prime "
    "circ".split()
)
_MATH_SPLIT_RE = re.compile(r"(\$[^$]*\$)")
_BARE_GREEK_RE = re.compile(r"\\(Gamma|Delta|Lambda|Sigma|Omega)\b")


def _is_safe_math(segment: str) -> bool:
    body = segment[1:-1]
    if "^^" in body:  # TeX's character-code notation can spell a backslash
        return False
    commands = re.findall(r"\\([A-Za-z]+)", body)
    if any(c not in _SAFE_MATH_COMMANDS for c in commands):
        return False
    rest = re.sub(r"\\[A-Za-z]+", "", body)
    if not re.fullmatch(r"[A-Za-z0-9 _^{}+\-=.,()/*'<>|\[\]:]*", rest):
        return False
    depth = 0
    for ch in rest:
        depth += (ch == "{") - (ch == "}")
        if depth < 0:
            return False
    return depth == 0


def tex_label(text) -> str:
    """`text` as a safe LaTeX label: `$...$` made only of simple math stays math (so
    `Zn$_{0.9}$Mg$_{0.1}$O` works), a bare `\\Gamma`-style k-point name becomes math, and
    everything else is escaped and shows up exactly as typed.
    """
    out = []
    for part in _MATH_SPLIT_RE.split(str(text or "").replace("\n", " ").replace("\r", " ")):
        if len(part) >= 2 and part[0] == part[-1] == "$" and _is_safe_math(part):
            out.append(re.sub(r"\\to\b", r"\\rightarrow", part))  # TikZ redefines \to
            continue
        pos = 0
        for m in _BARE_GREEK_RE.finditer(part):
            out.append("".join(_TEX_ESCAPES.get(ch, ch) for ch in part[pos:m.start()]))
            out.append(f"${m.group(0)}$")
            pos = m.end()
        out.append("".join(_TEX_ESCAPES.get(ch, ch) for ch in part[pos:]))
    return "".join(out)


def mpl_label(text) -> str:
    """The same rule for the matplotlib (PNG) version of a figure: simple math is kept, any
    other `$` is a literal dollar sign instead of a "cannot parse" error for the whole figure.
    """
    out = []
    for part in _MATH_SPLIT_RE.split(str(text or "")):
        if len(part) >= 2 and part[0] == part[-1] == "$" and _is_safe_math(part):
            out.append(part)
        else:
            out.append(_BARE_GREEK_RE.sub(lambda m: f"${m.group(0)}$", part.replace("$", r"\$")))
    return "".join(out)


#  pgfplots computes tick-label precision/positions from the axis span; an extremely narrow but
# non-zero span (e.g. 1e-10 eV) can blow past TeX's internal dimension limit ("Dimension too
# large") during that computation, well before the span is literally zero. No physically
# meaningful axis in this app needs finer resolution than this, so a degenerate-but-nonzero
# range gets widened to a sane floor instead of being handed to pgfplots as-is.
MIN_AXIS_SPAN = 1e-6


def _widen_if_degenerate(lo: float, hi: float) -> tuple:
    if hi - lo < MIN_AXIS_SPAN:
        mid = (lo + hi) / 2
        return (mid - MIN_AXIS_SPAN / 2, mid + MIN_AXIS_SPAN / 2)
    return (lo, hi)


def auto_range(values: Iterable[float], pad_frac: float = 0.01):
    """[min, max] of `values` padded by `pad_frac` of the span on each side.

    Falls back to a +/-1 window if all values are equal (zero span), so the axis never
    collapses to a single point.
    """
    values = [v for v in values if v == v]  # drop NaN
    if not values:
        return (0.0, 1.0)
    lo, hi = min(values), max(values)
    span = hi - lo
    if span == 0:
        return (lo - 1, hi + 1)
    pad = span * pad_frac
    return _widen_if_degenerate(lo - pad, hi + pad)


def resolve_range(explicit_range: Optional[str], values: Iterable[float], pad_frac: float = 0.01):
    """Manual override (`"min,max"` string) wins; otherwise auto_range(values)."""
    if explicit_range:
        parts = [p.strip() for p in explicit_range.split(",")]
        if len(parts) == 2:
            try:
                lo, hi = float(parts[0]), float(parts[1])
                if hi > lo:
                    return _widen_if_degenerate(lo, hi)
            except ValueError:
                pass
    return auto_range(values, pad_frac)


# Legend position -> pgfplots (at, anchor). pgfplots cannot choose a free spot itself, so "best"
# is resolved by _best_legend_position(); its entry here is the usual middle-right placement.
_LEGEND_POS_TO_PGF = {
    "best": ("(0.98,0.5)", "north east"),
    "upper right": ("(0.98,0.97)", "north east"),
    "upper left": ("(0.02,0.97)", "north west"),
    "lower right": ("(0.98,0.03)", "south east"),
    "lower left": ("(0.02,0.03)", "south west"),
    "outside": ("(1.03,0.5)", "west"),
}

# The same positions for matplotlib's legend(). "outside" needs an explicit anchor box.
_LEGEND_POS_TO_MPL = {
    "outside": {"loc": "center left", "bbox_to_anchor": (1.02, 0.5)},
}


def normalize_legend_position(position) -> str:
    position = str(position or "").strip().lower()
    return position if position in _LEGEND_POS_TO_PGF else "best"


# Rough area each candidate covers, as (x0, x1, y0, y1) fractions of the axis, in order of
# preference (the first one wins a tie).
_LEGEND_BOXES = {
    "best": (0.58, 1.0, 0.28, 0.52),
    "upper right": (0.58, 1.0, 0.75, 1.0),
    "upper left": (0.0, 0.42, 0.75, 1.0),
    "lower right": (0.58, 1.0, 0.0, 0.25),
    "lower left": (0.0, 0.42, 0.0, 0.25),
}


def _best_legend_position(curves, xlim, ylim) -> str:
    """The candidate position whose area holds the fewest data points."""
    xspan, yspan = xlim[1] - xlim[0], ylim[1] - ylim[0]
    if xspan <= 0 or yspan <= 0:
        return "best"
    hits = dict.fromkeys(_LEGEND_BOXES, 0)
    for curve in curves:
        for x, y in zip(curve.x, curve.y):
            fx, fy = (x - xlim[0]) / xspan, (y - ylim[0]) / yspan
            for name, (x0, x1, y0, y1) in _LEGEND_BOXES.items():
                hits[name] += x0 <= fx <= x1 and y0 <= fy <= y1
    return min(_LEGEND_BOXES, key=hits.get)


def mpl_legend_kwargs(position) -> dict:
    position = normalize_legend_position(position)
    return dict(_LEGEND_POS_TO_MPL.get(position, {"loc": position}))


def _tick_precision(values: Sequence[float]) -> int:
    """Decimals for the tick labels of an axis with these limits: 0 if both are (near-enough)
    integers, else 2 -- matches the precision=0 / precision=2 split seen across the user's own
    figures (bands/DOS axes use precision=0, Tauc/pDOS-style axes use precision=2). A narrow
    axis (an effective-mass fit spans a few meV) gets more, so neighbouring ticks never round
    to the same number.
    """
    span = max(values) - min(values)
    needed = math.ceil(-math.log10(span / 6)) if span > 0 else 0  # about 6 ticks per axis
    if needed <= 0 and all(abs(v - round(v)) < 1e-6 for v in values if v == v):
        return 0
    return min(max(2, needed), 8)


def _write_dat_file(dat_dir: str, name: str, x: Sequence[float], y: Sequence[float]) -> str:
    os.makedirs(dat_dir, exist_ok=True)
    path = os.path.join(dat_dir, f"{name}.dat")
    with open(path, "w") as f:
        for xi, yi in zip(x, y):
            f.write(f"{xi:.6g}\t{yi:.6g}\n")
    return path


def _default_axis_block(curves: Sequence[Curve], curve_dat_names: Sequence[str], xlabel: str,
                         ylabel: str, xlim, ylim, legend: bool, legend_position: str,
                         line_width: float, xtick_labels: Optional[Sequence] = None,
                         title: Optional[str] = None) -> str:
    x_precision = _tick_precision([xlim[0], xlim[1]])
    y_precision = _tick_precision([ylim[0], ylim[1]])
    lines = [
        r"\begin{axis}[",
        "    x tick label style={/pgf/number format/.cd, fixed, fixed zerofill, "
        f"precision={x_precision}, /tikz/.cd}},",
        "    y tick label style={/pgf/number format/.cd, fixed, fixed zerofill, "
        f"precision={y_precision}, /tikz/.cd}},",
        f"    xlabel={{{xlabel}}},",
        f"    ylabel={{{ylabel}}},",
        f"    xmin={xlim[0]:.6g}, xmax={xlim[1]:.6g},",
        f"    ymin={ylim[0]:.6g}, ymax={ylim[1]:.6g},",
        f"    line width={line_width:.2f},",
        "    width=10cm, height=7cm,",
        "    xlabel near ticks, ylabel near ticks,",
        "    minor x tick num=4, minor y tick num=4,",
    ]
    if title:
        lines.append(f"    title={{{tex_label(title)}}},")
    if xtick_labels:
        # High-symmetry k-path ticks (e.g. Gamma/M/K), matching Figure-Bands-Dos-PBESOL.tex's
        # own xtick/xticklabels convention instead of leaving plain numeric k-distance ticks.
        lines.append(f"    xtick={{{','.join(f'{p:.6g}' for p, _ in xtick_labels)}}},")
        lines.append(f"    xticklabels={{{', '.join('{' + tex_label(l) + '}' for _, l in xtick_labels)}}},")
    if legend and any(c.label for c in curves):
        position = normalize_legend_position(legend_position)
        if position == "best":
            position = _best_legend_position(curves, xlim, ylim)
        at, anchor = _LEGEND_POS_TO_PGF[position]
        lines.append(
            "    legend cell align={left}, "
            f"legend style={{draw=none, fill=none, at={{{at}}}, anchor={anchor}}},"
        )
    lines.append("]")
    for curve, dat_name in zip(curves, curve_dat_names):
        style = curve.color or "blue"
        if curve.dashed:
            style += ", dashed"
        if curve.marker:
            _, pgf_mark = MARKER_STYLES.get(curve.marker, MARKER_STYLES["circle"])
            style += f", only marks, mark={pgf_mark}, mark size=1.8pt"
        else:
            style += ", line cap=round, mark=none"
        if not (legend and curve.label):
            # pgfplots pairs legend entries with plots in drawing order, so an unlabeled
            # reference line has to be excluded explicitly or it takes the first curve's entry
            # and shifts every label after it onto the wrong curve.
            style += ", forget plot"
        lines.append(rf"\addplot [{style}] table[col sep=tab] {{dat/{dat_name}.dat}};")
        if legend and curve.label:
            lines.append(f"\\addlegendentry{{{tex_label(curve.label)}}}")
    lines.append(r"\end{axis}")
    return "\n".join(lines)


def export_pgfplots(output_path: str, curves: Sequence[Curve], xlabel: str, ylabel: str,
                     xlim=None, ylim=None, legend: bool = True, legend_position: str = "best",
                     line_width: float = DEFAULT_LINE_WIDTH,
                     template_path: Optional[str] = None,
                     xtick_labels: Optional[Sequence] = None,
                     title: Optional[str] = None):
    """Write a standalone .tex file plotting `curves` with pgfplots, styled to match the user's
    own paper figures: fixed-precision tick labels, `line cap=round`, `xlabel/ylabel near
    ticks`, and each curve's data in its own file under a `dat/` subfolder next to the .tex
    (exactly the convention `Figure-Effective-Mass.tex` etc. already use), rather than
    inlining coordinates directly in the .tex.

    If `template_path` is given, its content is used verbatim except that the token
    `%%PGFPLOTS_AXIS%%` (if present) is replaced with the generated `axis` environment; the
    axis is appended after the template's content if the token is missing, with a warning
    comment so the mismatch is visible rather than silently swallowed.

    Returns the list of `.dat` file paths written (add these to your module's own output-file
    list so they end up in the result zip alongside the .tex).
    """
    all_x = [v for c in curves for v in c.x]
    all_y = [v for c in curves for v in c.y]
    xlim = xlim or auto_range(all_x)
    ylim = ylim or auto_range(all_y)

    dat_dir = os.path.join(os.path.dirname(output_path) or ".", "dat")
    base_name = os.path.splitext(os.path.basename(output_path))[0]
    dat_paths = []
    curve_dat_names = []
    for i, curve in enumerate(curves):
        dat_name = f"{base_name}-{i + 1}" if len(curves) > 1 else base_name
        dat_paths.append(_write_dat_file(dat_dir, dat_name, curve.x, curve.y))
        curve_dat_names.append(dat_name)

    axis_block = _default_axis_block(curves, curve_dat_names, xlabel, ylabel, xlim, ylim,
                                      legend, legend_position, line_width, xtick_labels, title)

    if template_path:
        with open(template_path, "r") as f:
            template = f.read()
        if PLACEHOLDER_TOKEN in template:
            content = template.replace(PLACEHOLDER_TOKEN, axis_block)
        else:
            content = (
                template
                + "\n% WARNING: uploaded template had no %%PGFPLOTS_AXIS%% token;"
                " generated axis appended below instead of being merged in.\n"
                + "\\begin{tikzpicture}\n" + axis_block + "\n\\end{tikzpicture}\n"
            )
    else:
        content = (
            "\\documentclass{standalone}\n"
            "\\usepackage[dvipsnames]{xcolor}\n"
            "\\usepackage{pgfplots}\n"
            "\\pgfplotsset{compat=1.18}\n"
            "\\begin{document}\n"
            "\\begin{tikzpicture}\n"
            f"{axis_block}\n"
            "\\end{tikzpicture}\n"
            "\\end{document}\n"
        )

    with open(output_path, "w") as f:
        f.write(content)

    return dat_paths


# The only variables the LaTeX process needs. It never gets the server's own environment.
_TECTONIC_ENV_KEYS = (
    "PATH", "HOME", "TMPDIR", "LANG", "SSL_CERT_FILE",
    "HTTP_PROXY", "HTTPS_PROXY", "NO_PROXY", "http_proxy", "https_proxy", "no_proxy",
)


def compile_pgfplots_to_pdf(tex_path: str, timeout: int = 60, custom_template: bool = False):
    """Best-effort: compile `tex_path` to a PDF alongside it with the vendored Tectonic engine.
    `tex_path`'s sibling `dat/` folder (written by export_pgfplots) is picked up automatically
    since Tectonic runs with `tex_path`'s directory as its working directory.

    `custom_template=True` skips the compile: LaTeX can read any file the process can, so a
    .tex containing an uploaded template is returned to the student to compile, never run here
    (Tectonic's --untrusted only turns off shell commands, not file reads).

    Returns the PDF path on success, or None on failure. Never raises: a failed PDF compile
    should not break an otherwise-successful PNG/`.tex` result, so the caller can just skip
    adding the PDF. The reason is printed to stderr so it shows up in the server logs.
    """
    if custom_template or not os.path.exists(_TECTONIC_PATH):
        return None
    pdf_path = os.path.splitext(tex_path)[0] + ".pdf"
    env = {k: os.environ[k] for k in _TECTONIC_ENV_KEYS if k in os.environ}
    env.setdefault("SSL_CERT_FILE", "/etc/ssl/certs/ca-certificates.crt")
    try:
        env = _tectonic_cache_env(env)
        subprocess.run(
            [_TECTONIC_PATH, "--untrusted", os.path.basename(tex_path)],
            cwd=os.path.dirname(tex_path) or ".",
            env=env, capture_output=True, text=True, timeout=timeout, check=True,
        )
    except Exception as e:  # noqa: BLE001 - best-effort by design, see docstring
        detail = getattr(e, "stderr", None) or str(e)
        if isinstance(detail, bytes):
            detail = detail.decode("utf-8", "replace")
        tail = " | ".join(detail.strip().splitlines()[-4:])
        print(f"PDF compile failed for {os.path.basename(tex_path)}: {tail}", file=sys.stderr)
        return None
    return pdf_path if os.path.exists(pdf_path) else None
