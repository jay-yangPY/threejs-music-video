(()=>{
const RAW='https://raw.githubusercontent.com/jay-yangPY/threejs-music-video/xhs-tmp/k19/';
const W=ms=>new Promise(r=>setTimeout(r,ms));
window.__imgs=async(k,n)=>{const dt=new DataTransfer(); for(let i=1;i<=n;i++){const b=await (await fetch(RAW+k+'_'+i+'.jpg',{cache:'no-store'})).blob(); dt.items.add(new File([b],k+'_'+i+'.jpg',{type:'image/jpeg'}));} const inp=document.querySelector('input[type=file]'); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true})); return 'ok '+dt.files.length;};
window.__pdf=async(k,name)=>{const inp=[...document.querySelectorAll('input[type=file]')].find(i=>/pdf/.test(i.accept)); if(!inp) return 'noinput '+[...document.querySelectorAll('input[type=file]')].map(i=>i.accept).join('|'); const b=await (await fetch(RAW+k+'.pdf',{cache:'no-store'})).blob(); const dt=new DataTransfer(); dt.items.add(new File([b],name,{type:'application/pdf'})); inp.files=dt.files; inp.dispatchEvent(new Event('change',{bubbles:true})); return 'ok '+b.size;};
})();
