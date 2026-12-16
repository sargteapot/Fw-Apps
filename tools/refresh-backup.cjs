const fs=require('node:fs');
const {verify}=require('../apps.js');
const path='catalogue-snapshot.json';
async function refresh(){
 const raw=fs.readFileSync(process.argv[2],'utf8');
 if(Buffer.byteLength(raw)>1024*1024)throw Error('Oversized catalogue');
 const envelope=JSON.parse(raw);
 const data=await verify(envelope);
 const prior=JSON.parse(fs.readFileSync(path,'utf8'));
 // Read only the sequence from the tracked copy, even if it has expired.
 const baseline=JSON.parse(Buffer.from(prior.payload,'base64'));
 if(data.sequence<baseline.sequence||data.sequence===baseline.sequence&&envelope.payload!==prior.payload)throw Error('Refusing inconsistent sequence');
 if(data.expiresAt-Date.now()/1000<172800)throw Error('Signed catalogue expires in under two days');
 for(const previous of baseline.apps){
  const old=previous.releases[0],current=data.apps.find(a=>a.id===previous.id)?.releases[0];
  if(old&&current&&(old.certificateSha256!==current.certificateSha256||current.versionCode<old.versionCode||
   current.versionCode===old.versionCode&&current.sha256!==old.sha256))throw Error('Release continuity failed for '+previous.id);
 }
 if(data.sequence>baseline.sequence)fs.writeFileSync(path,JSON.stringify({payload:envelope.payload,signature:envelope.signature})+'\n');
 console.log('Verified catalogue sequence',data.sequence);
}
refresh().catch(error=>{console.error(error.message);process.exitCode=1;});
