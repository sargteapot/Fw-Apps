// Add future apps here. Stable releases are preferred; previews are clearly labelled.
const apps = [
 {"name":"FW Launcher","repo":"Fw-Launcher","theme":"launcher","art":"assets/launcher.webp","category":"Home & personalisation","early":true,"description":"Lightweight Android home screen replacement with swipe navigation, a searchable app drawer, frequent and recently updated apps, folders, a dock and native widgets. Early testing build; keep your existing launcher installed as a fallback.","snapshot":{"tag_name":"v0.2.0-alpha","prerelease":true,"assets":[{"name":"FW-Launcher-2.apk","browser_download_url":"https://github.com/sargteapot/Fw-Launcher/releases/download/v0.2.0-alpha/FW-Launcher-2.apk","size":4824524}]},"developmentVersion":"0.2.0-alpha"},
 {"name":"FW Hub","repo":"Fw-hubapp","theme":"hub","art":"https://raw.githubusercontent.com/sargteapot/Fw-hubapp/477c8e22388803f4ea47001782a5f08c6fc066e9/app/src/main/assets/icons/hub.webp","category":"Application manager","early":true,"description":"Manage your Ford Walls Android apps in one place. Rounded dashboard, installed app detection, verified public APK installs and sequential Update All, with Hub updating itself last. Other apps use a seven-day verified catalogue snapshot; live refresh is not connected yet.","snapshot":{"tag_name":"v0.2.0-alpha","prerelease":true,"assets":[{"name":"FW-Hub-2.apk","browser_download_url":"https://github.com/sargteapot/Fw-hubapp/releases/download/v0.2.0-alpha/FW-Hub-2.apk"}]},"developmentVersion":"0.2.0-alpha"},
 {name:'FW Speedometer',repo:'Fw-Speedometer',theme:'speed',art:'assets/speedometer.webp',category:'Motoring & GPS',early:true,description:'GPS speedometer with digital and analogue dashboards, two minimal display modes, vehicle profiles, trip statistics, custom speed colours, audible alerts, performance timing for closed courses and a lockable floating display. Native in-app updates. Not a calibrated speedometer; set controls while parked.',snapshot:{tag_name:'v0.9-alpha',prerelease:true,assets:[{name:'FW-Speedometer-v0.9-alpha-code9.apk',browser_download_url:'https://github.com/sargteapot/Fw-Speedometer/releases/download/v0.9-alpha/FW-Speedometer-v0.9-alpha-code9.apk'}]},developmentVersion:'0.9-alpha'},
 {name:'FW Driver',repo:'transport',theme:'driver',art:'assets/driver.png',category:'Transport & logistics',description:'Vehicle transport and dispatch management.',snapshot:{tag_name:'transport',prerelease:true,assets:[{name:'DispatchApp.apk',browser_download_url:'https://github.com/sargteapot/transport/releases/download/transport/DispatchApp.apk'}]}},
 {name:'FW Timesheets',repo:'Timesheet',theme:'time',art:'assets/timesheets.png',category:'Work & productivity',description:'Work hours, signatures and timesheet exports.',snapshot:{tag_name:'v1.4',prerelease:false,assets:[{name:'FW-Timesheets-4.apk',browser_download_url:'https://github.com/sargteapot/Timesheet/releases/download/v1.4/FW-Timesheets-4.apk'}]}},
 {name:'FW Clicker',repo:'Fw-Clicker',theme:'clicker',art:'assets/clicker.png',category:'Touch & automation',early:true,description:'Advanced touch and gesture automation.',snapshot:{tag_name:'v0.1.14-alpha',prerelease:true,assets:[{name:'FW-Clicker-15.apk',browser_download_url:'https://github.com/sargteapot/Fw-Clicker/releases/download/v0.1.14-alpha/FW-Clicker-15.apk',size:734560}]}}
 ,{name:'FW Sales Tracker',repo:'Fw-Sales-Tracker',theme:'sales',art:'assets/sales.png',category:'Sales & inventory',early:true,description:'Track sales, stock, orders and receipts, with optional publishing royalties.',snapshot:{tag_name:'v0.5.1',prerelease:false,assets:[{name:'FW-Sales-Tracker-6.apk',browser_download_url:'https://github.com/sargteapot/Fw-Sales-Tracker/releases/download/v0.5.1/FW-Sales-Tracker-6.apk',size:1529834}]},developmentVersion:'0.5.1'}
 ,{name:'FW Fuel Tracker',repo:'Fw-Fuel',theme:'fuel',art:'assets/fuel.webp',category:'Motoring & running costs',early:true,description:'Log fuel, AdBlue, kilometres and running costs. Track fuel economy, with optional GPS, backups and exports.',snapshot:null,developmentVersion:'0.2-alpha'}
];
const owner='sargteapot';
function el(tag,cls,value){const n=document.createElement(tag);if(cls)n.className=cls;if(value)n.textContent=value;return n;}
function link(label,url,secondary=false){const a=el('a','button'+(secondary?' secondary':''),label);a.href=url;return a;}
function validAsset(a,repo){if(!a||typeof a.name!=='string'||!a.name.toLowerCase().endsWith('.apk')||/debug|unsigned|unaligned/i.test(a.name))return false;try{const u=new URL(a.browser_download_url);return u.protocol==='https:'&&u.hostname==='github.com'&&u.pathname.toLowerCase().startsWith(('/'+owner+'/'+repo+'/releases/download/').toLowerCase());}catch{return false;}}
function assetsFor(r,app){return (r?.assets||[]).filter(a=>validAsset(a,app.repo));}
function show(app,r,status,buttons,cached=false){
 buttons.replaceChildren();const assets=assetsFor(r,app);const alpha=Boolean(app.early || (r && /alpha/i.test(r.tag_name))); // Product maturity is separate from GitHub's release channel.
 const kind=r?(alpha?'Alpha release':r.prerelease?'Preview release':'Stable release'):(app.early?'Alpha · in development':'Release unavailable');
 status.className='meta status '+(alpha||r?.prerelease?'preview':r?'stable':'');
 status.textContent=kind+(r?' · '+r.tag_name:app.developmentVersion?' · v'+app.developmentVersion:'')+(cached&&r?' · last known release':'');
 const note=status.closest('.app').querySelector('.release-note');
 if(note){note.hidden=Boolean(r&&!alpha&&!r.prerelease);note.textContent=alpha?(assets.length?'Early development — bugs possible. Back up before updating.':cached?'Still fresh: under active development. Release availability could not be checked.':'In development — no public APK yet.') :r?.prerelease?'Testing build — not a stable release.':r?'Available for Android.':'Check the release history for availability.';}
 const universal=assets.find(a=>/universal/i.test(a.name));const picks=universal?[universal]:assets;
 for(const a of picks){const b=link((alpha?'Download alpha':r.prerelease?'Download preview':'Download APK')+(picks.length>1?' · '+a.name:''),a.browser_download_url);if(a.size)b.append(el('span','file-size',a.size<1048576?Math.round(a.size/1024)+' KB':(a.size/1048576).toFixed(1)+' MB'));buttons.append(b);}
 if(!picks.length){const unavailable=el('span','unavailable', cached?'Check release availability':'APK not published yet');buttons.append(unavailable);}
 buttons.append(link(picks.length?'Release history':'View development & releases','https://github.com/'+owner+'/'+app.repo+'/releases',true));
}
async function get(path){const r=await fetch('https://api.github.com/repos/'+path,{headers:{Accept:'application/vnd.github+json'},signal:AbortSignal.timeout(10000)});if(r.status===404)return null;if(!r.ok)throw Error('Release lookup failed');return r.json();}
async function load(app,status,buttons){try{const latest=await get(owner+'/'+app.repo+'/releases/latest');if(latest&&!latest.draft&&!latest.prerelease&&assetsFor(latest,app).length){show(app,latest,status,buttons);return;}const list=await get(owner+'/'+app.repo+'/releases?per_page=100');const available=(list||[]).filter(r=>!r.draft&&assetsFor(r,app).length);const selected=available.find(r=>!r.prerelease)||available[0];show(app,selected,status,buttons);}catch{show(app,app.snapshot,status,buttons,true);}}
function makeIcon(app,mini=false){
 const img=el('img','app-icon '+(mini?'mini-icon ':'')+app.theme);
 img.src=app.art;img.alt='';img.width=mini?68:64;img.height=mini?68:64;img.decoding='async';
 img.addEventListener('error',()=>{const fallback=el('span','app-icon fallback-icon','FW');fallback.setAttribute('aria-hidden','true');img.replaceWith(fallback);},{once:true});
 return img;
}
const mosaic=document.getElementById('shelf');if(mosaic)for(const app of apps)mosaic.append(makeIcon(app,true));
for(const app of apps){
 const card=el('article','app');const heading=el('div','app-heading');const info=el('div','app-info');
 const status=el('div','meta status');status.setAttribute('aria-live','polite');
 const note=el('p','release-note');const buttons=el('div','buttons');
 info.append(el('div','eyebrow',app.category),el('h3','',app.name),status);
 heading.append(makeIcon(app),info);card.append(heading,el('p','description',app.description),note,buttons);
 document.getElementById('apps').append(card);show(app,app.snapshot,status,buttons,true);load(app,status,buttons);
}
