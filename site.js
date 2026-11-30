(()=>{"use strict";
const ru=document.documentElement.lang==="ru", t=(a,b)=>ru?a:b;
const current=location.pathname.split("/").pop()||"index.html", page=current.replace(/-en\.html$/,"").replace(/\.html$/,"").replace(/^en$/,"index");
const url=(p,hash="")=>(ru?p+".html":p==="index"?"en.html":p+"-en.html")+hash;
const groups=[
[t("Инженерные изыскания","Engineering surveys"),[["services",t("Все направления","All services")],["geology",t("Инженерно-геологические","Engineering geology")],["geodesy",t("Инженерно-геодезические","Engineering geodesy")],["hydromet",t("Инженерно-гидрометеорологические","Hydrometeorological surveys")],["ecology",t("Инженерно-экологические","Environmental surveys")]]],
[t("Полевые и камеральные работы","Field and office work"),[["field",t("Полевые работы","Fieldwork"),"#fieldwork"],["field",t("Камеральная обработка данных","Data processing"),"#officework"]]],
[t("Лаборатория","Laboratory"),[["laboratory",t("Все лабораторные испытания","All laboratory tests")],["laboratory",t("Испытания бетона","Concrete testing"),"#concrete"],["laboratory",t("Плотность грунтов","Soil density"),"#density"],["laboratory",t("Методы испытаний","Test methods"),"#methods"],["laboratory",t("Коэффициент уплотнения","Compaction coefficient"),"#compaction"]]],
[t("Документы","Documents"),[["documents",t("Разрешительная документация","Permits and certificates")],["company-details",t("Карточка организации","Company details")],["sro",t("Сведения о СРО","SRO membership")]]]];
const header=document.querySelector("header");
header.innerHTML='<a class="brand" href="'+url("index")+'">'+t("НОРСУ","NORSU")+'<small>'+t("ИНЖЕНЕРНЫЕ ИЗЫСКАНИЯ","ENGINEERING SURVEYS")+'</small></a><nav id="nav" aria-label="'+t("Основная навигация","Main navigation")+'">'+groups.map((g,i)=>'<div class="navgroup"><button class="navtoggle" type="button" aria-expanded="false" aria-controls="submenu-'+i+'">'+g[0]+' <span aria-hidden="true">⌄</span></button><div class="submenu" id="submenu-'+i+'" hidden>'+g[1].map(x=>'<a href="'+url(x[0],x[2]||"")+'"'+(page===x[0]?' aria-current="page"':'')+'>'+x[1]+'</a>').join("")+'</div></div>').join("")+'<a class="navcontact" href="'+url("contact")+'">'+t("Контакты","Contact")+'</a></nav><a class="lang" href="'+(ru?(page==="index"?"en.html":page+"-en.html"):page+".html")+'" aria-label="'+t("English version","Русская версия")+'">'+t("EN","RU")+'</a><button class="menu" type="button" aria-label="'+t("Меню","Menu")+'" aria-expanded="false">☰</button>';
const nav=header.querySelector("nav"), menu=header.querySelector(".menu");
const close=g=>{g.querySelector(".navtoggle").setAttribute("aria-expanded","false");g.querySelector(".submenu").hidden=true};
const open=g=>{nav.querySelectorAll(".navgroup").forEach(x=>{if(x!==g)close(x)});g.querySelector(".navtoggle").setAttribute("aria-expanded","true");g.querySelector(".submenu").hidden=false};
nav.querySelectorAll(".navgroup").forEach(g=>{const b=g.querySelector("button");b.onclick=()=>b.getAttribute("aria-expanded")==="true"?close(g):open(g);g.addEventListener("pointerenter",e=>{if(e.pointerType==="mouse"&&matchMedia("(min-width: 1101px)").matches)open(g)});g.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse"&&!g.contains(document.activeElement))close(g)});g.addEventListener("focusout",e=>{if(!g.contains(e.relatedTarget))close(g)})});
menu.onclick=()=>menu.setAttribute("aria-expanded",nav.classList.toggle("open"));
document.addEventListener("keydown",e=>{if(e.key==="Escape"){const g=nav.querySelector('.navtoggle[aria-expanded="true"]')?.closest(".navgroup");if(g){close(g);g.querySelector("button").focus()}else{nav.classList.remove("open");menu.setAttribute("aria-expanded","false")}}});
document.addEventListener("pointerdown",e=>{if(!header.contains(e.target))nav.querySelectorAll(".navgroup").forEach(close)});
if(page==="work"){location.replace(url("index"));return}
const ids=["geology","geodesy","hydromet","ecology","field","laboratory"];
const main=document.querySelector("main");
if(page==="index"){main.querySelectorAll("section.dark").forEach(x=>x.remove());main.querySelectorAll('a[href="work.html"],a[href="work-en.html"]').forEach(a=>a.closest("section")?.remove())}
if(ids.includes(page)){
const section=main.querySelector("section"),h=section.querySelector("h1"),p=section.querySelector("p");
const hero=document.createElement("section");hero.className="hero servicehero";
hero.innerHTML='<video autoplay muted loop playsinline preload="metadata" poster="media/'+page+'.jpg" aria-hidden="true"><source src="media/'+page+'.mp4" type="video/mp4"></video><div class="tag"><a href="'+url("services")+'">← '+t("Все направления","All services")+'</a></div><h1></h1><p></p><a class="cta" href="#scope">'+t("Состав работ","Scope of work")+' ↓</a><button class="stop" aria-label="'+t("Приостановить видео","Pause video")+'">Ⅱ</button><span class="caption">'+t("Иллюстративная съёмка · Pexels","Illustrative footage · Pexels")+'</span>';
hero.querySelector("h1").textContent=h.textContent;hero.querySelector("p").textContent=p.textContent;h.remove();p.remove();section.querySelector(".tag")?.remove();section.id="scope";main.prepend(hero);main.querySelectorAll("section.dark").forEach(x=>x.remove());
const li=section.querySelectorAll(".list li");if(page==="field"){if(li[0])li[0].id="fieldwork";if(li[3])li[3].id="officework"}if(page==="laboratory"){[[0,"concrete"],[1,"density"],[4,"methods"],[6,"compaction"]].forEach(([i,id])=>{if(li[i])li[i].id=id})}
}
const v=document.querySelector(".hero video"),b=document.querySelector(".stop");
if(v&&b){let reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;if(reduced){v.autoplay=false;v.pause()}const sync=()=>{b.textContent=v.paused?"▶":"Ⅱ";b.setAttribute("aria-label",v.paused?t("Воспроизвести видео","Play video"):t("Приостановить видео","Pause video"))};v.addEventListener("play",sync);v.addEventListener("pause",sync);b.onclick=()=>v.paused?v.play().catch(sync):v.pause();const error=()=>{b.hidden=true;v.hidden=true};v.addEventListener("error",error);v.querySelector("source")?.addEventListener("error",error);sync()}
document.querySelector("#request")?.addEventListener("submit",e=>{e.preventDefault();const d=new FormData(e.target);location.href="mailto:infonorsy@mail.ru?subject="+encodeURIComponent(t("Запрос коммерческого предложения — НОРСУ","NORSU project inquiry"))+"&body="+encodeURIComponent([...d.values()].join("\n"))});
document.querySelector("#print")?.addEventListener("click",()=>window.print());
if(ru){document.title=document.title.replaceAll("NORSU","НОРСУ");document.querySelectorAll("footer strong").forEach(x=>x.textContent="ООО «НОРСУ»");document.querySelectorAll("footer span").forEach(x=>{if(x.textContent.includes("Barnaul"))x.textContent="Барнаул · Россия"})}
if(location.hash){requestAnimationFrame(()=>document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView())}
})();