'use strict';
// 纸色只影响阅读界面。场景和头像直接使用原图。
(()=>{
  const root=document.documentElement;
  function apply(mode){
    root.dataset.grade=mode;
    const toggle=document.querySelector('#grade');
    toggle.title=mode==='night'?'切到纸本 · V':'切到夜印 · V';
    toggle.setAttribute('aria-label',toggle.title);
    try{localStorage.setItem('menshao.print',mode)}catch{}
  }
  let mode='paper';
  try{if(localStorage.getItem('menshao.print')==='night')mode='night'}catch{}
  apply(mode);
  const change=()=>apply(root.dataset.grade==='night'?'paper':'night');
  document.querySelector('#grade').onclick=change;
  document.addEventListener('keydown',e=>{if(e.code==='KeyV'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)change()});
})();
