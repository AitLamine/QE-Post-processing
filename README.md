# QE Post-processing Lab

Web app that turns raw Quantum ESPRESSO output into ready-to-use figures and tables.
Live at https://qe-post-processing.vercel.app. Post-processing only: no DFT calculation runs here,
and no input files are generated.

## Modules

| Module | Input | Output |
|---|---|---|
| Band structure + DOS plotter | bands.x `.dat.gnu`, dos.x output | figures, CSV |
| Projected DOS plotter | projwfc.x `pdos_atm` files | one figure per species, CSV |
| Effective mass extractor | band data along one k-direction | mass table, fit plots |
| Dielectric function plotter | epsilon.x real and imaginary parts | figures |
| Optical-magnitudes plotter | epsilon.x real and imaginary parts | figures, CSV |
| Tauc-plot / band-gap extractor | epsilon.x real and imaginary parts | figures, gap summary |
| Bader charge analyzer | `ACF.dat` | charge and ionicity tables |
| Hubbard U reader | hp.x output | U and V table |

Figures come as PNG, LaTeX (pgfplots) with a compiled PDF, or both.

The **Feedback** button in the footer sends a message to the developer through Formspree, marked "[QE Lab]".

## Layout

| Path | Role |
|---|---|
| `lib/modules.js` | every module: files, parameters, sample data |
| `lib/translations.js` | French and English text |
| `lib/siliconSample.js`, `lib/gaasSample.js` | sample data computed from published models, made by scripts |
| `components/TaskPage.jsx` | the page shared by all modules (effective mass has its own form) |
| `components/FeedbackModal.jsx` | feedback form: address, app name and email subject are at the top |
| `api/*.py` | one Vercel Python function per module; shared code in `api/_shared.py` |
| `scripts/` | the processing scripts the functions call |
| `scripts/common/pgfplots_export.py` | LaTeX export and PDF compile |
| `scripts/common/bin/` | Tectonic (LaTeX engine) and its offline package cache |

## Rules to keep

1. Text typed by a user goes into LaTeX only through `tex_label()`.
2. A `.tex` containing an uploaded template is returned to the user, never compiled on the server:
   LaTeX can read any file the server process can.
3. PDFs compile offline. A LaTeX package or font that is new to the figures must be added to
   `scripts/common/bin/tectonic-cache`, otherwise the PDF is missing in production.

## Run locally

```bash
npm install
npx vercel dev   # pages + Python functions
npm run lint
```

`npm run dev` serves the pages only. A push to `main` deploys to production.
