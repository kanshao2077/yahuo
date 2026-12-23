'use strict';
const Bag=(()=>{
  const names={closed:'拉严',jammed:'卡在半截',open:'敞开'};
  const stops={closed:0,jammed:50,open:100};
  const btn=(id,c,label,inner='')=>'<button data-item="'+id+'" class="prop '+c+'" aria-label="'+label+'">'+inner+'<b>'+label+'</b></button>';
  const piece=(id,print='')=>'<span class="piece item-'+id+'" aria-hidden="true">'+print+'</span>';
  function render(){
    const s=game, late=s.step==='choice', during=s.step==='practice';
    const doc=piece('dental','镇口牙科<br>报价单<hr>¥ 4,200');
    const knife=piece('knife');
    const real=piece('cash','<em>100</em><small>壹佰圆</small>');
    const fake=piece('bundle','<small>封</small>');
    const stack=piece('practice','练功券')+piece('voucher','皇朝国际 KTV<br>满 500 减 100');
    const notice=piece('notice','群公告<hr>三号大棚<br>失火通报');
    let items='';
    const visible=s.bagState!=='closed';
    if(visible&&late){
      if(s.cashAside){
        items=btn('cover','cash aside','盖回真钞',real)+btn('spread','spread'+(s.spread?' laid':''),s.spread?'收回包里':'摊到灯下',notice+stack);
      }else items=btn('aside','cash','移开真钞',real);
    }else if(visible){
      if(!s.knifeHidden)items+=btn('utility_knife','knife'+(has('utility_knife')?' seen':''),during?'收起刀':'美工刀',knife);
      if(!during){
        items+=btn('dental_loan','slip'+(has('dental_loan')?' seen':''),'补牙单',doc);
        if(!s.cashAside) items+=btn('real_cash','cash'+(has('real_cash')?' seen':''),s.act===1?'真钞':'移开真钞',real);
        else if(!s.lifted)items+=btn('fake_cash','cash',has('fake_cash')?'移开纸沓':'封条钞',has('fake_cash')?stack:fake);
        else items+=btn('lining_docs','pocket'+(has('lining_docs')?' seen':''),has('lining_docs')?'暗袋':'拉开暗袋',
          piece('pocket')+(has('lining_docs')?piece('agreement','结清协议<hr>本人签字')+piece('lighter'):''));
      }else items+='<div class="inert">'+stack+'</div>';
    }
    let bottom='';
    if(during){
      bottom='<button data-item="drawer" class="drawer">'+(s.knifeHidden?'美工刀已收好':'床头柜抽屉')+'</button>';
      bottom+='<button data-item="lamp" class="lamp" '+(s.repaired?'':'disabled')+'>拧亮台灯</button>';
    }
    return '<div class="bench '+(s.lamp?'lit':'')+'"><div class="bar"><button data-cmd="room">← 回到房间</button></div><div class="bagart">'+art('bag','俯视黑色旅行包','under')+
      '<div class="things">'+items+'</div></div><div class="track"><input aria-label="拉链" id="zip" type="range" min="0" max="100" step="1" value="'+stops[s.bagState]+'" aria-valuetext="'+names[s.bagState]+'"><div class="ticks"><button data-zip="0">拉严</button><button data-zip="50">半截</button><button data-zip="100">敞开</button></div></div><div class="bottom">'+bottom+'</div></div>';
  }
  function zip(value){
    let s=game, pos=value<25?'closed':value>75?'open':'jammed',msg='';
    if(s.step==='choice')s.bagState=pos;
    else if(s.step==='practice'&&s.knifeHidden){
      if(pos==='open'){s.repaired=true;s.bagState='open';msg='里布脱开了。'}
      else msg=s.repaired?'已经拉顺了。':'往右，拉到头。';
    }else if(s.act===1){
      if(pos==='open')s.bagState='open';
      else if(pos==='closed')s.bagState='closed';
      else msg='再往右拉一点。';
    }else msg=s.step==='practice'?'先把刀收进抽屉。':'咬住里布了。能从半开的包口伸手进去。';
    paint(false);
    if(msg)tip(msg);
    if(s.bagState==='jammed'||msg&&pos!=='open')document.querySelector('.track').classList.add('stuck');
  }
  function select(id){
    const s=game;
    if(id==='real_cash'&&s.act===2||id==='aside')s.cashAside=true;
    else if(id==='fake_cash'&&has(id))s.lifted=true;
    else if(id==='cover'){s.cashAside=false;s.spread=false}
    else if(id==='spread')s.spread=!s.spread;
    else if((id==='utility_knife'||id==='drawer')&&s.step==='practice')s.knifeHidden=true;
    else if(id==='lamp'&&s.repaired){s.lamp=true;go('call');return}
    else if(DOCS[id])return inspect(id);
    paint(false);
  }
  let timer=0;
  function cancel(){
    clearTimeout(timer);timer=0;
    document.querySelector('#hold')?.classList.remove('holding');
  }
  function bind(){
    const range=document.querySelector('#zip');
    range.onchange=()=>zip(+range.value);
    range.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','Home','End','ArrowDown','ArrowUp'].includes(e.key))return;
      e.preventDefault();
      const dx=['ArrowLeft','ArrowDown'].includes(e.key)?-50:50;
      zip(e.key==='Home'?0:e.key==='End'?100:+range.value+dx);
      document.querySelector('#zip')?.focus();
    };
    if(game.step!=='practice')return;
    const knife=document.querySelector('.knife'), drawer=document.querySelector('.drawer');
    if(knife){
      let start=null,dragging=false;
      knife.onpointerdown=e=>{
        if(e.button!==0)return;
        start=[e.clientX,e.clientY];knife.setPointerCapture(e.pointerId);
      };
      const over=e=>{let r=drawer.getBoundingClientRect();return e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom};
      knife.onpointermove=e=>{
        if(!start)return;
        const x=e.clientX-start[0],y=e.clientY-start[1];
        if(Math.hypot(x,y)>6)dragging=true;
        if(dragging){
          knife.style.translate=x+'px '+y+'px';knife.classList.add('moving');
          drawer.classList.toggle('target',over(e));
        }
      };
      knife.onpointerup=e=>{
        if(!start)return;
        start=null;
        if(dragging){dragging=false;if(over(e))select('drawer');else paint(false)}
      };
      knife.onpointercancel=()=>paint(false);
    }
  }
  function bindMute(){
    const hold=document.querySelector('#hold');
    if(hold){
      function begin(){
        if(timer)return;
        hold.classList.add('holding');
        timer=setTimeout(()=>{timer=0;answerMa('mute')},3000);
      }
      hold.onpointerdown=e=>{if(e.button===0){hold.setPointerCapture(e.pointerId);begin()}};
      hold.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();if(!e.repeat)begin()}};
      function release(){if(timer)tip('已松开。按满三秒才会静音。');cancel()}
      hold.onkeyup=e=>{if(e.key===' '||e.key==='Enter')release()};
      hold.onpointerup=release;
      hold.onpointercancel=hold.onlostpointercapture=hold.onblur=cancel;
      hold.oncontextmenu=e=>e.preventDefault();
    }
  }
  return {render,bind,zip,select,cancel,bindMute};
})();
