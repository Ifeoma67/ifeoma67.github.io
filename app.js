"use strict";
const projects = JSON.parse(document.getElementById('project-data').textContent);
const grid = document.getElementById('project-grid');
const cards = [...grid.querySelectorAll('.project-card')];
const filters = [...document.querySelectorAll('[data-filter]')];
const search = document.getElementById('project-search');
const count = document.getElementById('result-count');
const empty = document.getElementById('empty');
let active = 'All';
function applyFilters(){
  const term = search.value.trim().toLowerCase();
  let shown=0;
  for(const card of cards){
    const p=projects.find(x=>x.id===card.dataset.id);
    const hay=[p.title,p.category,p.type,p.description,p.finding,p.approach,...p.tools].join(' ').toLowerCase();
    const match=(active==='All'||p.category===active)&&(!term||hay.includes(term));
    card.hidden=!match;
    if(match) shown++;
  }
  count.textContent='Showing '+shown+' of '+projects.length+' projects';
  empty.hidden=shown!==0;
}
function setFilter(value){
  active=value;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.filter===active)));
  applyFilters();
}
filters.forEach(b=>b.addEventListener('click',()=>setFilter(b.dataset.filter)));
search.addEventListener('input',applyFilters);
document.getElementById('reset').addEventListener('click',()=>{search.value='';setFilter('All');search.focus();});
document.querySelectorAll('[data-skill]').forEach(a=>a.addEventListener('click',()=>{search.value=a.dataset.skill;setFilter('All');}));
document.querySelectorAll('[data-category]').forEach(a=>a.addEventListener('click',()=>{search.value='';setFilter(a.dataset.category);}));
const dialog=document.getElementById('project-dialog');
let lastTrigger=null;
function openProject(p,button){
  lastTrigger=button;
  for(const key of ['title','description','metric','finding','approach','scope'])
    document.getElementById('dialog-'+key).textContent=p[key];
  document.getElementById('dialog-category').textContent=p.type;
  document.getElementById('dialog-metric-label').textContent=p.metricLabel;
  const img=document.getElementById('dialog-image');
  img.hidden=!p.image;
  if(p.image){img.src='assets/'+p.image;img.alt=p.title+' dashboard';}else{img.removeAttribute('src');img.alt='';}
  document.getElementById('dialog-link').href='https://github.com/Ifeoma67/'+p.repo;
  dialog.showModal();
  dialog.scrollTop=0;
  document.body.style.overflow='hidden';
}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openProject(projects.find(p=>p.id===b.dataset.open),b)));
dialog.querySelector('.dialog-close').addEventListener('click',()=>dialog.close());
document.getElementById('dialog-back').addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
dialog.addEventListener('close',()=>{document.body.style.overflow='';if(lastTrigger)lastTrigger.focus();});
const menu=document.querySelector('.menu-toggle');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>{const open=menu.getAttribute('aria-expanded')==='true';menu.setAttribute('aria-expanded',String(!open));nav.classList.toggle('open',!open)});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.setAttribute('aria-expanded','false');nav.classList.remove('open')}));
document.getElementById('year').textContent=new Date().getFullYear();
