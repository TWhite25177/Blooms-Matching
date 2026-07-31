
function shuffle(a){return a.sort(()=>Math.random()-.5)}
function init(){
let b=document.getElementById('board');b.innerHTML='';
let defs=shuffle([...blooms]);
blooms.forEach(([lvl])=>{
 let r=document.createElement('div');r.className='row';
 let l=document.createElement('div');l.className='level';l.textContent=lvl;
 let d=document.createElement('div');d.className='drop';d.dataset.level=lvl;
 d.ondragover=e=>e.preventDefault();
 d.ondrop=e=>{e.preventDefault();d.innerHTML='';d.appendChild(document.getElementById(e.dataTransfer.getData('text')));}
 r.append(l,d);b.append(r);
});
let bank=document.createElement('div');bank.className='row';
let t=document.createElement('div');t.className='level';t.textContent='Definitions';
let area=document.createElement('div');area.className='drop';
area.ondragover=e=>e.preventDefault();area.ondrop=e=>{e.preventDefault();area.appendChild(document.getElementById(e.dataTransfer.getData('text')));}
defs.forEach((x,i)=>{let c=document.createElement('div');c.id='c'+i;c.className='card';c.draggable=true;c.dataset.level=x[0];c.textContent=x[1];c.ondragstart=e=>e.dataTransfer.setData('text',c.id);area.append(c);});
bank.append(t,area);b.append(bank);document.getElementById('msg').textContent='';
}
function check(){
let ok=true;
document.querySelectorAll('.drop').forEach(d=>{
 if(d.dataset.level){
   let c=d.querySelector('.card');
   if(!c||c.dataset.level!==d.dataset.level) ok=false;
 }
});
document.getElementById('msg').textContent=ok?'Great job! All matches are correct.':'Some matches are incorrect. Keep trying!';
}
init();
