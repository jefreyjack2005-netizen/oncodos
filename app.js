const pages = [...document.querySelectorAll('.page')];
const navItems = [...document.querySelectorAll('.nav-item')];
const pageNames = {overview:'Overview',bsa:'Body surface area',carboplatin:'Carboplatin AUC',doxorubicin:'Doxorubicin',crcl:'Creatinine clearance',weight:'Weight calculations'};
function showPage(name){
  pages.forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));
  navItems.forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  document.getElementById('topTitle').textContent=pageNames[name]||'Overview';
  document.getElementById('sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.getElementById('menuBtn').addEventListener('click',()=>document.getElementById('sidebar').classList.toggle('open'));
function num(id){return Number(document.getElementById(id).value)}
function validPositive(values){return values.every(v=>Number.isFinite(v)&&v>0)}
function result(id,value,unit,description){const el=document.getElementById(id);el.querySelector('.result-value').innerHTML=`${value} <small>${unit}</small>`;el.querySelector('p').textContent=description}
function error(id,msg){document.getElementById(id).textContent=msg}
document.getElementById('bsaBtn').addEventListener('click',()=>{
 const h=num('bsaHeight'),w=num('bsaWeight'); error('bsaError','');
 if(!validPositive([h,w]))return error('bsaError','Enter valid positive height and weight values.');
 const bsa=Math.sqrt(h*w/3600); result('bsaResult',bsa.toFixed(2),'m²','Calculated using the Mosteller formula.');
});
document.getElementById('carbBtn').addEventListener('click',()=>{
 const g=num('carbGfr'),a=num('carbAuc'); error('carbError','');
 if(!validPositive([g,a]))return error('carbError','Enter a positive GFR and target AUC.');
 const dose=a*(g+25); result('carbResult',dose.toFixed(1),'mg','Calvert formula result. Verify GFR method, protocol limits and rounding before use.');
});
document.getElementById('doxoBtn').addEventListener('click',()=>{
 const b=num('doxoBsa'),d=num('doxoDose'); error('doxoError','');
 if(!validPositive([b,d]))return error('doxoError','Enter a positive BSA and prescribed protocol dose.');
 result('doxoResult',(b*d).toFixed(2),'mg','Arithmetic result only. Check cumulative exposure and regimen-specific requirements separately.');
});
document.getElementById('crBtn').addEventListener('click',()=>{
 const age=num('crAge'),w=num('crWeight'),scr=num('crScr'),factor=num('crSex'); error('crError','');
 if(!validPositive([age,w,scr])||age<18||age>120)return error('crError','Enter age (18–120 years), positive weight and serum creatinine.');
 const cr=((140-age)*w)/(72*scr)*factor;
 if(cr<=0)return error('crError','Values produce a non-positive result; check inputs.');
 result('crResult',cr.toFixed(1),'mL/min','Cockcroft–Gault estimate. Confirm appropriate weight selection and clinical applicability.');
});
document.getElementById('wtBtn').addEventListener('click',()=>{
 const h=num('wtHeight'),actual=num('wtActual'),base=num('wtSex'); error('wtError','');
 if(!validPositive([h,actual]))return error('wtError','Enter valid positive height and actual body weight.');
 const inches=h/2.54, over=Math.max(0,inches-60), ibw=base+2.3*over, adj=ibw+0.4*(actual-ibw);
 const el=document.getElementById('wtResult');
 el.querySelector('.weight-results').innerHTML=`<div><span>Ideal body weight</span><strong>${ibw.toFixed(1)} kg</strong></div><div><span>Adjusted body weight</span><strong>${adj.toFixed(1)} kg</strong></div>`;
 el.querySelector('p').textContent='Devine IBW and adjusted body weight using a 0.4 correction factor. Confirm which weight is appropriate for the specific drug.';
});
