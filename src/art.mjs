// All illustration is drawn here so it can be recolored and reused in print.
export const LEAF='M0,-30C-8,-48-42,-46-43,-14C-44,16-16,32,0,58C16,32,44,16,43,-14C42,-46,8,-48,0,-30Z';
export const VEINS='M0,-44V46M0,-18C-12,-22-24,-26-34,-24M0,-18C12,-22,24,-26,34,-24M0,0C-12,-6-26,-8-38,-4M0,0C12,-6,26,-8,38,-4M0,18C-8,12-18,10-28,14M0,18C8,12,18,10,28,14';
export const leaf=(x,y,r,s,f,v,sw=2)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="${LEAF}" fill="${f}"/><path d="${VEINS}" fill="none" stroke="${v}" stroke-width="${sw}" stroke-linecap="round"/></g>`;
const flower=(x,y,s,c,d)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,72,144,216,288].map(a=>`<ellipse cx="0" cy="-7" rx="4" ry="6.5" fill="${c}" transform="rotate(${a})"/>`).join('')}<circle r="3.6" fill="${d}"/></g>`;
export const blossom=(x,y,r,s,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0,0C-9,18-9,46-2,66C7,46,8,18,0,0Z" fill="${c.bract}"/><path d="M0,22C10,44,8,58,6,74M8,56C16,62,20,70,22,80M7,60C-2,68-6,76-10,84" fill="none" stroke="${c.stem}" stroke-width="2" stroke-linecap="round"/>${flower(6,80,1,c.petal,c.dot)}${flower(24,86,.85,c.petal,c.dot)}${flower(-12,90,.9,c.petal,c.dot)}</g>`;
export const PAL={
 night:{bg:'#1D4A38',l1:'#2F6B50',l2:'#3E8061',v:'#1D4A38',stem:'#6E9C7E',bract:'#8DB593',petal:'#F3DE8E',dot:'#C9993A'},
 day:{bg:'#EAF1E4',l1:'#C6DABC',l2:'#D6E5CD',v:'#EAF1E4',stem:'#A9C39F',bract:'#BFD5B2',petal:'#F0D676',dot:'#C9993A'}};
export function paper(p,W=300,H=340){ // half-drop repeat
 const m=(x,y)=>`<path d="M${x},${y-150}C${x+46},${y-90}${x-46},${y-10}${x},${y+60}S${x+30},${y+150},${x},${y+190}" fill="none" stroke="${p.stem}" stroke-width="2.5"/>`+
  leaf(x-52,y-66,38,.95,p.l1,p.v)+leaf(x+56,y-22,-42,.88,p.l2,p.v)+leaf(x-46,y+62,30,.8,p.l2,p.v)+leaf(x+44,y+104,-34,.7,p.l1,p.v)+blossom(x+16,y-104,-28,.72,p)+blossom(x-10,y+4,24,.62,p);
 let s='';for(const dx of[-W,0,W])for(const[x,y]of[[75,-170],[75,170],[75,510],[225,0],[225,340]])s+=m(x+dx,y);
 return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}"><rect width="${W}" height="${H}" fill="${p.bg}"/>${s}</svg>`;}

export function trailer(t){
 const n=t.doors, L=t.stations===2?430:t.stations===3?560:690, x0=130, W=L+x0+90, y0=92, h=208, sp=L/n, lit='#F6DF93';
 let d='';
 for(let i=0;i<n;i++){const cx=x0+sp*(i+.5);
  d+=`<g><rect x="${cx-34}" y="${y0+34}" width="68" height="${h-40}" rx="34" fill="#1D4A38"/><rect x="${cx-34}" y="${y0+80}" width="68" height="${h-86}" fill="#1D4A38"/><path d="M${cx-18},${y0+100}v-26a18,18 0 0 1 36,0v26z" fill="${lit}"/><path d="M${cx},${y0+56}v44M${cx-18},${y0+82}h36" stroke="#1D4A38" stroke-width="2.5"/><circle cx="${cx+24}" cy="${y0+128}" r="4" fill="#D8B25A"/>
  <circle cx="${cx-54}" cy="${y0+64}" r="26" fill="${lit}" opacity=".35"/><path d="M${cx-60},${y0+54}h12l-2,20h-8zM${cx-54},${y0+54}v-8" fill="${lit}" stroke="#9A7627" stroke-width="2"/>
  <path d="M${cx-42},${y0+h-4}h84v12h-84zM${cx-48},${y0+h+14}h96v12h-96zM${cx-54},${y0+h+32}h108v12h-108z" fill="#C9D3C6"/><path d="M${cx-52},${y0+h+42}v-62l10,-18M${cx+52},${y0+h+42}v-62l-10,-18" fill="none" stroke="#9A7627" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></g>`;}
 for(let i=1;i<n;i++){const cx=x0+sp*i; if(n===2) d+=leaf(cx,y0+76,0,n===2&&t.stations===5?.95:.7,'#2F6B50','#F7FAF5',2.4);}
 const wx=n===2?x0+L/2:x0+sp*1;
 const wheels=(n===2?[wx-32,wx+32]:[x0+sp-20,x0+sp+20]).map(c=>`<circle cx="${c}" cy="${n===2?y0+h+16:y0+h+24}" r="${n===2?27:19}" fill="#22302A"/><circle cx="${c}" cy="${n===2?y0+h+16:y0+h+24}" r="${n===2?12:8}" fill="#C9D3C6"/>`).join('');
 return `<svg class="trailer-art" viewBox="0 0 ${W} 372" role="img" aria-label="Drawing of ${t.name}, a white trailer with ${n} green doors, steps and porch lanterns"><ellipse cx="${W/2}" cy="346" rx="${W/2-20}" ry="12" fill="#14291F" opacity=".12"/>
 <rect x="${x0+L*.3}" y="${y0-34}" width="92" height="24" rx="5" fill="#C9D3C6"/><path d="M${x0},${y0+h-26}L38,${y0+h+4}h${x0-38}" fill="none" stroke="#22302A" stroke-width="9" stroke-linejoin="round"/><path d="M52,${y0+h}v40" stroke="#22302A" stroke-width="7"/><path d="M38,${y0+h+42}h28" stroke="#22302A" stroke-width="7" stroke-linecap="round"/>
 <path d="M${x0-8},${y0-12}h${L+16}a8,8 0 0 1 8,8v8h-${L+32}v-8a8,8 0 0 1 8,-8z" fill="#2F6B50"/><rect x="${x0}" y="${y0}" width="${L}" height="${h}" rx="6" fill="#FDFEFC" stroke="#C9D3C6" stroke-width="2"/><path d="M${x0+1},${y0+h-48}h${L-2}v42a6,6 0 0 1-6,6h-${L-14}a6,6 0 0 1-6,-6z" fill="#E3ECDD"/><path d="M${x0},${y0+h-48}h${L}" stroke="#C9D3C6" stroke-width="3"/>${wheels}${d}</svg>`;}

export function room(paperHref){ // the interior, used with hotspots
 return `<svg class="room-art" viewBox="0 0 900 640" role="img" aria-label="Drawing of the inside: green leaf wallpaper, oval mirror, sink with running water, toilet, basket and folded towels" preserveAspectRatio="xMidYMid slice">
 <defs><pattern id="wp" width="210" height="238" patternUnits="userSpaceOnUse"><image href="${paperHref}" width="210" height="238"/></pattern><radialGradient id="gl"><stop offset="0" stop-color="#FFF1B8" stop-opacity=".75"/><stop offset="1" stop-color="#FFF1B8" stop-opacity="0"/></radialGradient></defs>
 <rect width="900" height="430" fill="url(#wp)"/><rect y="424" width="900" height="150" fill="#F4F8F1"/>${Array.from({length:30},(_,i)=>`<path d="M${i*31+8},436v138" stroke="#D5E0CF" stroke-width="2"/>`).join('')}<rect y="418" width="900" height="14" fill="#fff"/><rect y="432" width="900" height="3" fill="#C9D3C6"/>
 <rect y="566" width="900" height="74" fill="#B98F5E"/><path d="M0,590H900M0,616H900M140,566v24M420,566v24M700,566v24M280,590v26M560,590v26M820,590v26" stroke="#A27A4B" stroke-width="2"/>
 <circle cx="196" cy="210" r="120" fill="url(#gl)"/><circle cx="544" cy="210" r="120" fill="url(#gl)"/>
 ${[196,544].map(x=>`<path d="M${x},262v-30" stroke="#C39A45" stroke-width="7"/><circle cx="${x}" cy="262" r="10" fill="#C39A45"/><path d="M${x-22},232l8,-46h28l8,46z" fill="#FFF6D2" stroke="#C39A45" stroke-width="3"/>`).join('')}
 <ellipse cx="370" cy="208" rx="118" ry="152" fill="#C39A45"/><ellipse cx="370" cy="208" rx="106" ry="140" fill="#E8F1EE"/><path d="M300,250L400,95M335,300L455,130" stroke="#fff" stroke-width="16" opacity=".7" stroke-linecap="round"/>
 <rect x="170" y="420" width="400" height="20" rx="4" fill="#fff" stroke="#C9D3C6" stroke-width="2"/><rect x="186" y="440" width="368" height="134" fill="#2F6B50"/><path d="M200,454h164v106H200zM376,454h164v106H376z" fill="none" stroke="#1D4A38" stroke-width="3"/><circle cx="352" cy="506" r="5" fill="#D8B25A"/><circle cx="388" cy="506" r="5" fill="#D8B25A"/>
 <path d="M300,420c4,-20 24,-26 70,-26s66,6 70,26z" fill="#fff" stroke="#C9D3C6" stroke-width="2"/><path d="M370,394v-34a16,16 0 0 1 32,0v8" fill="none" stroke="#C39A45" stroke-width="8" stroke-linecap="round" transform="translate(-16 0)"/><path class="water" d="M386,374v22" stroke="#9CCBD8" stroke-width="5" stroke-linecap="round"/>
 <rect x="206" y="400" width="66" height="9" rx="4" fill="#fff" stroke="#C9D3C6"/><rect x="206" y="409" width="66" height="10" rx="4" fill="#F3DE8E"/><rect x="209" y="391" width="60" height="9" rx="4" fill="#F3DE8E"/>
 <path d="M478,420v-34h26v34z" fill="#C6DABC"/><path d="M491,386v-14h12" stroke="#1D4A38" stroke-width="5" fill="none"/>
 <path d="M520,420l-6,-26h46l-6,26z" fill="#B98F5E"/><circle cx="526" cy="392" r="8" fill="#F3DE8E"/><circle cx="540" cy="389" r="9" fill="#fff"/><circle cx="552" cy="393" r="7" fill="#C6DABC"/>
 <rect x="690" y="372" width="112" height="86" rx="8" fill="#fff" stroke="#C9D3C6" stroke-width="2.5"/><rect x="682" y="364" width="128" height="14" rx="6" fill="#fff" stroke="#C9D3C6" stroke-width="2.5"/><path d="M700,388h20" stroke="#C39A45" stroke-width="6" stroke-linecap="round"/><path d="M674,462h144c0,46-22,58-34,66v44h-76v-44c-12,-8-34,-20-34,-66z" fill="#fff" stroke="#C9D3C6" stroke-width="2.5"/><rect x="666" y="452" width="160" height="16" rx="8" fill="#fff" stroke="#C9D3C6" stroke-width="2.5"/>
 <path d="M734,364c-6,-26 4,-40 8,-58M742,364c6,-20 18,-26 24,-44M738,364c-14,-18-22,-20-28,-36" stroke="#6E9C7E" stroke-width="3" fill="none"/>${flower(742,302,1.5,'#fff','#C9993A')}${flower(768,316,1.3,'#F3DE8E','#C9993A')}${flower(708,324,1.3,'#F3DE8E','#C9993A')}<path d="M722,364l4,-24h28l4,24z" fill="#C6DABC"/>
 <rect x="620" y="70" width="250" height="34" rx="8" fill="#fff" stroke="#C9D3C6" stroke-width="2"/><path d="M640,90h210M640,96h210" stroke="#C9D3C6" stroke-width="2"/><circle cx="852" cy="79" r="3" fill="#2F6B50"/>
 <rect x="640" y="250" width="0" height="0"/><rect x="60" y="250" width="40" height="58" rx="5" fill="#fff" stroke="#C9D3C6" stroke-width="2"/><rect x="73" y="266" width="14" height="26" rx="3" fill="#C39A45"/></svg>`;}
