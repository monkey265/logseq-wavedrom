# logseq-wavedrom

Render [WaveDrom](https://wavedrom.com) timing diagrams in Logseq.

## Install

Logseq → Settings → Advanced → enable developer mode, then Plugins → Load unpacked plugin → pick this folder.

## Use

Type `/WaveDrom` in a block. It inserts:

````
{{renderer :wavedrom}}
```json
{ signal: [ { name: "clk", wave: "p...." } ] }
```
````

The diagram replaces the code fence; click it to edit the source. Relaxed WaveJSON (unquoted keys) is accepted. The diagram follows the light/dark theme.

## Notes

Works offline: third-party scripts are bundled in `vendor/` (all MIT): `wavedrom` 3.x, `json5` 2.x, `@logseq/libs` 0.0.17. They were fetched from jsdelivr; re-download to update.
