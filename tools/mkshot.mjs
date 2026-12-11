// 生成 _shot.html：自动点「开启圣诞树」→ 按 ?t=N 切换 N 次主题 → 进入粒子成字态
// 供真实浏览器截图用（headless 在 swiftshader 下抓不到 WebGL 帧，别用）
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2] || 'E:/WorkBuddy缓存/xmas-text-rework';

const probe = [
  '<script>',
  'window.addEventListener("load",function(){',
  '  var q=new URLSearchParams(location.search);',
  '  var t=parseInt(q.get("t")||"0",10)||0;',
  '  setTimeout(function(){try{document.getElementById("btnStart").click();}catch(e){}},400);',
  '  setTimeout(function(){',
  '    for(var i=0;i<t;i++){ try{document.getElementById("btnTheme").click();}catch(e){} }',
  '  },2600);',
  '  setTimeout(function(){',
  '    try{ window.__xmas.enterTextMode("shot"); }catch(e){ document.title="ERR::"+e.message; }',
  '  },3400);',
  '  setTimeout(function(){',
  '    try{',
  '      var st=window.__xmas.state;',
  '      var tn=window.__xmas.THEMES[window.__xmas.themeIndex];',
  '      document.title="TXT::mix="+st.textMix.toFixed(2)+"::theme="+window.__xmas.themeIndex+"/"+window.__xmas.THEMES.length+"::"+window.__xmas.currentText().slice(0,12);',
  '    }catch(e){ document.title="ERR2::"+e.message; }',
  '  },8000);',
  '});',
  '</' + 'script>'
].join('\n');

const src = path.join(dir, 'index.html');
const s = fs.readFileSync(src, 'utf8');
const i = s.lastIndexOf('</body>');
fs.writeFileSync(path.join(dir, '_shot.html'), s.slice(0, i) + probe + s.slice(i));
console.log('ok');
