// 发布时把样式和脚本放入入口页，避免跨网络逐个等待。离线版可直接打开原始 index.html。
import { readFileSync, writeFileSync } from 'node:fs'

const read = file => readFileSync(file, 'utf8')
const style = file => read(file)
  .replaceAll('../assets/', 'assets/')
  .replace(/\.\.\/(previews\/[\w-]+\.webp)/g,
    (_, image) => 'data:image/webp;base64,' + readFileSync(image).toString('base64'))
const html = read('index.html')
  .replace(/<link rel="stylesheet" href="(css\/[\w.-]+)">/g,
    (_, file) => '<style>' + style(file) + '</style>')
  .replace(/<script src="(js\/[\w.-]+)"><\/script>/g,
    (_, file) => '<script>' + read(file) + '</script>')

writeFileSync('_site/index.html', html)
