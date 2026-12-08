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

WaveDrom, JSON5 and `@logseq/libs` load from the jsdelivr CDN, so the plugin needs internet.
