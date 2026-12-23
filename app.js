/* Golden Hour Dramas: product, tour and book data.
   To add a link, paste it into u:'...'. Items with an empty u show as "Coming soon". */
{
const icons={lotus:'<path d="M12 4c-2 3-2 6 0 9 2-3 2-6 0-9zM5 8c0 4 3 6 7 6-1-4-3-6-7-6zm14 0c-4 0-6 2-7 6 4 0 7-2 7-6zM4 17h16M7 20h10"/>',
  bed:'<path d="M3 18V8M3 14h18v4M21 18v-4a3 3 0 0 0-3-3H10v3"/><circle cx="6.5" cy="11.5" r="1.8"/>',
  dress:'<path d="M9 3l-1 4 4 2 4-2-1-4M8 7L5 21h14L16 7"/>',
  eye:'<path d="M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12z"/><circle cx="12" cy="12" r="2.5"/><path d="M10 18l-2 4M14 18c1 2 3 3 5 2"/>',
  beads:'<circle cx="5" cy="9" r="2"/><circle cx="9" cy="14" r="2"/><circle cx="15" cy="14" r="2"/><circle cx="19" cy="9" r="2"/><circle cx="12" cy="16" r="2"/>',
  liner:'<path d="M4 17L16 5l3 3L7 20z"/><path d="M16 5l3 3"/>',
  temple:'<path d="M3 21h18M5 21V10M9 21V10M15 21V10M19 21V10M3 10h18L12 4z"/>',
  boat:'<path d="M3 16h18l-3 4H6zM12 3v13M12 4l6 9h-6"/>',
  balloon:'<path d="M12 3a6 6 0 0 0-6 6c0 4 4 7 6 8 2-1 6-4 6-8a6 6 0 0 0-6-6zM10 17l1 3h2l1-3"/>',
  pyramid:'<path d="M2 20h20L12 4zM12 4v16"/>',
  palace:'<path d="M3 21h18M5 21v-8h14v8M9 21v-4h6v4M12 3c-2 2-3 3-3 5h6c0-2-1-3-3-5zM5 13c0-2 1-3 2-4M19 13c0-2-1-3-2-4"/>',
  well:'<path d="M3 5h18M5 9h14M7 13h10M9 17h6M11 21h2"/>',
  fort:'<path d="M3 21V9h3v2h2V9h3v2h2V9h3v2h2V9h3v12zM10 21v-5h4v5"/>',
  book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4zM20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  bag:'<path d="M5 8h14l-1 12H6zM9 8a3 3 0 0 1 6 0"/>',
  ring:'<circle cx="12" cy="15" r="6"/><path d="M9 6l3-3 3 3-3 3z"/>',
  crown:'<path d="M3 18h18M4 18L3 7l5 5 4-7 4 7 5-5-1 11"/>',
  scroll:'<path d="M6 4h11a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6M6 4a2 2 0 0 0-2 2v1h3M9 9h7M9 13h7"/>',
  veil:'<path d="M12 3c-4 0-6 3-6 6v12h12V9c0-3-2-6-6-6zM9 8c1 1 5 1 6 0"/>',
  smoke:'<path d="M8 21h8M10 21v-4h4v4M12 17c-2-2 2-4 0-6s2-4 0-7"/>',
  lamp:'<path d="M3 15c3 3 9 3 13 0h3l2-2h-5c-4-2-9-2-13 2zM6 12c0-2 1-3 2-4 0 1 1 2 1 3"/>'
};

const amazon={
  sheets:{t:'Egyptian cotton sheets',d:'Sleep like Egyptian royalty',u:'https://link.amazon/B0d6eZ3HL',i:'bed'},
  horus:{t:'Eye of Horus necklace',d:"Merenet's secret amulet",u:'https://link.amazon/B0j3HpIGE',i:'eye'},
  dress:{t:'Cream linen maxi dress',d:"Merenet's simple linen look",u:'https://link.amazon/B0dQUNvOx',i:'dress'},
  carnelian:{t:'Red carnelian bead necklace',d:'The necklace the Vizier gave her',u:'https://link.amazon/B02HbuiYZ',i:'beads'},
  kohl:{t:'Kohl eyeliner',d:"The Queen's Egyptian eye look",u:'https://link.amazon/B09pZLxVi',i:'liner'},
  lotus:{t:'Floating lotus candles',d:'The floating lamps from the garden proposal',u:'https://link.amazon/B00AiJYjw',i:'lotus'},
  lotusPendant:{t:'Gold lotus pendant necklace',d:'The lotus mark only the King’s daughter has',u:'https://link.amazon/B0htrrHBI',i:'lotus'},
  journal:{t:'Vintage leather journal',d:'Keep your secrets like the old royal record',u:'https://link.amazon/B0dBYykft',i:'book'},
  hairClips:{t:'Gold & pearl hair clips',d:'A bridal touch from The Veil',u:'',i:'crown'},
  bodyOil:{t:'Golden shimmer body oil',d:'The bride’s golden glow',u:'https://link.amazon/B00MHXcvs',i:'liner'},
  rings:{t:'Gold stacking rings set',d:'Inspired by the priest’s ring',u:'https://link.amazon/B07S5FXR8',i:'ring'},
  diffuser:{t:'Essential oil diffuser',d:'Fill your home with temple scents',u:'https://link.amazon/B0g2MoQe9',i:'smoke'},
  candles:{t:'Flameless LED candles',d:'Palace lamplight, safe at home',u:'',i:'lamp'},
  pillowcase:{t:'Silk satin pillowcase',d:'Sleep like a princess',u:'',i:'bed'},
  jewelCase:{t:'Travel jewellery case',d:'Keep your royal jewels safe on the road',u:'https://link.amazon/B0h6PzEKB',i:'bag'}
};

const DATA={
  /* Shop by episode: newest first on the page */
  laundress:[
    {n:1,title:'The Bloodied Robe',items:[amazon.sheets]},
    {n:2,title:'The Sealed Jar',items:[amazon.horus,amazon.dress]},
    {n:3,title:'A Woman I Once Knew',items:[amazon.carnelian]},
    {n:4,title:"The Taster's Cup",items:[amazon.kohl]},
    {n:5,title:'He Knew',items:[amazon.lotus]},
    {n:6,title:'The Birthmark',items:[amazon.lotusPendant]},
    {n:7,title:'The Trade',items:[amazon.journal]},
    {n:8,title:'The Veil',items:[amazon.hairClips,amazon.bodyOil]},
    {n:9,title:'The Oracle',items:[amazon.rings,amazon.diffuser]}
  ],
  /* Gift guide */
  jewellery:[amazon.horus,amazon.carnelian,amazon.lotusPendant,amazon.rings,amazon.jewelCase],
  home:[amazon.sheets,amazon.pillowcase,amazon.lotus,amazon.candles,amazon.diffuser],
  style:[amazon.dress,amazon.kohl,amazon.bodyOil,amazon.hairClips,amazon.journal],
  books:[
    {t:'Nefertiti: Lady of Grace',d:'The real queen’s whole life story',u:'https://link.amazon/B05bt1RVR',i:'book'},
    {t:'Rebel Queen by Michelle Moran',d:'India’s warrior queen of Jhansi',u:'https://link.amazon/B03j7xR7Z',i:'book'},
    {t:'Marie Benedict historical fiction bundle',d:'Hidden women who changed history',u:'https://link.amazon/B07UMfVd2',i:'book'}
  ],
  /* Travel: paste Viator / GetYourGuide / TourRadar links into u */
  egypt:[
    {t:'Karnak & Luxor Temple tour',d:'The great temple avenue from Episodes 8 and 9',u:'',i:'temple'},
    {t:'Valley of the Kings & Hatshepsut Temple',d:'Where the pharaohs were laid to rest',u:'',i:'pyramid'},
    {t:'Luxor hot-air balloon at sunrise',d:'Thebes at golden hour',u:'',i:'balloon'},
    {t:'Nile felucca at sunset',d:'The river where Merenet washed the linen',u:'',i:'boat'},
    {t:'Giza Pyramids & Grand Egyptian Museum',d:'See real royal gold and amulets',u:'',i:'pyramid'},
    {t:'8-day Egypt tour with Nile cruise',d:'Cairo, Luxor, Aswan and Abu Simbel in one trip',u:'',i:'boat'}
  ],
  india:[
    {t:'Amber Fort, Jaipur',d:'Mirror halls like the swayamvar hall in Second Chance Princess',u:'',i:'fort'},
    {t:'Chand Baori stepwell',d:'The deep stepwell where secrets are hidden',u:'',i:'well'},
    {t:'City Palace & Lake Pichola, Udaipur',d:'Royal palaces on the water',u:'',i:'palace'},
    {t:'Taj Mahal sunrise tour, Agra',d:'The greatest love story in stone',u:'',i:'palace'},
    {t:'Mehrangarh Fort, Jodhpur',d:'A red fort like the palace of Chandrapur',u:'',i:'fort'},
    {t:'Golden Triangle tour: Delhi, Agra, Jaipur',d:'India’s royal highlights in one trip',u:'',i:'palace'}
  ]
};

const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inner=(it,cta)=>`<span class="ico"><svg viewBox="0 0 24 24" aria-hidden="true">${icons[it.i]||icons.bag}</svg></span>
  <span class="txt"><b>${esc(it.t)}</b><span>${esc(it.d)}</span></span>`;
const card=(it,cta)=>it.u
  ? `<a class="item" href="${esc(it.u)}" rel="nofollow sponsored noopener" target="_blank">${inner(it)}<span class="go">${cta} &rarr;</span></a>`
  : `<div class="item soon">${inner(it)}<span class="go">Coming soon</span></div>`;

document.querySelectorAll('[data-list]').forEach(el=>{
  const list=DATA[el.dataset.list]||[];
  el.innerHTML=list.map(it=>card(it,el.dataset.cta||'Shop')).join('');
});
document.querySelectorAll('[data-episodes]').forEach(el=>{
  const eps=(DATA[el.dataset.episodes]||[]).slice().reverse();
  el.innerHTML=eps.map(e=>`<div class="ep"><h4>Episode ${e.n}</h4><h5>${esc(e.title)}</h5><div class="list">${e.items.map(it=>card(it,'Shop')).join('')}</div></div>`).join('');
});
document.querySelectorAll('[data-latest]').forEach(el=>{
  const eps=DATA[el.dataset.latest]||[];
  const items=eps.slice().reverse().flatMap(e=>e.items).filter(it=>it.u).slice(0,+el.dataset.count||3);
  el.innerHTML=items.map(it=>card(it,'Shop')).join('');
});
}
document.querySelectorAll('.adwrap').forEach(w=>{
  const v=w.querySelector('video'),b=w.querySelector('.adsound');
  if(!v||!b)return;
  b.addEventListener('click',()=>{
    v.muted=!v.muted;
    if(!v.muted){v.currentTime=0;v.loop=false;v.play();}
    else{v.loop=true;}
    b.innerHTML=v.muted?'&#128263; Tap for sound':'&#128264; Sound on';
  });
  v.addEventListener('ended',()=>{v.muted=true;v.loop=true;v.play();b.innerHTML='&#128263; Tap for sound';});
});

(function(){
  const vids=document.querySelectorAll('video.lazyvid');
  const start=v=>{if(!v.src&&v.dataset.src){v.src=v.dataset.src;}const p=v.play();if(p&&p.catch)p.catch(()=>{});};
  if(!('IntersectionObserver' in window)){vids.forEach(start);return;}
  const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;if(e.isIntersecting)start(v);else if(!v.paused)v.pause();}),{rootMargin:'200px 0px'});
  vids.forEach(v=>io.observe(v));
})();
