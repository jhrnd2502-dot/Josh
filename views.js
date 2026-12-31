/* View figures are reconciled from the four displayed reels. Edit views.json to update. */
(() => {
  const source = document.currentScript?.dataset.source || 'views.json';
  const keys = ['brakes-fail','turn-left','move-over','stop-line'];
  window.PORTFOLIO_VIEW_DATE = 'December 29, 2026';
  if (!/^https?:$/.test(location.protocol)) return;
  fetch(source,{cache:'no-cache'}).then(r=>{if(!r.ok)throw Error('Stats unavailable');return r.json()}).then(data=>{
    if(!keys.every(k=>Number.isSafeInteger(data[k])&&data[k]>=0))return;
    const values=Object.fromEntries(keys.map(k=>[k,data[k]]));values.total=keys.reduce((sum,k)=>sum+values[k],0);
    const display=n=>n.toLocaleString('en-US');
    document.querySelectorAll('[data-view]').forEach(el=>{const v=values[el.dataset.view];if(v!==undefined)el.textContent=display(v)});
    if(typeof data.updated==='string'&&data.updated.trim()){window.PORTFOLIO_VIEW_DATE=data.updated;document.querySelectorAll('[data-view-date]').forEach(el=>el.textContent=data.updated)}
    if(Array.isArray(window.PORTFOLIO_PROJECTS))window.PORTFOLIO_PROJECTS.forEach(p=>{if(keys.includes(p.id))p.metric=display(values[p.id])});
  }).catch(()=>{/* Keep the verified static figures if the JSON is unavailable. */});
})();
