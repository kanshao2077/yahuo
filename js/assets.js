'use strict';
// 画面坐标以左上角为原点，单位为宽高百分比。可在 D 面板检查新图上的位置。
const SPOTS={
  bag:[33,78],phone:[74.5,88.5],cup:[64,71],switch:[76.5,35],
  room:{rain:[0,0,31,31],sign:[3,0,12,29],basin:[94,49]},
  endA:{rain:[0,0,47,37],sign:[3,0,12,29],basin:[74,50]},
  endB:{rain:[0,0,72,34],sign:[3,0,12,29]}
};
const PATHS={
  room:'assets/scene_204_face.webp',hall:'assets/scene_204_window.webp',bag:'assets/bag_base.webp',
  qiang:'assets/char_qiang.webp',zhou:'assets/char_zhou.webp',endA:'assets/ending_a.webp',endB:'assets/ending_b.webp',
  me:'assets/char_me.webp',abacus:'assets/char_abacus.webp',hangover:'assets/char_hangover.webp',dignity:'assets/char_dignity.webp'
};
// 七幅本地备用版画。使用固定随机序列，翻页与读档不会让纸上的线条跳动。
const Prints=(()=>{
let seed=11807;
const rnd=n=>((seed=seed*16807%2147483647)/2147483647*n);
const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
const ink='#111919';
const P=(d,c='none',line=ink,w=2)=>'<path d="'+d+'" fill="'+c+'" stroke="'+line+'" stroke-width="'+w+'"/>';
const R=(x,y,w,h,c)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>';
const E=(x,y,a,b,c,s=ink,w=2)=>'<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+c+'" stroke="'+s+'" stroke-width="'+w+'"/>';
const G=(t,content,opacity=1)=>'<g opacity="'+opacity+'" transform="'+t+'">'+content+'</g>';
const hatching=(x,y,n,length,dx=3)=>many(n,i=>P('M'+(x+dx*i)+' '+(y+rnd(8))+'l-6 '+rnd(length),'none',ink,1));
const defs=`<defs>
<pattern id="scr" width="7" height="9" patternUnits="userSpaceOnUse"><path d="M0 9L7 0M-4 6l7-9" stroke="#101516" opacity=".4" stroke-width=".9"/></pattern>
<radialGradient id="halo"><stop stop-color="#ffbe55" stop-opacity=".84"/><stop offset="1" stop-color="#f19930" stop-opacity="0"/></radialGradient>
<linearGradient id="sky" x2=".15" y2="1"><stop stop-color="#0e2426"/><stop offset="1" stop-color="#64817a"/></linearGradient>
<linearGradient id="wall" x2=".8" y2=".8"><stop stop-color="#263834"/><stop offset="1" stop-color="#878469"/></linearGradient>
<linearGradient id="desk" x2=".6" y2="1"><stop stop-color="#946239"/><stop offset=".45" stop-color="#694532"/><stop offset="1" stop-color="#241e1b"/></linearGradient>
<linearGradient id="leather" x2=".6" y2=".9"><stop stop-color="#3a3830"/><stop offset=".55" stop-color="#161c1c"/><stop offset="1" stop-color="#080e10"/></linearGradient>
<linearGradient id="shade" x2=".3" y2="1"><stop stop-color="#a64e17"/><stop offset=".64" stop-color="#e79830"/><stop offset="1" stop-color="#ffde71"/></linearGradient>
<linearGradient id="glass" x2=".1" y2="1"><stop stop-color="#abc3b9" stop-opacity=".4"/><stop offset=".45" stop-color="#63807a" stop-opacity=".06"/><stop offset="1" stop-color="#9c9682" stop-opacity=".5"/></linearGradient>
<filter id="scratch" x="-1%" y="-1%" width="102%" height="102%"><feTurbulence baseFrequency=".22" numOctaves="3" type="fractalNoise" result="grain"/><feDisplacementMap in="SourceGraphic" in2="grain" scale="2.6" xChannelSelector="R" yChannelSelector="G"/></filter>
<filter id="mist"><feGaussianBlur stdDeviation="1.5"/></filter>
</defs>`;
const frame=(body,h=800)=>`<svg xmlns="http://www.w3.org/2000/svg" width="600" height="${h}" viewBox="0 0 600 ${h}" stroke-linecap="round" stroke-linejoin="round">${defs}<rect width="600" height="${h}" fill="#101617"/><g filter="url(#scratch)">${body}</g></svg>`;
// 阿强的三格小像共用轮廓，只动视线、眉形和嘴。
function drawQiang(pose=0){
  const black='#0e161e',paper='#f5ede3',shade='#ac7773',skin='#dfb8a4';
  const mark=(d,c=black)=>P(d,c,'none');
  const line=(d,w=2,c=black)=>P(d,'none',c,w);
  const jacket=P('M-33 397L-9 212 19 166 59 133 123 160 178 214 212 251 238 367Z',black)+
    mark('M4 208L59 139 47 172 89 258 58 240 8 304 58 224 27 214 44 195Z M140 256L158 224 188 238 160 240 155 309Z','#354552')+
    mark('M55 159Q86 200 158 198L138 284 116 277Z','#517375')+
    line('M6 207L39 175 28 204 75 243M54 208L93 279M18 259L51 234M155 226L141 285',3,'#b7b0ab')+
    line('M-7 202L50 147 47 175M5 191L31 168',4,'#ce5a5b');
  const head=P('M33 95L46 39 132 23 170 63 166 119 156 146 151 175 133 200Q122 211 98 195L61 157 42 124 27 117Q10 103 20 83Z',skin,black,3)+
    mark('M30 97L46 67 89 51 69 83 71 104 90 115 77 127 95 156 90 158 107 187 138 190 129 202 116 203 95 190 58 155 45 123 27 113Z',shade)+
    mark('M44 100L69 79 65 111 81 130 75 138 56 119 46 123Z','#da635c')+
    mark('M67 83Q86 69 113 92L112 100 100 107 87 108 68 97 94 99 89 90ZM134 93L160 110 148 113 139 111 132 116 122 116Z M122 113L112 126 99 130 119 142 135 135Z',shade)+
    line('M64 57Q95 39 141 68M79 57Q111 53 139 75M63 79L53 98M120 78L125 88M97 128L85 145M143 140l-5 13M83 117L102 111M139 125l8-4M122 171l-12 2',1.5,'#855955')+
    line('M121 102l3 13 7 16-8 4-11-5M107 125q-9 5-3 9l5-1M43 106Q30 77 25 96L34 111 36 105M70 103Q82 115 102 109M137 119L151 120')+
    mark('M110 129l7 2-4 4-7-4ZM126 113l4 13 7 3-5-12Z',paper)+
    hatching(84,138,14,6)+hatching(76,160,7,11)+hatching(95,182,12,10)+hatching(76,106,7,6);
  const hair=mark('M22 91L7 75 13 75Q0 49 22 35L13 37 41 17 31 17 66 7 61 2 86 8Q109 -1 126 13L144 13 139 17Q170 21 186 56L174 47 186 76 174 68 174 93 163 117 154 82 149 61 148 82 135 54 132 86Q128 67 109 49L115 67 97 43 99 59 86 47 65 69 78 46 53 76 46 110 34 87Z')+
    line('M4 66Q13 26 48 22M36 24Q74 1 98 15M59 25L21 56M23 65L44 38M100 18L122 48M115 17Q146 29 157 64',2.6,'#39434d')+
    line('M34 29L16 52 12 63M51 19L21 44M44 37L19 69',2,'#b3444b')+
    line('M97 25Q128 48 118 79M136 33Q163 67 157 95M77 32L51 78M132 44Q141 61 143 83M65 18L87 13',1.5)+
    P('M29 81L61 50 67 55 35 87Z',paper,black,1.4)+P('M51 59L62 49 68 55 57 65Z','#be5d43');
  const brows=[
    'M61 79Q82 68 104 69L111 78 92 75 68 83Z M134 82L138 77Q149 92 163 95L159 102 142 94Z',
    'M61 73Q72 65 108 83L101 87 77 79 63 80ZM133 94L160 94 157 102 136 101Z',
    'M64 77L80 72 110 83 106 90 79 80 66 83ZM132 91L162 85 160 94 134 99Z'
  ];
  const eyes=pose===1?mark('M65 88L101 98 105 95 99 102 80 99ZM131 104L157 111 150 115 139 113Z'):
    P('M68 90Q85 78 106 95Q90 100 68 90ZM132 105Q146 100 155 113L143 113Z',paper,black,2.4)+
    E(pose===2?94:84,91,5.5,5.5,black)+E(pose===2?148:141,108,4.5,4.5,black)+
    line('M65 88Q82 78 106 94M132 104Q142 98 155 111',3.3);
  const mouth=[
    'M91 146Q114 140 133 157L136 164 111 155 99 149Z',
    'M90 147L103 146 129 155 138 153 131 159 111 153Z',
    'M86 144Q111 139 136 156L134 173 111 165 98 154Z'
  ];
  return jacket+G('rotate('+[0,12,-10][pose]+' 98 110)',head+hair+mark(brows[pose])+eyes+
    mark(mouth[pose])+(pose===1?'':mark('M100 146L115 149 115 153 119 151 130 156 129 158 110 152Z',paper)));
}
const qiang=drawQiang();
const zhou=
P('M-32 356L-1 223 65 179 79 143 162 169 176 196 246 231 273 370Z','#465759')+
P('M82 169L158 180 170 214 144 330 75 211Z','#bfb99c')+
P('M93 215L135 237 153 225 152 239 138 253 155 314 132 297 123 252Z','#743b30')+
P('M54 214L69 179 69 144 158 167 160 207 139 235Z','#a37153')+
P('M49 91Q47 20 119 20Q191 18 191 81L186 119 193 141 176 180 162 203 128 207 80 178 68 155Q42 155 42 123Z','#cca270')+
P('M58 118Q45 65 102 34L68 108 95 135 100 167 131 195 169 189 158 201 126 201 79 174Z','#986e4d','none')+
P('M50 124Q26 46 83 28L112 23Q56 45 74 83L80 92 67 91 69 139 57 131Z M167 36Q211 60 190 106L184 68Z','#152022')+
P('M88 37Q138 14 164 41M89 43Q135 30 159 46M113 67L151 69M119 73l41 2M80 123L92 120M68 141Q51 113 50 134L59 146M156 111l12 33-14 5-13-4M99 139L111 137M138 151L118 163M172 151l6 14M134 183l18 1','none',ink,1.5)+
P('M100 98Q121 88 143 104L116 99Z M161 102L185 99 182 95 167 96Z M106 115Q126 107 139 116L124 115Z M161 116Q176 109 181 114Z',ink)+
P('M111 120Q122 126 139 120M162 121L178 119M120 163Q148 172 171 157L158 171 137 171Z','#dfbd83')+
hatching(115,121,7,9)+
P('M-20 355L-3 219 40 190 61 161 136 310 174 187 246 221 281 363Z','#778881')+
P('M30 199L119 282 52 155 39 165 65 197Z M177 188L149 289 207 214 181 222 193 200Z','#adb3a0')+
P('M-4 257L32 206 8 258 36 231 14 326M16 214L52 186 97 260M125 261L55 161M249 235L212 217 246 280 218 255M185 239L162 277 191 257','none','#d3cdb1',3);
const portrait=(face,color)=>frame(R(0,0,600,600,color)+R(0,310,600,300,'url(#scr)')+G('translate(8 -5)scale(2.4)',face),600);
const city=R(0,0,338,372,'url(#sky)')+many(10,i=>{
 let x=i*40-20,y=88+rnd(148);
 return R(x,y,55,360-y,'#152527')+R(x+8,y-19,2,23,ink)+many(9,j=>R(x+4+(j%3)*12,y+7+Math.floor(j/3)*22,8,12,rnd(1)>.83?'#a58a55':'#33403e'))
})+P('M0 69Q193 142 349 69M0 52Q192 144 335 29M11 181L329 7','none',ink,3)+
many(340,()=>P('M'+rnd(337)+' '+rnd(350)+'l-3 '+rnd(35),'none',rnd(1)>.4?'#abc6b644':'#020a0799',rnd(1)*1.6))+
R(0,328,350,30,'#11171b')+R(0,326,353,4,'#957754')+R(0,351,363,5,'#555852')+R(11,0,13,348,ink)+R(196,0,17,330,ink)+R(216,0,2,329,'#95967c')+R(309,0,24,333,ink)+
P('M-20 0L40 0 17 235 25 349 -12 439Z','#1a1d1b');
const wall=R(0,0,600,800,'url(#wall)')+
many(460,()=>{let x=rnd(615),y=rnd(480);return P('M'+x+' '+y+'l'+rnd(7)+' '+rnd(15)+' -4 '+rnd(65)+'Z',rnd(1)<.6?'#161c1c27':'#eac58620','none')})+
P('M328 6L381 51 364 78 379 110 355 136 363 195 341 207 359 186 348 125 371 112 359 78Z M601 84L564 123 565 165 521 195 514 236 509 203 551 161 548 108Z','#33392f','none')+
P('M334 0L347 18 346 150 338 186 347 205 339 357 310 370 326 247Z','#262820')+
city+
P('M368 12L601 31 601 145 364 120Z','#93937a',ink,4)+P('M365 96L601 115 601 147 365 121Z','#353a30')+
many(4,i=>P('M376 '+(97+i*6)+'l224 18','none',i==3?'#96927a':ink,2.6))+
P('M373 22L589 41 590 99 370 82Z M492 83l14 1 M372 116l-5 59 12 6-1 76 M385 117Q390 154 412 169','none','#383a31',1.8)+
hatching(378,91,28,21)+R(552,97,8,4,'#e6ba52')+R(338,368,262,116,'#233632')+
P('M0 357L600 363 600 377 0 375Z','#161c1a')+P('M0 380L600 384M360 375v100m99-100v100m85-100v100','none','#676859',3)+
P('M475 324L541 326 541 370 475 369Z','#cec49e')+R(482,332,21,27,'#958d72')+R(509,332,21,27,'#958d72')+
P('M0 451L601 435V801H0Z','#393936')+P('M128 444L9 663M311 441L212 640M444 439L519 622M40 505L602 473','none',ink,3)+
P('M417 470 Q479 460 553 470 L536 515 Q483 539 433 519Z','#a9aa93')+
E(485,471,69,19,'#97392c')+E(485,471,64,16,'#cac3a0')+E(485,477,51,8,'#52625c')+
P('M429 487l8 12 13-2 10 15 35 1 4 13-61-6Z','#70664e','none');
const table=P('M-4 560L602 509V808H-5Z','url(#desk)',ink,4)+
many(155,()=>P('M'+rnd(640)+' '+(552+rnd(255))+'l-'+rnd(170)+' '+rnd(12),'none',rnd(1)>.54?'#edc37333':'#100f0b66',rnd(2.6)))+
P('M-6 705L601 634M-6 778L604 694','none','#221d1b',3);
const makeLamp=lit=>(lit?E(474,339,197,264,'url(#halo)','none'):'')+E(454,562,87,15,'#0e1415')+E(442,553,55,12,'#544329')+
P('M435 553L422 539 437 515 438 388 449 386 450 518 468 540 451 552Z','#242624')+
P('M440 410L445 512 455 535M406 549Q417 542 432 543','none',lit?'#c38b3a':'#696651',3)+
P('M364 406L405 311Q446 301 489 311L526 406Z',lit?'url(#shade)':'#55493a',ink,3)+
E(445,407,81,10,lit?'#ffe7a1':'#222827',lit?'#6e3d16':ink,3)+P('M384 397L418 315M457 315L469 394M482 315l30 84M494 416v38','none',lit?'#aa562b':'#38352e',1.4)+
E(494,457,3,4,lit?'#fdd26e':'#776a50')+E(443,414,11,6,lit?'#fff4bd':'#6a7365','none');
const lamp=makeLamp(true);
const luggage=
E(271,698,219,48,'#110f0c99','none')+
P('M128 590Q153 446 264 479Q303 489 327 587M192 586Q217 429 341 505L378 590','none',ink,18)+
P('M127 574Q156 449 259 476M202 551Q252 436 341 505','none','#956f40',3)+
P('M58 704L71 595 87 563 126 545 366 527 416 543 441 593 465 678 423 708 114 743Z','url(#leather)','#0d0e0f',5)+
P('M70 607L114 563 363 539 400 551 412 581 108 610 116 731 83 697Z','#36342d')+
P('M112 569L379 546M91 582L123 555 358 534 395 540M128 620L403 592 413 682 138 715ZM136 638L405 610M418 565L441 668M81 613L74 688','none','#746047',2.2)+
P('M130 610L121 560 141 554 162 610 173 729 145 734Z M348 538L364 591 382 708 356 710 338 592 329 539Z','#101517')+
P('M136 557L146 606 155 728M343 541L353 593 370 708M187 667L234 660','none','#8a734f',1.6)+
'<path d="M95 581L389 544M173 637L348 617" stroke="#b18652" stroke-width="4" stroke-dasharray="3 3"/>'+
P('M264 562l26-2-6 12-30 1Z M141 610l19-3 3 22-19 2Z M340 595l21-3 3 22-22 2Z','#ad8045')+
P('M101 616L122 734 82 708 78 688Z M393 672L431 610 456 690 411 698Z','url(#scr)');
const phone=P('M451 693L510 639 576 654 521 717 452 705Z','#121717',ink,4)+P('M463 691L514 646 561 656 512 702Z','#53635e')+
P('M500 666l23 5-46 6m46-6 22-15-16 14 9 7m-15-6-10 11 1 14m9-25 2 13','none','#c3beb0',1.4);
const stool=P('M147 434h138l24 139-23 9-22-76-73 6-22 79-30-2Z','#992e1e')+E(216,438,71,15,'#bc4729');
const ash=E(385,621,49,20,'#262b2b','#998a6a',6)+P('M371 615l10-11 22 8-9 12Z','#a89777')+P('M380 607l37 18','none','#c8ba95',6);
const face=frame(wall+stool+G('translate(42 135) rotate(8 133 159) scale(1.27)',qiang)+table+lamp+
P('M0 502L93 496 178 540 129 616 35 590 0 577Z','#111819')+luggage+phone+
P('M516 745l109-33 4 77-131 11Z M472 769l133-36 10 62-115 12Z M457 785l135-34 34 50-156 8Z','#be543e')+
P('M474 784l112-27 6 18-106 22Z','none','#e0a067'));
// 退房后灯已熄，桌上两只没拆的早餐袋。
const bunBag=E(70,119,73,12,'#141a18a0','none')+
P('M9 111L6 83 23 55 58 32 91 33 131 77 137 111 96 119 34 122Z','#a7ab9344','#22261f')+
P('M17 95Q13 68 48 60L69 53 86 59Q122 63 118 98L108 108Q60 123 26 108Z','#bbb395')+
P('M29 91Q35 70 62 61L52 83 75 61 94 83 86 63Q107 70 110 91M25 98Q56 111 105 101','none','#776d55',2.2)+
P('M7 112L18 70 51 42 43 75 60 33 88 33 120 52 132 89 126 104 147 114 104 123 49 118 19 126Z','#b9bcac38','#a6a694')+
P('M63 33L43 21 39 3 66 15 82 25 99 3 108 7 87 37 77 44 61 39Z','#bfc6b2bf','#434b46')+
P('M49 19L77 36 97 14M63 29l29 7M23 78l19-21-9 43 24-33-5 40M87 45l32 46-20 19 28-11M12 110l24 9 34-6','none','#dfdeca',2.3);
const dawn=frame(wall+stool+table+makeLamp(false)+ash+
G('translate(50 489)rotate(-7 70 90)scale(1.08)',bunBag)+
G('translate(313 541)rotate(6 -70 100)scale(-1.1 1.1)',bunBag)+R(0,0,600,800,'#04192772'));
const breakfast=P('M11 642Q25 550 87 531L106 455 138 448 164 507Q255 488 301 559L332 677 247 691 102 683Z','#c4bda088')+
E(146,600,112,60,'#c9be98')+
P('M37 582Q43 556 95 541L142 559 135 535 169 556 180 538 215 563 244 562 249 599Q154 640 81 608Z','#c4ac83')+
P('M91 629l-49-66 76 75L88 583 150 638M126 523l-14-68 36 75M256 529L196 655 263 597 252 639 319 594 276 668','none','#eee7cc',6);
const change=P('M196 605L450 544 559 637 286 705Z M219 579L503 569 525 688 205 678Z','#647963')+
P('M146 674L437 576 521 676 241 752Z','#948468')+
P('M173 675L433 587 504 673 247 740Z M244 661l161-57 57 59-164 59Z','none','#544938',4)+
E(269,685,26,17,'#72634f')+P('M295 662l42 28-29 17 40 4-20 9M393 675l7-19 70-10M193 684l63 52','none','#c4a875',4);
const cup=P('M304 387L501 385 475 621Q413 663 335 625Z','#d2c59e',ink,4)+
P('M313 436Q395 469 494 434L476 611Q400 640 331 613Z','#c5a671','none')+
P('M320 422L345 613 365 627 350 429ZM460 439L443 612 473 610 491 425Z','#a08b66','none')+
E(403,386,106,29,'#ede5c8')+E(404,386,94,22,'none','#91886d',3)+
P('M404 389l17-124 83-52 8 12-78 49-14 116Z','#d0d6be')+
P('M410 387l17-120 79-48','none','#ad3b2a',4);
const endB=frame(G('scale(1.94 1.36)',city)+R(0,0,600,519,'#babfab66')+G('translate(0 -70)',table)+R(0,720,600,80,'#362620')+
breakfast+change+cup+R(0,0,600,800,'#e4ecc71a'));
// 走廊隔着一块脏玻璃。桌上的包和早餐跟房间共用一组版画。
const meeting=wall+R(0,0,600,800,'#14252c70')+
G('translate(85 266)rotate(5 100 90)scale(.68)',drawQiang(1))+
G('translate(546 242)scale(-.79 .79)',zhou)+
G('translate(0 -42)',table)+G('translate(34 148)scale(.635)',lamp)+
G('translate(166 161)scale(.56)',luggage)+
G('translate(264 315)scale(.46)',cup)+
G('translate(92 496)rotate(-7 70 90)scale(.72)',bunBag)+
G('translate(306 520)rotate(4 -70 100)scale(-.75 .75)',bunBag);
const hallway=frame(
  '<g filter="url(#mist)">'+meeting+'</g>'+
  R(0,0,600,800,'url(#glass)')+
  P('M-10 393L441 0H565L-9 492Z M342 636L600 375V512L440 633Z','#cbede811','none')+
  P('M125 70L168 322 184 739 163 617 159 435Z M482 36L467 498 497 152Z','#dae5e510','none')+
  many(450,()=>{const x=rnd(600),y=rnd(800);return E(x,y,1+rnd(2),1+rnd(4),'#d7e1db50','#25332f55',1)+P('M'+x+' '+y+'l2 '+rnd(34),'none','#d1dbcc44',1)})+
  many(21,()=>P('M'+rnd(600)+' '+rnd(800)+'l1 34 -3 9 2 17 1 30 -3 4 1 28','none','#c6e4e24c',rnd(2.7)))+
  P('M-2 2H600V104L0 128ZM0 658L601 612V804H-2Z','#080f16')+
  P('M0 650L600 605 600 617 0 665Z M0 115L600 91 600 109 0 140Z','#374346')+
  P('M0 128L600 102M0 648L600 604','none','#a9b2a5',3)+
  P('M0 1L101 0 89 793 0 802Z M519 4L606 0 615 800 523 800Z','#09111a')+
  P('M107 101L99 655M511 4L514 605M538 2L542 789','none','#243439',7)+
  P('M57 93L49 572M108 136L99 520M17 661L281 644M535 185L540 439','none','#ad514c',3)+
  P('M7 154L591 122 592 156 0 189Z M0 681L596 636V669L2 716Z','#0d161a')+
  P('M46 148L491 126M14 695L549 651M20 127L14 688','none','#4d5d60',3)+
  P('M444 790L437 743 556 733 565 790Z','#343b39')+E(498,764,19,20,'#0d1419')+
  P('M499 763L181 779 189 795 503 778Z','#777972')+
  P('M185 779L485 763','none','#b4bdb8',3));
const bag=frame(R(0,0,600,600,'url(#desk)')+
many(180,()=>P('M'+rnd(600)+' '+rnd(600)+'l-180 6','none','#17141055',rnd(3)))+
P('M173 134Q171 20 230 19L376 19Q424 19 417 136M159 478Q154 583 232 579L368 580Q443 579 440 476','none','#101517',27)+
P('M171 134Q175 19 230 18L379 17Q421 20 418 136M163 478Q153 580 228 582L365 581Q443 582 440 476','none','#8b714c',3)+
P('M18 149Q37 74 140 82L482 76Q585 94 582 164L590 449Q575 517 483 521L84 524Q22 515 12 450Z','url(#leather)',ink,6)+
P('M43 155L113 114 499 108 553 160 550 453 508 486 91 489 54 455Z','#0b1012','#695541',6)+
'<path d="M43 155L113 114 499 108 553 160 550 453 508 486 91 489 54 455Z" fill="none" stroke="#b28b54" stroke-width="8" stroke-dasharray="3 4"/>'+
P('M67 183L123 137 477 130 531 177 523 437 495 468 104 469 74 433Z','#242723')+R(112,155,385,298,'url(#scr)')+
P('M33 177l-5 240 32 55M540 138l24 22 11 156M97 505l411-5','none','#756249',2),600);
return {room:face,hall:hallway,bag,qiang:portrait(qiang,'#b44730'),zhou:portrait(zhou,'#70837a'),endA:dawn,endB};
})();
// 只请求本页实际出现的插画。加载失败时为当前图片换上备用画。
document.addEventListener('error',event=>{
  const img=event.target;
  const name=img.dataset?.art;
  if(!name || img.getAttribute('src')!==PATHS[name])return;
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Prints[name]||Ink.portraits[name]);
},true);
function art(name,alt,cls='',pose=0){
  const priority=cls==='under'?'high':'auto';
  return '<img draggable="false" fetchpriority="'+priority+'" data-art="'+name+'" data-pose="'+pose+'" class="'+cls+'" alt="'+alt+'" src="'+PATHS[name]+'">';
}
