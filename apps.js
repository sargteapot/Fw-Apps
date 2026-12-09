// Add future apps here. Stable releases are preferred; previews are clearly labelled.
const apps = [
 {name:'FW Driver',repo:'transport',icon:'FW D',theme:'driver',category:'Transport & logistics',coverTitle:'Driver',coverLine:'Keep the wheels turning',glyph:'truck',description:'Vehicle transport and dispatch management.',snapshot:{tag_name:'transport',prerelease:true,assets:[{name:'DispatchApp.apk',browser_download_url:'https://github.com/sargteapot/transport/releases/download/transport/DispatchApp.apk'}]}},
 {name:'FW Timesheets',repo:'Timesheet',icon:'FW T',theme:'time',category:'Work & productivity',coverTitle:'Timesheets',coverLine:'Make every hour count',glyph:'clock',description:'Work hours, signatures and timesheet exports.',snapshot:{tag_name:'v1.4',prerelease:false,assets:[{name:'FW-Timesheets-4.apk',browser_download_url:'https://github.com/sargteapot/Timesheet/releases/download/v1.4/FW-Timesheets-4.apk'}]}},
 {name:'FW Clicker',repo:'Fw-Clicker',icon:'FW C',theme:'clicker',category:'Touch & automation',coverTitle:'Clicker',coverLine:'A lighter touch',glyph:'pointer',early:true,description:'Advanced touch and gesture automation.',snapshot:{tag_name:'v0.1.14-alpha',prerelease:true,assets:[{name:'FW-Clicker-15.apk',browser_download_url:'https://github.com/sargteapot/Fw-Clicker/releases/download/v0.1.14-alpha/FW-Clicker-15.apk',size:734560}]}}
 ,{name:'FW Sales Tracker',repo:'Fw-Sales-Tracker',theme:'sales',category:'Sales & inventory',coverTitle:'Sales Tracker',coverLine:'Every sale tells a story',glyph:'ledger',early:true,description:'An offline sales and inventory ledger for products and services, with orders, stock, receipts and optional publishing royalties.',snapshot:{tag_name:'v0.5.1',prerelease:false,assets:[{name:'FW-Sales-Tracker-6.apk',browser_download_url:'https://github.com/sargteapot/Fw-Sales-Tracker/releases/download/v0.5.1/FW-Sales-Tracker-6.apk',size:1529834}]},developmentVersion:'0.5.1'}
 ,{name:'FW Fuel Tracker',repo:'Fw-Fuel',theme:'fuel',category:'Motoring & running costs',coverTitle:'Fuel Tracker',coverLine:'Every kilometre counts',glyph:'fuel',early:true,description:'An offline-first vehicle fuel and AdBlue log, with odometer readings, optional GPS, running costs, full-to-full fuel economy, JSON backups and CSV exports.',snapshot:null,developmentVersion:'0.2-alpha'}
 ,{name:'FW Speedometer',repo:'Fw-Speedometer',theme:'speed',category:'Motoring & GPS',coverTitle:'Speedometer',coverLine:'Every journey, every kilometre',glyph:'speed',early:true,description:'A GPS speedometer with digital and analogue displays, vehicle profiles, trip statistics, configurable speed alerts and a floating speed display. Supplementary information only; not a calibrated vehicle speedometer. Set controls while parked.',snapshot:{tag_name:'v0.5-alpha',prerelease:true,assets:[{name:'FW-Speedometer-v0.5-alpha-code5.apk',browser_download_url:'https://github.com/sargteapot/Fw-Speedometer/releases/download/v0.5-alpha/FW-Speedometer-v0.5-alpha-code5.apk',size:44048}]},developmentVersion:'0.5-alpha'}
];
const owner='sargteapot';
function el(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value)n.textContent=value;return n;}
function link(label,url,secondary=false){const a=el('a','button'+(secondary?' secondary':''),label);a.href=url;return a;}
function validAsset(a,repo){if(!a||typeof a.name!=='string'||!a.name.toLowerCase().endsWith('.apk')||/debug|unsigned|unaligned/i.test(a.name))return false;try{const u=new URL(a.browser_download_url);return u.protocol==='https:'&&u.hostname==='github.com'&&u.pathname.toLowerCase().startsWith(('/'+owner+'/'+repo+'/releases/download/').toLowerCase());}catch{return false;}}
function assetsFor(r,app){return (r?.assets||[]).filter(a=>validAsset(a,app.repo));}
function show(app,r,status,buttons,cached=false){
 buttons.replaceChildren();const assets=assetsFor(r,app);const alpha=Boolean(app.early || (r && /alpha/i.test(r.tag_name))); // Product maturity is separate from GitHub's release channel.
 const kind=r?(alpha?'Alpha edition':r.prerelease?'Preview edition':'Stable edition'):(app.early?'Alpha · in development':'Release unavailable');
 status.className='meta status '+(alpha||r?.prerelease?'preview':r?'stable':'');
 status.textContent=kind+(r?' · '+r.tag_name:app.developmentVersion?' · v'+app.developmentVersion:'')+(cached&&r?' · last known release':'');
 const note=status.parentElement.querySelector('.release-note');
 if(note)note.textContent=alpha?(assets.length?'Early development build. Expect rough edges; export a backup before updating.':cached?'Still fresh: under active development. Release availability could not be checked.':'Still fresh: under active development. No public APK release is available yet.') :r?.prerelease?'Testing build; not yet a stable release.':r?'Available for Android.':'Check the release history for availability.';
 const universal=assets.find(a=>/universal/i.test(a.name));const picks=universal?[universal]:assets;
 for(const a of picks){const b=link((alpha?'Download alpha':r.prerelease?'Download preview':'Download APK')+(picks.length>1?' · '+a.name:''),a.browser_download_url);buttons.append(b);if(a.size){const size=el('span','file-size', (a.size/1048576).toFixed(1)+' MB');buttons.append(size);}}
 if(!picks.length){const unavailable=el('span','unavailable', cached?'Check release availability':'APK not published yet');buttons.append(unavailable);}
 buttons.append(link(picks.length?'Release history':'View development & releases','https://github.com/'+owner+'/'+app.repo+'/releases',true));
}
async function get(path){const r=await fetch('https://api.github.com/repos/'+path,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(10000)});if(r.status===404)return null;if(!r.ok)throw Error('Release lookup failed');return r.json();}
async function load(app,status,buttons){try{const latest=await get(owner+'/'+app.repo+'/releases/latest');if(latest&&!latest.draft&&!latest.prerelease&&assetsFor(latest,app).length){show(app,latest,status,buttons);return;}const list=await get(owner+'/'+app.repo+'/releases?per_page=100');const available=(list||[]).filter(r=>!r.draft&&assetsFor(r,app).length);const selected=available.find(r=>!r.prerelease)||available[0];show(app,selected,status,buttons);}catch{show(app,app.snapshot,status,buttons,true);}}
const glyphs={
 truck:'<path d="M3 9h11v11H3zM14 12h4l3 4v4h-7"/><circle cx="7" cy="21" r="2"/><circle cx="18" cy="21" r="2"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2M4 3l-2 3M20 3l2 3"/>',
 pointer:'<path d="m5 3 14 11-7 1-3 7-4-19Z"/><path d="M17 3v4M15 5h4M21 9l2-1"/>',
 fuel:'<path d="M3 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h14M5 6h8v6H5zM15 13h2a2 2 0 0 1 2 2v3a1.5 1.5 0 0 0 3 0v-7l-4-4M19 8v3h3"/>',
 speed:'<path d="M4 19a10 10 0 1 1 16 0M12 12l5-5M5 13h2M12 4v2M17 13h2M8 19h8"/><circle cx="12" cy="12" r="1.5"/>',
 ledger:'<rect x="5" y="3" width="15" height="18" rx="1"/><path d="M8 3v18M11 8h6M11 12h6M11 16h4M3 7h4M3 12h4M3 17h4"/>'
};
function makeCover(app,mini=false){
 const cover=el('div','book '+app.theme+(mini?' miniature':''));cover.setAttribute('aria-hidden','true');
 const icon=el('div','cover-icon');icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">'+glyphs[app.glyph]+'</svg>';
 cover.append(el('span','series','Ford Walls software'),el('span','cover-title',app.coverTitle),icon,el('span','cover-line',app.coverLine),el('span','imprint','FW  /  ANDROID'));return cover;
}
const shelf=document.getElementById('shelf');if(shelf)for(const app of apps)shelf.append(makeCover(app,true));
for(const app of apps){
 const card=el('article','app');const info=el('div','app-info');const status=el('div','meta status');status.setAttribute('aria-live','polite');const note=el('p','release-note');const buttons=el('div','buttons');
 info.append(el('div','eyebrow',app.category),el('h3','',app.name),status,el('p','description',app.description),note,buttons);card.append(makeCover(app),info);document.getElementById('apps').append(card);show(app,app.snapshot,status,buttons,true);load(app,status,buttons);
}
