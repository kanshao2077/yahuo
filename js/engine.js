'use strict';
const $=sel=>document.querySelector(sel);
const stage=$('#stage'),log=$('#log'),modal=$('#inspect'),debug=$('#debug');
const voices={'算盘':'abacus','宿醉':'hangover','体面':'dignity'};
const nextPages={
  intro:['收下三百块','surface'],first:['把火机递过去','fire'],
  fire:['再翻一次包','deep','bag'],argument:['问他还练不练','request'],
  request:['再陪他练一遍','practice','bag'],second:['走廊里有脚步声','choice','bag'],
  hall:['凑近玻璃','terms'],sayA:['上楼收房','switchOff'],sayB:['看周哥的手','change'],
  change:['让他过去','neon']
};
const escapeText=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let toast;
function tip(message){
  $('#tip').textContent=message;$('#tip').classList.add('show');
  clearTimeout(toast);toast=setTimeout(()=>$('#tip').classList.remove('show'),2700);
}
function go(step,view='room'){
  if(step==='first')game.bagState='jammed';
  setPage(game,step,view);paint(true);
}
function lines(rows){
  return rows.map(([speaker,text,pose],i)=>{
    text=escapeText(text);
    let html;
    if(speaker==='小题')return '';
    if(speaker==='结局')html='<h2 class="end">'+text+'</h2>';
    else if(speaker==='旁白'||speaker==='引语')html='<p class="'+(speaker==='引语'?'quote':'')+'">'+text+'</p>';
    else {
      const kind=voices[speaker]||({我:'me',周哥:'zhou',阿强:'qiang'})[speaker]||'';
      const face=speaker==='老马'?'<span class="inkcut caller">'+Ink.icon('phone')+'</span>':art(kind,speaker,'face',pose);
      html='<div class="say '+kind+'">'+face+'<div><strong>'+speaker+'</strong><p>'+text+'</p></div></div>';
    }
    return '<div class="entry" style="--delay:'+i*.075+'s">'+html+'</div>';
  }).join('');
}
const button=(cmd,text,cls='')=>'<button class="'+cls+'" data-cmd="'+cmd+'">'+text+'</button>';
const coords=([x,y,w,h])=>'left:'+x+'%;top:'+y+'%;'+(w?'width:'+w+'%;height:'+h+'%;':'');
const hotspot=(key,label,cmd=key)=>'<button class="hot '+key+'" aria-label="'+label+'" data-cmd="'+cmd+'" style="'+coords(SPOTS[key])+'"><i></i><span>'+label+'</span></button>';
function room(){
  const s=game;
  const key=['neon','endB'].includes(s.step)?'endB':s.step==='switchOff'||s.step==='endA'?'endA':s.act===4?'hall':'room';
  let html=art(key,{room:'阿强对面，床头柜上摆着黑包和手机',hall:'走廊脏玻璃后的两个人',endA:'空荡的房间',endB:'压着湿钞票的豆浆杯'}[key],'under');
  if(key!=='hall'){
    const {rain,sign,basin}=SPOTS[key];
    html+='<div class="rain" style="'+coords(rain)+'">'+Array.from({length:49},(_,i)=>'<i style="left:'+((i*37)%100)+'%;animation-delay:-'+(i*0.179)+'s;animation-duration:'+(0.54+(i%11)*.07)+'s"></i>').join('')+'</div>';
    html+='<div class="neon" style="'+coords(sign)+'"><span>好</span><b>日</b><b>子</b></div>';
    if(basin)html+='<div class="drops" style="'+coords(basin)+'"></div>';
  }
  if(key==='room'&&['surface','deep','practice','choice'].includes(s.step))html+=hotspot('bag','看一眼黑包');
  if(s.step==='deep')html+=hotspot('phone','碎屏手机');
  if(s.step==='call')html+=hotspot('phone','接听老马','pickup');
  if(s.step==='neon')html+=hotspot('cup','拿起豆浆');
  if(s.step==='switchOff')html+=hotspot('switch','关掉灯箱');
  const closer=key==='hall'&&s.step!=='hall';
  return '<div class="scene '+key+(closer?' closer':'')+(s.step==='endA'?' dark':'')+(s.lamp?' warmed':'')+'">'+html+'</div>';
}
function hint(){
  const s=game;
  if(s.step==='switchOff')return '按下墙上的开关';
  if(s.view==='room')return s.step==='deep'&&has('lining_docs')&&!has('phone')?'看看床头的手机':'看一眼黑包';
  if(s.step==='surface'){
    if(s.bagState==='closed')return '向右拉开拉链';
    if(s.seen.includes('dental_loan')&&!has('dental_loan'))return '把报价单翻到背面';
    return '查看'+surfaceIDs.filter(id=>!has(id)).map(id=>DOCS[id][0]).join('、');
  }
  if(s.step==='deep'){
    if(!s.cashAside)return '拉链卡住了，先移开真钞';
    if(!has('fake_cash'))return '查看封条钞，翻到背面';
    if(!s.lifted)return '移开那沓假纸';
    if(!has('lining_docs'))return '查看暗袋，翻到协议背面';
    return '回房看床头的手机';
  }
  if(s.step==='practice'){
    if(!s.knifeHidden)return '把刀拖进抽屉，或点刀收起';
    if(!s.repaired)return '向右拉到底，松开里布';
    return '拧亮台灯';
  }
  if(s.step==='choice'){
    if(s.bagState==='closed')return '拉开包，先把真钞盖回去';
    if(!s.cashAside)return '拉严拉链，或移开真钞';
    return s.spread?'把拉链停在半截':'盖回真钞，或把纸摊到灯下';
  }
  return '';
}
function actions(){
  const s=game;
  if(s.ending)return button('recall','重接电话','minor')+button('retry','回到 05:55','advance');
  if(nextPages[s.step])return button('next',nextPages[s.step][0],'advance');
  if(s.step==='suspect')return button('money','拍桌问钱')+button('tooth','问他牙还疼吗');
  if(s.step==='call')return button('pickup','接电话','advance');
  if(s.step==='wire')return button('warn','喊「别签」')+'<button id="hold" aria-label="按住静音三秒"><span>按住静音 3 秒</span></button>';
  if(s.step==='neon')return '<span class="hint">拿起桌上的豆浆</span>';
  if(s.step==='terms')return button('next','看着阿强','advance');
  if(s.step==='surface'&&foundAll(surfaceIDs))return button('suspect','坐到他对面','advance');
  if(s.step==='deep'&&foundAll(deepIDs))return button('argument','问问阿强','advance');
  if(canLeave())return '<span class="hint">'+(canLeave()==='A'?'包已拉严':'纸摊在灯下')+'</span>'+button('leave','退到门外','advance');
  const note='<span class="hint">'+hint()+'</span>';
  if(s.view==='room'&&s.step!=='switchOff'&&!(s.step==='deep'&&has('lining_docs')&&!has('phone')))return button('bag','看一眼黑包','advance');
  if(s.view==='bag'&&s.step==='deep'&&has('lining_docs')&&!has('phone'))return button('room','看床头的手机','advance');
  return note;
}
function updateScroll(){
  log.classList.toggle('above',log.scrollTop>6);
  log.classList.toggle('below',log.scrollHeight-log.scrollTop>log.clientHeight+6);
}
log.addEventListener('scroll',updateScroll);
new ResizeObserver(updateScroll).observe(log);
function paint(fresh=true){
  Bag.cancel();
  const s=game;
  $('#tip').classList.remove('show');
  $('#clock').textContent=s.clock;
  $('#act').title='好日子快捷宾馆 · 第'+['','一','二','三','四'][s.act]+'幕';
  const corridor=s.act===4&&!s.ending&&!['switchOff','neon'].includes(s.step);
  $('#act').innerHTML='好日子快捷宾馆<span>'+(corridor?'二楼走廊':'204 房')+'</span>';
  $('#badges').innerHTML=(s.seen.map(id=>'<button data-doc="'+id+'" aria-label="重看'+DOCS[id][0]+'" title="'+DOCS[id][0]+'" class="'+(has(id)?'read':'unread')+'">'+Ink.icon(id)+'</button>').join('')||'');
  if(fresh){
    log.className=s.step==='intro'?'intro':s.ending?'finished':'';
    
    // 保留本幕前文。翻页时对准刚发生的事，可往上翻读。
    const earlier=[];
    if(!s.ending){
      for(const key of Object.keys(TIMELINE)){
        if(key===s.step)break;
        if(TIMELINE[key][0]!==s.act)continue;
        if(s.choice0555==='B'&&['sayA','switchOff'].includes(key))continue;
        earlier.push(...storyRows(key,s));
      }
    }
    log.innerHTML=(earlier.length?'<div class="earlier">'+lines(earlier)+'</div>':'')+
      '<div id="now">'+lines(storyRows(s.step,s))+'</div>';
    
    // 当前页至少占满一个阅读区，翻页后从首行读起，上滚仍能看本幕前文。
    log.scrollTop=earlier.length?$('#now').offsetTop-parseFloat(getComputedStyle(log).paddingTop):0;
    updateScroll();
    
    $('#book').classList.remove('turn');void $('#book').offsetWidth;$('#book').classList.add('turn');
  }
  stage.innerHTML=s.view==='bag'?Bag.render():room();
  if(s.view==='bag')Bag.bind();
  $('#actions').innerHTML=actions();
  $('#actions').classList.toggle('decision',s.step==='suspect'||s.step==='wire');
  if(s.step==='wire')Bag.bindMute();
  saveGame();
}
let currentDoc,reverse;
function inspect(id){
  if(!game.seen.includes(id))game.seen.push(id);
  if(['real_cash','utility_knife'].includes(id)&&!has(id))game.clues.push(id);
  currentDoc=id;reverse=false;
  paint(false);showDoc();modal.showModal();
}
function showDoc(){
  const [a,b,c,d]=DOCS[currentDoc][reverse?2:1];
  $('#sheet').className='ticket evidence';
  $('#sheet').innerHTML='<header class="slip-head">'+a+'<span>'+(reverse?'背面':'正面')+'</span></header>'+
    '<section class="doc '+currentDoc+(reverse?' back':'')+'"><h2 id="docTitle">'+b+'</h2><p>'+c+'</p><strong>'+d+'</strong></section>'+
    '<div class="row slip-actions">'+button('dismiss','放回')+button('flip',reverse?'看正面':'看背面','stamp')+'</div>';
  $('#sheet .doc').onclick=flip;
}
function flip(){
  reverse=!reverse;
  if(!has(currentDoc)){game.clues.push(currentDoc);paint(false)}
  showDoc();$('#sheet [data-cmd="flip"]').focus();
}
function resetPrompt(){
  $('#sheet').className='ticket restart-slip';
  $('#sheet').innerHTML='<header class="slip-head">好日子宾馆<span>204</span></header>'+
    '<section><h2 id="docTitle">从头再来？</h2><p>这会清除本次夜班的进度。</p></section>'+
    '<div class="row slip-actions">'+button('dismiss','继续游戏')+button('reset','清除并重来','stamp')+'</div>';
  modal.showModal();
}
function panel(){
  if(debug.open){debug.close();return}
  Bag.cancel();modal.close();
  $('#jumps').innerHTML=[['intro','一幕'],['suspect','第一遍'],['fire','二幕'],['request','三幕'],['call','来电'],['choice','05:55'],['hall','四幕 A'],['hallB','四幕 B'],['switchOff','关灯前'],['endA','结局 A'],['endB','结局 B']].map(([k,v])=>'<button data-jump="'+k+'">'+v+'</button>').join('')+button('restart','重置存档');
  $('#flags').textContent=JSON.stringify(game,null,2);debug.showModal();
}
function rehearse(cue){
  if(game.step!=='suspect')return;
  game.cue=cue;go('first');
}
function answerMa(reply){
  if(game.step!=='wire')return;
  game.reply=reply;go('second');
}
const commands={
  money(){rehearse('money')},tooth(){rehearse('tooth')},
  pickup(){if(game.step==='call')go('wire')},warn(){answerMa('warn')},
  cup(){if(game.step==='neon')go('endB')},
  next(){if(game.step==='terms')go(game.choice0555==='A'?'sayA':'sayB');else go(...nextPages[game.step].slice(1))},
  bag(){game.view='bag';paint(false)},room(){game.view='room';paint(false)},
  phone(){inspect('phone')},switch(){go('endA')},
  suspect(){if(foundAll(surfaceIDs))go('suspect')},argument(){if(foundAll(deepIDs))go('argument')},
  leave(){const c=canLeave();if(c){game.choice0555=c;go('hall')}},
  recall(){game={...checkpoint('call'),cue:game.cue};paint()},
  retry(){game={...checkpoint('choice'),cue:game.cue,reply:game.reply};paint()},
  again(){game=checkpoint();paint()},
  restart(){debug.close();resetPrompt()},reset(){modal.close();commands.again()},
  dismiss(){debug.close();modal.close()},flip
};
document.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.disabled)return;
  const a=b.dataset;
  if(a.jump){debug.close();game=checkpoint(a.jump==='hallB'?'hall':a.jump,a.jump.endsWith('B')?'B':'A');paint()}
  else if(a.doc)inspect(a.doc);
  else if(a.item)Bag.select(a.item);
  else if(a.zip!==undefined)Bag.zip(+a.zip);
  else if(a.cmd)commands[a.cmd]();
});
document.addEventListener('keydown',e=>{
  if(e.code==='KeyF'&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&document.fullscreenEnabled)$('#wide').click();
  if(e.code==='KeyD'&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.repeat)panel();
  if(e.key==='Escape'&&!modal.open&&!debug.open&&game.view==='bag')commands.room();
});
for(const el of [modal,debug])el.onclick=e=>{if(e.target===el){const r=el.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)el.close()}};
window.addEventListener('blur',Bag.cancel);
document.addEventListener('visibilitychange',Bag.cancel);
$('#restart').onclick=commands.restart;
document.addEventListener('fullscreenchange',()=>{
  const name=document.fullscreenElement?'退出全屏':'全屏';
  $('#wide').title=name;$('#wide').setAttribute('aria-label',name);
});
if(!document.fullscreenEnabled)$('#wide').hidden=true;
$('#wide').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{tip('浏览器未开启全屏权限')}};
let audio;
$('#sound').onclick=async()=>{
  try{
    if(!audio){
      audio=new AudioContext();
      const buffer=audio.createBuffer(1,audio.sampleRate*5,audio.sampleRate),ch=buffer.getChannelData(0);
      let v=0;for(let i=0;i<ch.length;i++){v=v*.95+.05*(Math.random()*2-1);ch[i]=v*.53+.011*(Math.random()-.5)}
      const src=audio.createBufferSource();src.buffer=buffer;src.loop=true;src.connect(audio.destination);src.start();
    }
    if($('#sound').getAttribute('aria-pressed')==='true')await audio.suspend();else await audio.resume();
    $('#sound').setAttribute('aria-pressed',String(audio.state==='running'));
    $('#sound').title=audio.state==='running'?'关闭雨声':'开启雨声';
  }catch{tip('此浏览器未能播放雨声')}
};
paint();
