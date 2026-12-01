document.addEventListener('visibilitychange',()=>{if(document.hidden)stopSpeech()});
applyLang();renderHome();
if('serviceWorker' in navigator&&location.protocol.startsWith('http')){window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}))}
