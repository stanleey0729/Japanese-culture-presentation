// Live MYR -> JPY exchange rate
async function loadRate(){
  const rateEl = document.getElementById('rateValue');
  const updatedEl = document.getElementById('rateUpdated');
  if(!rateEl) return;

  rateEl.textContent = '…';
  updatedEl.textContent = 'Fetching latest rate…';

  try{
    // Primary source: exchangerate.host (free, no key)
    const res = await fetch('https://open.er-api.com/v6/latest/MYR');
    const data = await res.json();
    if(data && data.rates && data.rates.JPY){
      const rate = data.rates.JPY;
      rateEl.textContent = rate.toFixed(2);
      const now = new Date();
      updatedEl.textContent = 'Updated ' + now.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
    }else{
      throw new Error('No JPY rate in response');
    }
  }catch(err){
    rateEl.textContent = '—';
    updatedEl.textContent = 'Rate unavailable — check connection';
    console.error('Exchange rate fetch failed:', err);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadRate();
  const btn = document.getElementById('refreshRate');
  if(btn) btn.addEventListener('click', loadRate);
});
