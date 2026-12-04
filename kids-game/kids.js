// Shared drawings of Ada, Hadas and Shai.
// svgKid(kid, viewBox) returns an SVG string; a viewBox of '36 26 128 128' gives a head portrait.
const kids=[
  {id:'ada',name:'עדה המדענית',skin:'#6b3f27',hair:'#140c08',style:'pigtails',shirt:'#ff6b9a',pants:'#5b5fc7',coat:true,prop:'flask',
   line:'שלום! אני <b>עדה</b>, ואני מדענית. אני תמיד שואלת "למה?" ובודקת עם ניסויים!'},
  {id:'hadas',name:'הדס המהנדסת',skin:'#fde3cf',hair:'#f3cc5a',style:'loose',shirt:'#ffffff',pants:'#3f7dd6',overalls:true,prop:'wrench',
   line:'היי! אני <b>הדס</b>, ואני מהנדסת. אני מגלה איך דברים עובדים ובונה מכונות!'},
  {id:'shai',name:'שי האדריכל',skin:'#efbf92',hair:'#6b3a1e',style:'short',shirt:'#4fbf8f',pants:'#3a3f5c',prop:'plans',
   line:'אהלן! אני <b>שי</b>, ואני אדריכל. אני מתכנן בתים, גשרים ומגדלים!'}
];

const hair=k=>{
  const c=k.hair;
  if(k.style==='pigtails')return {back:`<circle cx="44" cy="104" r="18" fill="${c}"/><circle cx="156" cy="104" r="18" fill="${c}"/><rect x="54" y="96" width="9" height="16" rx="4" fill="#ff6b9a"/><rect x="137" y="96" width="9" height="16" rx="4" fill="#ff6b9a"/>`,
    front:`<path d="M52 98Q50 42 100 42Q150 42 148 98Q140 70 112 66Q104 80 86 70Q66 74 52 98Z" fill="${c}"/>`};
  if(k.style==='loose')return {back:`<path d="M50 96Q46 38 100 38Q154 38 150 96L158 166Q146 176 132 160L68 160Q54 176 42 166Z" fill="${c}"/>`,
    front:`<path d="M52 96Q50 40 100 40Q150 40 148 96Q132 66 100 64Q70 66 52 96Z" fill="${c}"/>
    <path d="M150 84L172 92L166 106Z" fill="#c92421"/><path d="M150 84L170 74L174 90Z" fill="#e8322f"/>
    <path d="M51 86Q48 32 100 32Q152 32 149 86Q100 64 51 86Z" fill="#e8322f"/>
    <path d="M51 86Q100 64 149 86" stroke="#c92421" stroke-width="4" fill="none"/>
    <g fill="#fff" opacity=".9"><circle cx="78" cy="50" r="3.5"/><circle cx="100" cy="42" r="3.5"/><circle cx="122" cy="50" r="3.5"/><circle cx="66" cy="68" r="3"/><circle cx="90" cy="60" r="3"/><circle cx="112" cy="60" r="3"/><circle cx="135" cy="68" r="3"/></g>
    <circle cx="150" cy="84" r="7" fill="#c92421"/>`};
  return {back:'',front:`<path d="M54 90Q54 44 100 44Q146 44 146 90Q136 66 116 64Q108 72 96 64Q74 64 54 90Z" fill="${c}"/>`};
};

const props={
  flask:`<rect x="146" y="166" width="12" height="20" rx="2" fill="#e8f6ff" stroke="#1d2440" stroke-width="3"/>
    <path d="M146 184L132 214Q130 220 136 220H168Q174 220 172 214L158 184Z" fill="#e8f6ff" stroke="#1d2440" stroke-width="3"/>
    <path d="M139 200H165L171 214Q172 218 168 218H136Q132 218 133 214Z" fill="#6ee07a"/>
    <circle cx="148" cy="194" r="3" fill="#6ee07a"/><circle cx="156" cy="186" r="2" fill="#6ee07a"/>`,
  wrench:`<path d="M152 196L170 150" stroke="#8a93a6" stroke-width="9" stroke-linecap="round"/>
    <path d="M162 146a12 12 0 1 0 18 4l-8 2-4-6z" fill="#8a93a6"/>`,
  plans:`<g transform="rotate(-18 52 186)"><rect x="18" y="178" width="70" height="18" rx="9" fill="#3d7be0"/><ellipse cx="20" cy="187" rx="5" ry="9" fill="#a9c8ff"/></g>`
};

