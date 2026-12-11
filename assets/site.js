// Shared header/footer and publication rendering.
(function(){
  const pages=[["index.html","Home"],["research.html","Research"],["people.html","People"],["publications.html","Publications"],["join.html","Join"]];
  const here=(location.pathname.split("/").pop()||"index.html");
  const logo='<svg viewBox="0 0 30 20" aria-hidden="true"><circle cx="10" cy="10" r="8.5" fill="none" stroke="#16191d" stroke-width="1.6"/><circle cx="20" cy="10" r="8.5" fill="none" stroke="#0e4f5c" stroke-width="1.6"/><path d="M15 3.2a8.5 8.5 0 0 1 0 13.6a8.5 8.5 0 0 1 0-13.6z" fill="#c2813a"/></svg>';
  document.getElementById("head").outerHTML='<header class="site-head"><div class="wrap"><a class="mark" href="index.html">'+logo+'Human-AI Nexus Group</a><nav class="site-nav">'+pages.slice(1).map(p=>'<a href="'+p[0]+'"'+(p[0]===here?' class="on"':'')+'>'+p[1]+'</a>').join("")+'</nav></div></header>';
  const foot=()=>{document.getElementById("foot").outerHTML='<footer class="site-foot"><div class="wrap"><span>Human-AI Nexus Group · Northeastern University · Boston</span><span><a href="https://github.com/Human-AI-Nexus-Group">GitHub</a> · <a href="https://scholar.google.com/citations?user=9qvTNQ4AAAAJ">Google Scholar</a></span></div></footer>'};
  document.readyState==="loading"?document.addEventListener("DOMContentLoaded",foot):foot();
})();

window.renderPub=function(p,{tags=true}={}){
  const authors=(p.authors||"").replace(/Hang Jiang\*?/,m=>"<b>"+m+"</b>");
  const order=["paper","poster","code","website","demo","data","case","award"];
  const L=p.links||{};
  const keys=Object.keys(L).sort((a,b)=>(order.indexOf(a)+99)%99-(order.indexOf(b)+99)%99);
  const links=keys.length?'<span class="links">'+keys.map(k=>'<a href="'+L[k]+'">'+k+'</a>').join("")+'</span>':"";
  const tg=tags?p.themes.filter(t=>t!=="earlier").map(t=>'<span class="tag">'+AREAS[t].name+'</span>').join("")+(p.topics||[]).map(t=>'<span class="tag topic">'+t+'</span>').join(""):"";
  return '<div class="pub"><div class="t">'+p.title+(p.award?'<span class="badge">'+p.award+'</span>':'')+'</div>'+(authors?'<div class="a">'+authors+'</div>':'')+'<div class="v"><strong>'+p.venue+'</strong>'+links+'</div>'+(tg?'<div class="tags">'+tg+'</div>':'')+'</div>';
};
