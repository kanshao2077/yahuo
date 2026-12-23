'use strict';
const SAVE_KEY = 'yahuo.room204.rehearsal.v2';
const TIMELINE = {
  intro:[1,'04:20',0],surface:[1,'04:20',0],suspect:[1,'04:29',1],first:[1,'04:32',1],
  fire:[2,'04:40',1],deep:[2,'04:46',1],argument:[2,'05:02',1],
  request:[3,'05:15',2],practice:[3,'05:25',2],call:[3,'05:53',2],wire:[3,'05:53',2],second:[3,'05:54',2],choice:[3,'05:55',2],
  hall:[4,'06:00',2],terms:[4,'06:04',2],sayA:[4,'06:06',2],switchOff:[4,'06:30',2],
  sayB:[4,'06:06',2],change:[4,'06:08',2],neon:[4,'06:30',2],endA:[4,'06:30',2],endB:[4,'06:30',2]
};
const surfaceIDs=['real_cash','utility_knife','dental_loan'];
const deepIDs=['fake_cash','lining_docs','phone'];
function setPage(s, step, view='room'){
  s.step=step; s.view=view;
  [s.act,s.clock,s.rehearsalPhase]=TIMELINE[step];
  s.ending=step==='endA'?'A':step==='endB'?'B':null;
}
function checkpoint(step='intro',branch='A'){
  const s={cue:'money',reply:null,clues:[],seen:[],bagState:'closed',choice0555:null,cashAside:false,lifted:false,
    knifeHidden:false,lamp:false,repaired:false,spread:false};
  setPage(s,step,step==='practice'||step==='choice'?'bag':'room');
  if(s.act>=2||step==='suspect'||step==='first'){
    s.clues.push(...surfaceIDs);s.bagState=step==='suspect'?'open':'jammed';
  }
  if(s.act>=3){s.clues.push(...deepIDs);s.cashAside=s.lifted=true}
  if(['call','wire','second','choice'].includes(step)||s.act===4){
    if(!['call','wire'].includes(step))s.reply='mute';
    s.knifeHidden=s.lamp=s.repaired=true;s.bagState='open';
    if(s.act===4){
      s.choice0555=branch; s.bagState=branch==='A'?'closed':'jammed';
      s.cashAside=s.spread=branch==='B';
    }
  }
  s.seen=[...s.clues];return s;
}
function loadGame(){
  try{
    const s=JSON.parse(localStorage.getItem(SAVE_KEY));
    if(s&&Object.hasOwn(TIMELINE,s.step)&&Array.isArray(s.clues)&&Array.isArray(s.seen)){
      setPage(s,s.step,s.view);return s;
    }
  }catch{}
  return checkpoint();
}
let game=loadGame();
function saveGame(){
  try{localStorage.setItem(SAVE_KEY,JSON.stringify(game))}
  catch{const note=document.querySelector('#saveNotice');note.classList.add('unsaved');note.textContent='本局未保存'}
}
function has(id){return game.clues.includes(id)}
function foundAll(ids){return ids.every(has)}
function canLeave(){
  if(game.step!=='choice')return null;
  if(!game.cashAside&&!game.spread&&game.bagState==='closed')return 'A';
  if(game.cashAside&&game.spread&&game.bagState==='jammed')return 'B';
  return null;
}