const svgKid=(k,vb='0 0 200 300')=>{
  const h=hair(k),arm=k.coat?'#ffffff':k.shirt;
  const body=k.coat
    ?`<rect x="64" y="140" width="72" height="84" rx="26" fill="#fff" stroke="#d8dde8" stroke-width="2"/><path d="M86 142L100 176L114 142Z" fill="${k.shirt}"/><line x1="100" y1="176" x2="100" y2="222" stroke="#d8dde8" stroke-width="2"/>`
    :k.overalls
    ?`<rect x="64" y="140" width="72" height="84" rx="26" fill="${k.shirt}"/><path d="M72 182H128V214Q128 224 116 224H84Q72 224 72 214Z" fill="${k.pants}"/><path d="M78 182L82 146M122 182L118 146" stroke="${k.pants}" stroke-width="7" stroke-linecap="round"/><circle cx="100" cy="198" r="7" fill="#ffcf3f" stroke="#1d2440" stroke-width="2"/>`
    :`<rect x="64" y="140" width="72" height="84" rx="26" fill="${k.shirt}"/><path d="M84 142Q100 156 116 142" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round"/>`;
  const goggles=k.goggles?`<path d="M54 66Q100 50 146 66" stroke="#1d2440" stroke-width="4" fill="none"/><circle cx="82" cy="60" r="12" fill="#bfe9ff" stroke="#1d2440" stroke-width="4"/><circle cx="118" cy="60" r="12" fill="#bfe9ff" stroke="#1d2440" stroke-width="4"/>`:'';
  const leftHandX=k.prop==='plans'?60:54;
  return `<svg viewBox="${vb}" role="img" aria-label="${k.name}">
  <ellipse cx="100" cy="288" rx="56" ry="9" fill="rgba(0,0,0,.18)"/>
  ${h.back}
  <rect x="80" y="210" width="17" height="64" rx="8" fill="${k.pants}"/><rect x="103" y="210" width="17" height="64" rx="8" fill="${k.pants}"/>
  <ellipse cx="86" cy="278" rx="15" ry="8" fill="#1d2440"/><ellipse cx="114" cy="278" rx="15" ry="8" fill="#1d2440"/>
  ${body}
  ${k.prop==='plans'?props.plans:''}
  <path d="M70 154L${leftHandX} 204" stroke="${arm}" stroke-width="17" stroke-linecap="round"/>
  <path d="M130 154L150 194" stroke="${arm}" stroke-width="17" stroke-linecap="round"/>
  ${k.prop!=='plans'?props[k.prop]:''}
  <circle cx="${leftHandX}" cy="208" r="10" fill="${k.skin}"/><circle cx="152" cy="198" r="10" fill="${k.skin}"/>
  <rect x="91" y="128" width="18" height="18" rx="6" fill="${k.skin}"/>
  <circle cx="100" cy="96" r="48" fill="${k.skin}"/>
  <circle cx="52" cy="100" r="8" fill="${k.skin}"/><circle cx="148" cy="100" r="8" fill="${k.skin}"/>
  ${h.front}${goggles}
  <circle cx="83" cy="100" r="7" fill="#1d2440"/><circle cx="117" cy="100" r="7" fill="#1d2440"/>
  <circle cx="85" cy="97" r="2.5" fill="#fff"/><circle cx="119" cy="97" r="2.5" fill="#fff"/>
  <ellipse cx="72" cy="116" rx="8" ry="5" fill="#ff8f9e" opacity=".55"/><ellipse cx="128" cy="116" rx="8" ry="5" fill="#ff8f9e" opacity=".55"/>
  <path d="M88 118Q100 130 112 118" stroke="#1d2440" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg>`;
};

