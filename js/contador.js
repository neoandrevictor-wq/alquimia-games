const counterService=new URL('../contador/',import.meta.url).href;
// O Flag Map reúne o portal inteiro. O Hits.sh continua separado por URL.
function showVisitorMap(output){
  const parent=output.parentElement;
  if(!parent || parent.querySelector('.ag-visitor-map'))return;
  const link=document.createElement('a');
  link.className='ag-visitor-map';
  link.href='https://info.flagcounter.com/OG85';
  link.target='_blank';
  link.rel='noopener noreferrer';
  link.style.cssText='display:block;width:min(176px,100%);margin:7px auto 0;padding:0;text-align:center;color:inherit;font:600 12px/1.5 "Segoe UI",sans-serif;text-decoration:none';
  const map=new Image();
  map.alt='Mapa-múndi de visitantes por país — Flag Counter';
  map.style.cssText='display:block;width:100%;height:auto;border:0;border-radius:5px;margin:3px auto 0';
  link.append('Visitantes do portal',map);
  link.style.display='none';
  map.onload=()=>{link.style.display='block'};
  map.onerror=()=>link.remove();
  parent.append(link);
  map.src='https://s05.flagcounter.com/map/OG85/size_s/txt_000000/border_CCCCCC/pageviews_0/viewers_0/flags_0/';
}

export async function showCounter(element,outputs=[element]){
  if(!/^https?:$/.test(location.protocol)||['localhost','127.0.0.1'].includes(location.hostname))return;
  for(const output of outputs)showVisitorMap(output);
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
