(()=>{
if(!('serviceWorker' in navigator))return;
const antes=!!navigator.serviceWorker.controller;let pend=false,cu;
const caja=(t,bt,f)=>{cu?.remove();cu=document.createElement('div');cu.id='inst';cu.setAttribute('role','status');cu.style.cssText='position:fixed;left:12px;right:12px;top:calc(12px + env(safe-area-inset-top));z-index:99;max-width:460px;margin:auto;display:flex;gap:12px;align-items:center;background:#0b1f45;color:#fff;padding:12px 16px;border-radius:16px;font-weight:600;box-shadow:0 6px 20px #0006';
  const s=document.createElement('span');s.style.flex='1';s.textContent=t;cu.append(s);const b=(x,g,c)=>{const e=document.createElement('button');e.textContent=x;e.style.cssText='min-height:44px;padding:0 14px;border:0;border-radius:12px;font:inherit;cursor:pointer;'+c;e.onclick=()=>{cu.remove();g?.()};cu.append(e)};
  if(bt){b(bt,f,'background:#fff;color:#0b1f45');b('Ahora no',null,'background:none;color:#fff')}else{const m=cu;setTimeout(()=>m.remove(),5000)}document.body.append(cu)};
const libre=()=>['s','d'].every(i=>document.getElementById(i)?.hidden!==false)&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName);
const cambia=()=>{if(pend&&(document.hidden||libre())){pend=false;location.reload()}};
navigator.serviceWorker.addEventListener('controllerchange',()=>{if(antes){pend=true;cambia()}else{navigator.storage?.persist?.();caja('Lista: ya puedes usarla sin internet.')}});
addEventListener('visibilitychange',cambia);
let ip;addEventListener('beforeinstallprompt',e=>{e.preventDefault();ip=e;if(!sessionStorage.instno)caja('Instálala en tu celular','Instalar',()=>ip.prompt());sessionStorage.instno=1});
navigator.serviceWorker.register('sw.js',{updateViaCache:'none'}).then(r=>addEventListener('visibilitychange',()=>{if(!document.hidden)r.update().catch(()=>{})})).catch(()=>{});
})();
