// 生成 _verify.html：自动点「开始」，读实际摄像头名 → 再自动切一台 → 再读一次
// 结果写进 document.title：CAM::<第一台>::<来源>::<切换后>
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'E:/WorkBuddy缓存/xmas-text-rework';
const src = path.join(dir, 'index.html');
const dst = path.join(dir, '_verify.html');

const probe = [
  '<script>',
  'window.addEventListener("load",function(){',
  '  var first="none", why="auto", second="n/a";',
  '  setTimeout(function(){try{document.getElementById("btnStart").click();}catch(e){}},400);',
  '  setTimeout(function(){',
  '    var v=document.getElementById("video");',
  '    try{first=v.srcObject.getVideoTracks()[0].label||"(empty)";}catch(e){first="err:"+e.message;}',
  '    why=localStorage.getItem("xmas-cam-manual-v1")?"manual":"auto";',
  '    document.title="CAM::"+first+"::"+why;',
  '  },6000);',
  '  setTimeout(async function(){',
  '    try{',
  '      if(typeof cycleCamera==="function"){',
  '        await cycleCamera();',
  '        await new Promise(function(r){setTimeout(r,1200);});',
  '        var v=document.getElementById("video");',
  '        second=v.srcObject.getVideoTracks()[0].label||"(empty)";',
  '      } else { second="no-fn"; }',
  '    }catch(e){second="err:"+e.message;}',
  '    document.title="CAM::"+first+"::"+why+"::AFTER::"+second;',
  '  },9000);',
  '});',
  '</' + 'script>'
].join('\n');

const s = fs.readFileSync(src, 'utf8');
const i = s.lastIndexOf('</body>');
fs.writeFileSync(dst, s.slice(0, i) + probe + s.slice(i));
console.log('written ' + dst);
