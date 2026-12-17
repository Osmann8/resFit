const $=s=>document.querySelector(s), paths={
book:'M5 21V4Q5 2 7 2H17Q19 2 19 4V21L12 16Z',
grid:'M3 3H10V10H3ZM14 3H21V10H14ZM3 14H10V21H3ZM14 14H21V21H14Z',
list:'M3 5H5M9 5H21M3 12H5M9 12H21M3 19H5M9 19H21',
find:'M17 10A7 7 0 1 1 3 10A7 7 0 1 1 17 10M15 15L21 21',
plus:'M12 5V19M5 12H19',x:'M5 5L19 19M5 19L19 5',
lib:'M3 4V20M8 4V20M13 4V20M17 5L21 19'}
const icon=k=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+paths[k]+'"/></svg>'
let lang=Number(localStorage.formaLang)||0, saved=new Set(JSON.parse(localStorage.formaSaved||'[]')), fav=false,group=-1,section=0,sub='',eq='',level='',list=false
const q=$('#q'),dlg=$('#detail'),L=s=>s.split('/')[lang], count=n=>n+' '+(lang?n===1?'exercise':'exercises':'hareket'), levels=['Başlangıç/Beginner','Orta/Intermediate','İleri/Advanced'],sections=['Tümü/All','Üst Vücut/Upper body','Alt Vücut/Lower body','Merkez/Core','Tüm Vücut/Full body'],zones=[1,1,1,3,1,1,1,2,2,2,2,1,2,3,3,4]
const normalize=s=>s.toLowerCase().replaceAll('ı','i').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replaceAll('-',' ')
function clearAll(){q.value='';section=0;sub=eq=level=''}
function go(g=-1,f=false){leaveStudies();history.replaceState({}, "",g===0?"#chest":f?"#saved":location.pathname);inPlans=false;group=g;fav=f;clearAll();draw();scrollTo(0,0)}
function language(i){lang=i;localStorage.formaLang=i;draw()}
function draw(){
document.body.classList.toggle('reading',Boolean(research&&articleId))
document.documentElement.lang=lang?'en':'tr'
let title=fav?'Kaydedilenler/Saved':groups[group]||'Egzersiz Kütüphanesi/Exercise Library'
document.title='Forma · '+L(title)
$('#nav').innerHTML='<button class="logo" onclick="go()"><svg viewBox="0 0 40 32" fill="currentColor"><path d="M0 30L12 2H21L9 30ZM14 30L26 2H40L37 9H32L30 14H36L33 21H27L23 30Z"/></svg>FORMA</button>'+['Kütüphane/Library','Kaydedilenler/Saved'].map((x,i)=>'<button class="nav '+(+fav===i?'active':'')+'" onclick="go(-1,'+!!i+')">'+icon(i?'book':'lib')+L(x)+'</button>').join('')+'<div class="switch lang">'+['TR','EN'].map((x,i)=>'<button class="'+(lang===i?'on':'')+'" onclick="language('+i+')">'+x+'</button>').join('')+'</div>'
programNav();trialNav();if(research)return trialHome();if(inPlans)return programView()
$('#back').innerHTML=group<0?'':'<button class="back" onclick="go()">‹ '+L('Tüm kas grupları/All muscle groups')+'</button>'
$('h1').innerHTML=L(title)+'<b>.</b>'
$('#desc').textContent=fav?L('Bu tarayıcıda kaydettiğin programlar ve hareketler./Programs and exercises saved in this browser.'):group>=0?L('Bir odak bölgesi seç veya hareketin adımlarını incele./Choose a focus area or open an exercise for instructions.'):(lang?'Explore '+raw.length+' exercises across 16 categories.':'16 kategoride '+raw.length+' hareketi keşfet.')
$('#lens').innerHTML=icon('find');q.placeholder=L('Hareket veya kas grubu ara.../Search exercises or muscles...');q.setAttribute('aria-label',q.placeholder);render()
}
function photo(i){return '<span class="photo" style="--x:'+i%4*100/3+'%;--y:'+Math.floor(i/4)*100/3+'%"></span>'}
function tabs(items,active,key){return '<div class="tabs">'+items.map((x,i)=>'<button class="'+(i===active?'on':'')+'" onclick="choose('+key+','+i+')">'+L(x)+'</button>').join('')+'</div>'}
function topics(){return ['Tümü/All',...new Set(raw.filter(x=>x.g===group).map(x=>x.t))]}
function choose(k,i){if(k)sub=topics()[i];else section=i;render();$('.tabs .on').scrollIntoView({block:'nearest',inline:'nearest'})}
function select(name,v,title,arr){return '<select aria-label="'+L(title)+'" onchange="'+name+'=this.value;render()"><option value="">'+L(title)+'</option>'+arr.map((x,i)=>'<option value="'+i+'" '+(v===String(i)?'selected':'')+'>'+L(x)+'</option>').join('')+'</select>'}
function bookmark(x){let on=saved.has(x.id);return '<button class="round '+(on?'saved':'')+'" aria-label="'+L(on?'Kayıttan çıkar/Remove bookmark':'Kaydet/Save')+'" onclick="save('+x.id+')">'+icon('book')+'</button>'}
function save(id){saved.has(id)?saved.delete(id):saved.add(id);localStorage.formaSaved=JSON.stringify([...saved]);render();if(dlg.open)openEx(id)}
function render(){
if(research)return showTrials()
if(inPlans)return
let term=normalize(q.value.trim()),home=group<0&&!fav,grid=home&&!list&&!term
let ids=groups.map((_,i)=>i).filter(i=>!section||zones[i]===section)
let res=raw.filter(x=>ids.includes(x.g)&&(!fav||saved.has(x.id))&&(group<0||x.g===group)&&(!sub||sub===topics()[0]||sub===x.t)&&term.split(/\s+/).every(w=>normalize([x.n,x.t,aliases[x.id]||'',groups[x.g],equipment[x.e],sections[zones[x.g]],x.g===4?'biceps ön kol':'',x.g===5?'triseps':''].join(' ')).includes(w))&&(grid||((eq===''||x.e==eq)&&(level===''||x.d==level))))
let html=(group===0?chestSelector():fav?savedSection(term):'')+'<div class="tools">'+(home?tabs(sections,section,0):fav?'':tabs(topics(),Math.max(0,topics().indexOf(sub)),1))
if(home&&!term)html+='<div class="switch view">'+['grid','list'].map((k,i)=>'<button aria-label="'+L(i?'Hareket listesi/Exercise list':'Kas grupları/Muscle groups')+'" class="'+(+list===i?'on':'')+'" onclick="list='+!!i+';eq=level=\'\';render()">'+icon(k)+'</button>').join('')+'</div>'
html+='</div>'
if(grid)html+='<div class="grid">'+ids.map(i=>'<button class="tile" onclick="go('+i+')">'+photo(i)+'<span><strong>'+L(groups[i])+'</strong><small>'+count(raw.filter(x=>x.g===i).length)+'</small></span><span class="round">'+icon('plus')+'</span></button>').join('')+'</div>'
else{
html+='<div class="filters">'+select('eq',eq,'Tüm ekipmanlar/All equipment',equipment)+select('level',level,'Tüm seviyeler/All levels',levels)+'<span class="count">'+count(res.length)+'</span></div>'
res.sort((a,b)=>a.g-b.g||b.score-a.score)
html+='<div class="ranking"><b>'+L('Bölge içi uygulama puanı/Practical rating within region')+'</b> · '+L('Kas büyümesi sıralaması değildir/Does not rank muscle growth')+'</div>'+method()
html+='<div class="list">'+res.map(x=>'<div class="entry"><button class="flex" onclick="openEx('+x.id+')"><span class="thumb">'+frames[x.id]+'</span><span><small style="color:var(--accent)">'+('#'+rankOf(x)+' · ')+L(x.t)+'</small><strong>'+L(x.n)+'</strong><small>'+L(equipment[x.e])+' · '+L(levels[x.d])+'</small>'+'<span class="motion-tag">▶ '+L('Form animasyonu/Form animation')+'</span>'+'</span><b class="score">'+x.score+'<small>/10</small></b></button>'+bookmark(x)+'</div>').join('')+'</div>'
if(!res.length)html+='<div class="empty"><h2>'+L(fav&&!saved.size?'Henüz kaydettiğin hareket yok./No saved exercises yet.':'Eşleşen hareket bulunamadı./No matching exercises.')+'</h2><button class="clear" onclick="'+(fav&&!saved.size?'go()':'clearAll();render()')+'">'+L(fav&&!saved.size?'Kütüphaneyi aç/Browse library':'Filtreleri temizle/Clear filters')+'</button></div>'
}
$('#body').innerHTML=html+'<footer><span>'+L('Kaynaklar/References')+'</span><a href="https://www.acefitness.org/resources/everyone/exercise-library/" target="_blank">ACE</a><a href="https://www.mayoclinic.org/healthy-lifestyle/fitness/in-depth/weight-training/art-20045842" target="_blank">Mayo Clinic</a><a href="https://pubmed.ncbi.nlm.nih.gov/25799093/" target="_blank">'+L('Sehpa açısı/Bench angle')+'</a></footer>'
}
function openEx(id){
const x=raw[id]
if(!dlg.open)mode=0
dlg.innerHTML='<div class="line"><span class="accent">'+L(groups[x.g])+' · '+L(x.t)+'</span>'+bookmark(x)+'<button class="round" onclick="dlg.close()" aria-label="'+L('Kapat/Close')+'">'+icon('x')+'</button></div><h2>'+L(x.n)+'</h2><p>'+L(equipment[x.e])+' · '+L(levels[x.d])+'</p>'+chestDemo.panel(id)+(id===55?pecIntro():roleMap(x))+[x.a,x.b,x.c].map((s,i)=>'<article><b>'+['01','02','!'][i]+'</b><div><strong>'+L(['Başlangıç pozisyonu/Starting position','Nasıl yapılır?/How to move','Neden bu form?/Why this form?'][i])+'</strong><p>'+L(s)+'</p></div></article>').join('')+(id===55?pecForm():formSources[id]?sources(formSources[id]):'')+'<p class="note">'+L('Odak bölgesi, hareketin ağırlık verdiği alanı gösterir. Başka kaslar da çalışır. Ağrı hissedersen dur./The focus area shows the emphasis of this exercise. Other muscles also work. Stop if you feel pain.')+'</p>'
dlg.querySelector('.note').insertAdjacentHTML('beforebegin',breakdown(x))
if(!dlg.open){dlg.showModal();dlg.scrollTop=0}
chestDemo.mount(id,dlg)
}
dlg.onclose=()=>chestDemo.stop()
dlg.onclick=e=>{if(e.target===dlg&& !dlg.matches(':hover'))dlg.close()}
q.oninput=()=>{eq=level='';render()};draw()

if(location.hash==='#saved')go(-1,true)
if(location.hash==='#programs')showPlans(0)
if(location.hash==='#arms')showPlans(1,15)
if(/^#plan\/\d+$/.test(location.hash)){let j=Number(location.hash.split('/')[1]);if(templates[j])showPlans(planLevel(j),j)}
if(location.hash.startsWith('#research'))studyRoute()
if(location.hash==='#chest')go(0)
if(location.hash==='#pec-deck'){go(0);openEx(55)}
