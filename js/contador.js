const counterService=new URL('../contador/',import.meta.url).href;
export async function showCounter(element){
  if(!/^https?:$/.test(location.protocol)||['localhost','127.0.0.1'].includes(location.hostname))return;
  try{
    const key=location.host+location.pathname.replace(/index\.html$/,'');
    const response=await fetch(counterService+key.replace(/\/$/,'')+'.svg?label=acessos',{cache:'no-store'});
    if(!response.ok)return;
    const svg=new DOMParser().parseFromString(await response.text(),'image/svg+xml');
    const value=svg.documentElement.getAttribute('aria-label')||svg.querySelector('title')?.textContent||'';
    const label=Array.from(svg.querySelectorAll('text')).map(node=>node.textContent.trim()).reverse().find(label=>/^[\d,]+$/.test(label));
    const match=value.match(/acessos:\s*([\d,]+)$/i)||(label && [label,label]);
    if(match)element.textContent=match[1].replaceAll(',','').padStart(8,'0');
  }catch{}
}
