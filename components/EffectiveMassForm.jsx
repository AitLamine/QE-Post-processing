'use client'
import { useState } from 'react'
import UploadWidget from './UploadWidget'
import FileSlot from './FileSlot'
import JobStatusIndicator from './JobStatusIndicator'
import SampleDataLink from './SampleDataLink'
import { useLang } from '@/lib/LangContext'
import { LEGEND_POSITION_PARAM, MARKER_STYLE_PARAM } from '@/lib/modules'
import { paramLabel, paramOptionLabel } from '@/lib/translations'
import { GAAS_BANDS_GNU, GAAS_SAMPLE } from '@/lib/gaasSample'

const AXIS_LABELS = { x: 'X-direction', y: 'Y-direction', z: 'Z-direction' }
const BOHR_TO_ANGSTROM = 0.529177210903

// Processes exactly one k-direction per submission (not 1-3 batched into one request): a
// student wanting more than one direction runs this module once per direction. Batching
// multiple directions into one request was the single biggest risk of hitting a serverless
// function timeout in this app, since each direction chains 6+ subprocess calls on its own.
//
// Only ever takes typed lattice constant + VBM band index (never raw QE .in/.out files,
// upload or paste): those files carry the full crystal structure (ibrav/celldm/atomic
// positions), which is exactly the kind of data the per-field privacy model elsewhere in this
// app is built to avoid asking for. The "derive instead" helpers below do the same
// Bohr->Angstrom / nelec->band-index arithmetic the old file-based auto mode did, from typed
// numbers instead of uploaded structure files.
//
// The real backend (api/effective-mass.py) expects a richer multi-file contract than the
// generic flat-upload TaskPage flow can express, so this module gets its own form.
export default function EffectiveMassForm({ module }) {
  const { t, lang } = useLang()
  const [directionAxis, setDirectionAxis] = useState('x')
  const [customLabel, setCustomLabel] = useState('')
  const [bandFile, setBandFile] = useState([])
  const [latticeConstant, setLatticeConstant] = useState('')
  const [showCelldmHelper, setShowCelldmHelper] = useState(false)
  const [celldm1Bohr, setCelldm1Bohr] = useState('')
  const [vbmIndex, setVbmIndex] = useState('')
  const [showNelecHelper, setShowNelecHelper] = useState(false)
  const [nelec, setNelec] = useState('')
  const [noncolin, setNoncolin] = useState(false)
  const [nBandsBelowVbm, setNBandsBelowVbm] = useState(3)
  const [nBandsAboveCbm, setNBandsAboveCbm] = useState(3)
  const [pointsAroundExtremum, setPointsAroundExtremum] = useState(10)
  const [materialLabel, setMaterialLabel] = useState('')
  const [figureFormat, setFigureFormat] = useState('PNG')
  const [xRange, setXRange] = useState('')
  const [yRange, setYRange] = useState('')
  const [legendPosition, setLegendPosition] = useState(LEGEND_POSITION_PARAM.default)
  const [markerStyle, setMarkerStyle] = useState(MARKER_STYLE_PARAM.default)
  const [lineWidth, setLineWidth] = useState('')
  const [templateFile, setTemplateFile] = useState([])
  const [jobStatus, setJobStatus] = useState('idle')
  const [error, setError] = useState('')
  const [sampleTrigger, setSampleTrigger] = useState(0)

  // Labels this form shares with the generic pages come from the module's own parameter list.
  const label = (id) => paramLabel(module, module.parameters.find((p) => p.id === id), lang)
  const options = (param) => param.options.map((opt) => (
    <option key={opt} value={opt}>{paramOptionLabel(module, param, opt, lang)}</option>
  ))

  const directionLabel = directionAxis === 'custom' ? customLabel.trim() : AXIS_LABELS[directionAxis]

  const canSubmit =
    jobStatus !== 'processing' &&
    directionLabel &&
    bandFile.length > 0 &&
    latticeConstant !== '' &&
    vbmIndex !== ''

  function handleCelldm1Change(value) {
    setCelldm1Bohr(value)
    const parsed = parseFloat(value)
    if (!Number.isNaN(parsed)) setLatticeConstant((parsed * BOHR_TO_ANGSTROM).toFixed(6))
  }

  function handleNelecChange(value, noncolinValue) {
    setNelec(value)
    const parsed = parseFloat(value)
    if (!Number.isNaN(parsed)) setVbmIndex(String(Math.round(parsed / (noncolinValue ? 1 : 2))))
  }

  function handleSampleClick() {
    setSampleTrigger((n) => n + 1)
    setDirectionAxis('x')
    setLatticeConstant(GAAS_SAMPLE.latticeConstant)
    setVbmIndex(GAAS_SAMPLE.vbmIndex)
    setNBandsBelowVbm(GAAS_SAMPLE.nBandsBelowVbm)
    setNBandsAboveCbm(GAAS_SAMPLE.nBandsAboveCbm)
    setPointsAroundExtremum(10)
    setMaterialLabel(GAAS_SAMPLE.materialLabel)
    setXRange('')
    setYRange('')
  }

  async function handleSubmit() {
    setError('')
    setJobStatus('processing')
    try {
      const formData = new FormData()
      formData.append('moduleId', module.id)
      formData.append('moduleTitle', module.title)

      const parameters = {
        directionLabel,
        latticeConstant,
        vbmIndex,
        nBandsBelowVbm, nBandsAboveCbm, pointsAroundExtremum,
        materialLabel,
        figureFormat,
        xRange, yRange,
        legendPosition, markerStyle, lineWidth,
      }
      formData.append('parameters', JSON.stringify(parameters))

      if (bandFile[0]) formData.append('bandFile', bandFile[0])
      if (templateFile[0]) formData.append('templateFile', templateFile[0])

      const res = await fetch(module.apiEndpoint, { method: 'POST', body: formData })
      if (!res.ok) {
        let message = `Server returned ${res.status}`
        try {
          const body = await res.json()
          if (body?.error) message = body.error
        } catch {}
        throw new Error(message)
      }

      const blob = await res.blob()
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = `${module.title.replace(/[^a-z0-9]+/gi, '-')}-Results.zip`
      document.body.appendChild(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
      setJobStatus('done')
    } catch (err) {
      setError(err.message || t('errorMessage'))
      setJobStatus('failed')
    }
  }

  return (
    <div>
      <div className="section-block">
        <h2>{t('emSectionDirection')}</h2>
        <p className="manual-help">{t('emIntro')}</p>
        <div className="param-field">
          <label>{t('emDirection')}</label>
          <select value={directionAxis} onChange={(e) => setDirectionAxis(e.target.value)}>
            <option value="x">{t('emDirectionX')}</option>
            <option value="y">{t('emDirectionY')}</option>
            <option value="z">{t('emDirectionZ')}</option>
            <option value="custom">{t('emDirectionCustom')}</option>
          </select>
        </div>
        {directionAxis === 'custom' && (
          <div className="param-field">
            <label>{t('emCustomLabel')}</label>
            <input type="text" value={customLabel} placeholder={t('emCustomPlaceholder')}
                   onChange={(e) => setCustomLabel(e.target.value)} />
          </div>
        )}

        <FileSlot label={t('emBandFile')} filename="band-data.dat.gnu"
                  placeholder={'0.000000  -5.432100\n0.012345  -5.431000\n...'}
                  sampleText={GAAS_BANDS_GNU} fillTrigger={sampleTrigger}
                  onFilesChange={setBandFile} />

        <div className="param-field" style={{ marginTop: 12 }}>
          <label>{t('emLattice')}</label>
          <input type="text" value={latticeConstant} onChange={(e) => setLatticeConstant(e.target.value)} />
          <button type="button" className="link-button"
                  onClick={() => setShowCelldmHelper((v) => !v)}>
            {t(showCelldmHelper ? 'emHide' : 'emCelldmHelper')}
          </button>
          {showCelldmHelper && (
            <div className="param-field" style={{ marginTop: 4 }}>
              <label>{t('emCelldm')}</label>
              <input type="text" value={celldm1Bohr} onChange={(e) => handleCelldm1Change(e.target.value)} />
            </div>
          )}
        </div>

        <div className="param-field">
          <label>{t('emVbmIndex')}</label>
          <input type="number" value={vbmIndex} onChange={(e) => setVbmIndex(e.target.value)} />
          <button type="button" className="link-button"
                  onClick={() => setShowNelecHelper((v) => !v)}>
            {t(showNelecHelper ? 'emHide' : 'emNelecHelper')}
          </button>
          {showNelecHelper && (
            <div style={{ marginTop: 4 }}>
              <div className="param-field">
                <label>{t('emNelec')}</label>
                <input type="text" value={nelec} onChange={(e) => handleNelecChange(e.target.value, noncolin)} />
              </div>
              <div className="param-field">
                <label>
                  <input type="checkbox" checked={noncolin}
                         onChange={(e) => { setNoncolin(e.target.checked); handleNelecChange(nelec, e.target.checked) }} />
                  {' '}{t('emNoncolin')}
                </label>
              </div>
            </div>
          )}
        </div>
        <SampleDataLink onClick={handleSampleClick} />
        {sampleTrigger > 0 && <p className="manual-help" style={{ margin: '8px 0 0' }}>{t('emSampleNote')}</p>}
      </div>

      <div className="section-block">
        <h2>{t('emSectionParameters')}</h2>
        <div className="param-field">
          <label>{t('emBandsBelow')}</label>
          <input type="number" value={nBandsBelowVbm} onChange={(e) => setNBandsBelowVbm(e.target.value)} />
        </div>
        <div className="param-field">
          <label>{t('emBandsAbove')}</label>
          <input type="number" value={nBandsAboveCbm} onChange={(e) => setNBandsAboveCbm(e.target.value)} />
        </div>
        <div className="param-field">
          <label>{t('emPoints')}</label>
          <input type="number" value={pointsAroundExtremum} onChange={(e) => setPointsAroundExtremum(e.target.value)} />
          <p className="manual-help" style={{ marginTop: 4 }}>{t('emPointsHelp')}</p>
        </div>
        <div className="param-field">
          <label>{t('emMaterial')}</label>
          <input type="text" value={materialLabel} onChange={(e) => setMaterialLabel(e.target.value)} />
        </div>
        <div className="param-field">
          <label>{label('figureFormat')}</label>
          <select value={figureFormat} onChange={(e) => setFigureFormat(e.target.value)}>
            {options(module.parameters.find((p) => p.id === 'figureFormat'))}
          </select>
        </div>
        <div className="param-field">
          <label>{label('xRange')}</label>
          <input type="text" value={xRange} onChange={(e) => setXRange(e.target.value)} />
        </div>
        <div className="param-field">
          <label>{label('yRange')}</label>
          <input type="text" value={yRange} onChange={(e) => setYRange(e.target.value)} />
        </div>
        <div className="param-field">
          <label>{label('legendPosition')}</label>
          <select value={legendPosition} onChange={(e) => setLegendPosition(e.target.value)}>
            {options(LEGEND_POSITION_PARAM)}
          </select>
        </div>
        <div className="param-field">
          <label>{label('markerStyle')}</label>
          <select value={markerStyle} onChange={(e) => setMarkerStyle(e.target.value)}>
            {options(MARKER_STYLE_PARAM)}
          </select>
        </div>
        <div className="param-field">
          <label>{t('emLineWidth')}</label>
          <input type="text" value={lineWidth} onChange={(e) => setLineWidth(e.target.value)} />
        </div>
        <UploadWidget label={t('templateLabel')} files={templateFile}
                      onChange={(files) => setTemplateFile(files.slice(-1))} />
      </div>

      <div className="section-block">
        <h2>{t('sectionProcess')}</h2>
        <p className="manual-help">{t('emResultHelp')}</p>
        <button className="btn-primary" disabled={!canSubmit} onClick={handleSubmit}>
          {t('submitButton')}
        </button>
        <JobStatusIndicator status={jobStatus} />
        {error && <div className="error-message">{error}</div>}
      </div>
    </div>
  )
}
