'use strict';
// 右页的几张小像。版面以黑、灰白两块墨色压在不同色纸上。
const Ink = (()=>{
  const k='#161b1c',w='#f1eddb';
  const box=(d,stroke=k,fill='none',n=2)=>'<path d="'+d+'" stroke="'+stroke+'" fill="'+fill+'" stroke-width="'+n+'"/>';
  const p=(d,c=k)=>box(d,k,c);
  const l=(d,c=k,n=2)=>box(d,c,'none',n);
  const cut=(tone,drawing)=>'<svg xmlns="http://www.w3.org/2000/svg" width="600" height="600" class="inkcut" aria-hidden="true" viewBox="0 0 100 100"><path fill="'+tone+'" stroke="none" d="M1 2L98 0 100 97 2 100Z"/><path d="M-5 92L94 3M-1 84L70 18M22 93L90 29M5 14L22 2M1 38L44 1M4 27L29 3" stroke="#171b1d" opacity=".28"/>'+drawing+'</svg>';
  // 夜班前台，褪色的制服和歪领带。
  const myFace=cut('#41777c',
    p('M-1 97L19 85 31 76 35 58 68 62 73 75 104 86 105 104H-2Z','#121a24')+
    p('M34 63L65 62 72 77 50 92 32 81Z','#bc9790')+
    p('M34 72L48 87 42 99 23 82Z M70 71L51 87 60 100 80 81Z','#c7d5d5')+
    p('M44 87L51 85 56 91 52 96 55 104 44 103 47 94Z')+
    p('M21 38Q21 8 58 13L78 38Q88 38 81 51L75 54 69 65 49 81 40 80 26 67 20 54Z','#e6d5c3')+
    box('M24 37L44 20 66 25 62 39 75 42 69 59 49 77 32 68 41 79 50 80 70 64 76 52 68 19 40 18Z M21 44L37 42 39 48 29 51ZM44 45L63 41 59 49 47 52Z','#a77d7b','#a77d7b',.7)+
    p('M20 49L13 37 14 32 8 36 15 20 10 23Q18 5 44 8L37 3 56 7Q75 5 82 20L88 19 83 25 87 31 78 49 73 42 68 51 63 29 56 36 58 24 43 38 45 28 29 39 33 30 21 40Z')+
    l('M19 25Q25 14 45 13M35 24L46 16M64 14L72 22M76 29L77 35M16 91L27 86M76 87L86 84','#687681',1.3)+
    p('M22 42L35 40 36 42ZM45 42L54 39 64 40 55 41Z')+
    p('M25 46L36 45 30 48Z M48 46L60 44 53 48Z')+
    l('M25 50L33 51M48 51L54 52M40 48L36 59 41 60M36 67L46 66 50 67M40 71L45 71M76 49L79 44',k,1.3));
  const abacus=cut('#618499','<g transform="rotate(-17 50 50)">'+p('M8 22H93V83H8Z')+p('M14 28H87V77H14Z',w)+
    Array.from({length:6},(_,i)=>'<g transform="translate('+(20+i*12)+' 0)">'+l('M0 28V77',k,1.6)+[34+i%2*4,51+(i%3)*3,62+i%3*2,71].map((y,j)=>'<ellipse cy="'+y+'" rx="5" ry="3.65" stroke-width="1.35" fill="'+(i===2&&j===0?'#adc6cf':k)+'"/>').join('')+'</g>').join('')+
    l('M13 45H89',k,4)+l('M12 26H89M11 79H90',w,1.2)+'</g>');
  const hung=cut('#b74d36',
    p('M0 78L92 70 100 100H0Z')+
    p('M19 92L13 65 21 35 28 32 32 8 50 10 45 35 53 45 47 98Z',w)+
    p('M22 39L25 36 41 41 44 53 35 86 15 82Z')+
    l('M17 51l27 8M17 57l18 6M33 11l14 2M31 22l9 2M19 69l15 4',w,2.8)+
    p('M46 43L80 41 73 86 51 90Z',w)+
    p('M48 62L77 59 71 82 52 85Z')+
    p('M56 68L69 64 72 74 63 78Z',w)+l('M51 48L74 46M66 32L77 14M75 34l14-10M56 32l-2-11',k,3));
  const face=cut('#b39446',p('M4 93L17 61 42 51 30 22 37 10 79 7 80 33 69 50 94 70 101 100 0 100Z')+
    p('M32 15Q51 9 80 10L70 42 51 59 30 39Z',w)+p('M48 23L59 25 57 29ZM66 26l9-2-4 4Z')+
    l('M62 28l-1 6 4 1M39 35q14 18 30 6M46 65L17 61 31 72 22 74 35 96M75 62L84 71 71 78 77 83 60 96',k,2)+
    p('M31 47L51 58 72 47 48 99Z',w)+p('M46 60L58 60 52 68 55 81 47 95 43 77 48 69Z')+
    l('M27 65l11 8-9 1 10 20M75 63l-8 15h6L59 94',w,1.6));
  const artifacts={
    real_cash:'M2 9L27 4 30 23 5 28ZM6 12L24 9 26 20 8 23ZM15 14L17 18',
    utility_knife:'M4 28L6 19 20 4 28 10 13 25ZM9 17l7 5M12 14l7 5M16 10l6 5',
    dental_loan:'M6 3H20L26 9V29H6ZM20 3V10H26M10 14H21M10 19H18M10 24H15',
    fake_cash:'M1 12L24 4 27 11Q23 14 29 17L31 22 9 29 7 23Q11 19 4 18ZM19 7L25 23M9 15l7-3M11 20l6-3',
    lining_docs:'M14 25V14M11 15H3V30H18V12H3ZM5 11V8H14V11M10 6Q2 3 14 1 19 6 10 6ZM20 5L28 4 31 26 20 28M21 11L25 10M21 15H25',
    phone:'M8 2H24V30H8ZM10 6H23M10 24H23M15 27H17M24 8L16 15 18 20 9 17M16 15l-3-5'
  };
  return {portraits:{me:myFace,abacus,hangover:hung,dignity:face},icon:id=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+artifacts[id]+'"/></svg>'};
})();
