// 生成 _diag.html：自动开始 → 每秒把「摄像头名 / camState 文案」写进 document.title
// 用途：区分 (A) 摄像头没开 (B) 开了但手势模型没跑 (C) 模型在跑但画面里没手
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'E:/WorkBuddy缓存/lucian-christmas';
const src = path.join(dir, 'index.html');
const dst = path.join(dir, '_diag.html');

const probe = [
  '<script>',
  'window.addEventListener("load",function(){',
  '  setTimeout(function(){try{document.getElementById("btnStart").click();}catch(e){}},300);',
  '  var t0=Date.now();',
  '  setInterval(function(){',
  '    var s=document.getElementById("camstate");',
  '    var w=document.getElementById("camwin");',
  '    var txt=s?s.textContent:"(no-el)";',
  '    var lbl=(w&&w.title)?w.title.replace(/\\n/g,"/"):"(no-camwin-title)";',
  '    var sec=Math.round((Date.now()-t0)/1000);',
  '    document.title="DIAG::"+sec+"s::"+txt+"::"+lbl;',
  '  },1000);',
  '});',
  '</' + 'script>'
].join('\n');

const s = fs.readFileSync(src, 'utf8');
const i = s.lastIndexOf('</body>');
fs.writeFileSync(dst, s.slice(0, i) + probe + s.slice(i));
console.log('ok ' + dst);
