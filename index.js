// Block = `{{renderer :wavedrom}}` + a ``` code fence holding WaveJSON (relaxed JSON ok).
const TEMPLATE = '{{renderer :wavedrom}}\n```json\n{ signal: [\n  { name: "clk", wave: "p...." },\n  { name: "data", wave: "x.345x", data: ["a", "b", "c"] }\n]}\n```'

function render(src) {
  const el = document.createElement('div')
  el.id = 'WaveDrom_Display_0' // RenderWaveForm renders into prefix+index, looked up by id
  document.body.appendChild(el)
  try {
    WaveDrom.RenderWaveForm(0, JSON5.parse(src), 'WaveDrom_Display_')
    // <img> data URI keeps the SVG's <use>/<defs>/<style> intact; inline HTML in the host loses the wave strokes
    el.querySelector('[id^=waves_] > rect')?.remove() // WaveDrom's opaque background rect
    const svg = new XMLSerializer().serializeToString(el.firstElementChild)
    return `<div class="wavedrom" style="overflow-x:auto"><img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}"></div>`
  } finally {
    el.remove()
  }
}

// invert+hue-rotate flips lightness but keeps hues, so the SVG follows dark/light theme live
const CSS = `
html[data-theme=dark] .wavedrom img { filter: invert(1) hue-rotate(180deg); }
.block-content:has(.wavedrom) .extensions__code { display: none; }`

logseq.ready(() => {
  logseq.provideStyle(CSS)
  logseq.Editor.registerSlashCommand('WaveDrom', () => logseq.Editor.insertAtEditingCursor(TEMPLATE))

  logseq.App.onMacroRendererSlotted(async ({ slot, payload }) => {
    if (payload.arguments[0] !== ':wavedrom') return
    const block = await logseq.Editor.getBlock(payload.uuid)
    const m = /```[^\n]*\n([\s\S]*?)```/.exec(block?.content ?? '')
    let html
    try {
      if (!m) throw new Error('no code fence in block')
      html = render(m[1])
    } catch (e) {
      html = `<pre style="color:#c00">WaveDrom: ${String(e.message).replace(/</g, '&lt;')}</pre>`
    }
    logseq.provideUI({ key: `wavedrom-${slot}`, slot, reset: true, template: html })
  })
})
