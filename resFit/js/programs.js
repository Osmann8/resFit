// Row-major exercise IDs in each square photo sheet. Null skips an unused pose.
const photoSheets=[
[27,4,8,34,16,28,3,6,32],
[null,null,11,18,22,55,9,29,31],
[null,30,47,13,null,19,null,38,12],
[40,7,null,5,20,2,23,14,26],
[0,46,null,null],
[21,37,17,44],
[56,57,null,58,59,65,60,61,153],
[1,62,63,64,97,107,105,103,106],
[66,67,68,69,70,71,81,null,109],
[72,73,74,75,76,77,78,80,null],
[10,82,83,84,85,86,87,79,156],
[88,89,90,91,92,93,94,95,96],
[98,99,100,101,102,104,108,24,25],
[111,112,113,114,115,116,117,118,119],
[120,121,122,123,124,125,126,127,null],
[129,130,35,36,43,137,138,45,33],
[131,132,133,39,134,135,136,41,42],
[15,49,139,140,141,142,143,144,53],
[50,51,145,146,147,148,null,149,151],
[48,110,157,158],
[52,54,150,152],
[159,155,128,154]
]
const frames={}
photoSheets.forEach((ids,n)=>ids.forEach((id,i)=>{
 if(id===null)return
 const k=Math.sqrt(ids.length)
 frames[id]='<span class="still" aria-hidden="true" style="background-image:url(assets/images/sheet'+n+'.webp);background-size:'+k*100+'%;background-position:'+i%k*100/(k-1)+'% '+Math.floor(i/k)*100/(k-1)+'%"></span>'
}))
const goals=[
 [4,'Kol/Arms','18 22','19 22','18 22','21 19'],
 [0,'Göğüs/Chest','3 55','4 55','3 55','0 5'],
 [1,'Sırt/Back','8 6','6 9','8 6','6 12'],
 [2,'Omuz/Shoulders','11 9','11 9','13 11','11 12'],
 [7,'Bacak/Legs','27 32','28 34','29 32','31 28'],
 [9,'Kalça/Glutes','34 27','34 27','34 30','31 29']
]
const savedPlans=new Set(JSON.parse(localStorage.formaPlans||'[]'))
const planLevel=j=>j<9?Math.floor(j/3):Math.floor((j-9)/goals.length)
const goalOf=j=>j<9?null:goals[(j-9)%goals.length]
const planName=j=>j<9?names[j%3]:L(goalOf(j)[1])+L(' odaklı/ focus')
for(let i=0;i<3;i++)for(const [g,name,a,b,c,d] of goals){
 const legs=g===7||g===9
 const fill=[legs?'':i?'29':'27',g===0?'':'3',g===1?'':'8',legs?'':i?'31':'32'].filter(Boolean)
 const second=fill.map(x=>({29:30,27:28,3:i?0:4,8:i===2?7:6,31:32,32:34})[x])
 const middle=[i?'30':'28',g===0?'':i?'13':'4',g===1?'':'6','37','17',g===2?'':'11'].filter(Boolean)
 templates.push(['024',[(i?c:a),...fill, ...(legs?['16']:[])].join(' '),middle.join(' '),[(i?d:b),...second,...(legs?['14']:[])].join(' ')])
 const sets=[4,6,8][i]
 intros.push(g===4?'Pazartesi ve cuma önce kolları çalıştır. Pazı ve arka kol için haftada ayrı ayrı '+sets+' doğrudan set. Çarşamba diğer bölgelere odaklan./Start Monday and Friday with arms. Each week includes '+sets+' direct sets each for biceps and triceps. Train other areas on Wednesday.':
 name.split('/')[0]+' için pazartesi ve cuma ilk iki hareketi ayır. Haftada '+sets*2+' öncelikli set, üç gün tüm vücut çalışması./Prioritize '+name.split('/')[1].toLowerCase()+' with the first two exercises on Monday and Friday. '+sets*2+' priority sets across three full-body days.')
}
function saveControl(j){
 const yes=savedPlans.has(j)
 return '<button class="clear keep" aria-pressed="'+yes+'" onclick="togglePlan('+j+')">'+icon('book')+L(yes?'Kaydedildi · Kaldır/Saved · Remove':'Programı kaydet/Save program')+'</button>'
}
function togglePlan(j){
 if(savedPlans.has(j))savedPlans.delete(j);else savedPlans.add(j)
 localStorage.formaPlans=JSON.stringify([...savedPlans])
 if(inPlans)programView();else render()
}
function cards(js){
 return '<div class="plans">'+js.map(j=>'<div class="program"><button onclick="showPlans('+planLevel(j)+','+j+')"><div class="cover">'+photo(goalOf(j)?.[0]??[15,1,7][j%3])+'<span>'+freq(j)+'</span></div><div class="copy"><small class="accent">'+L(levels[planLevel(j)])+'</small><h2>'+planName(j)+'</h2><p>'+L(intros[j])+'</p><b class="accent">'+L('Programı incele/View program')+' ↗</b></div></button>'+saveControl(j)+'</div>').join('')+'</div>'
}
function planList(){
 const block=Array.from({length:3},(_,i)=>pl*3+i)
 return '<div class="tools"><div class="tabs">'+levels.map((l,i)=>'<button class="'+(i===pl?'on':'')+'" onclick="showPlans('+i+')">'+L(l)+'</button>').join('')+'</div></div><div class="focusRow"><b>'+L('Önceliğin hangi bölge?/Which area comes first?')+'</b>'+goals.map(([g,n],i)=>'<button class="clear" onclick="showPlans(pl,'+(9+pl*goals.length+i)+')">'+L(n)+'</button>').join('')+'</div>'+cards(block)+'<h2>'+L('Bölge odaklı programlar/Focus programs')+'</h2>'+cards(goals.map((_,i)=>9+pl*goals.length+i))+basis()
}
function savedSection(term){
 const js=[...savedPlans].filter(j=>templates[j]&&normalize(planName(j)+' '+L(levels[planLevel(j)])).includes(term))
 return '<h2>'+L('Programlar/Programs')+' · '+js.length+'</h2>'+(js.length?cards(js):'<button class="clear" onclick="showPlans(pl)">'+L('Programlara göz at/Browse programs')+'</button>')+'<h2>'+L('Hareketler/Exercises')+'</h2>'
}
function chestSelector(){
 const areas=topics().slice(1)
 const slices=['M12 24Q28 10 52 14L51 29Q35 23 12 33Z','M12 33Q35 23 51 29L51 42Q27 39 14 46Z','M14 46Q27 39 51 42L51 55Q29 63 14 46Z']
 return '<div class="pecGrid">'+areas.map((t,i)=>{
 const paths=slices.map((d,k)=>'<path fill="'+(i===k||i===3?'#C96734':'#151210')+'" opacity="'+(i===k||i===3?'.68':'.34')+'" d="'+d+'"/>').join('')
 return '<button aria-pressed="'+(sub===t)+'" onclick="choose(1,'+(sub===t?0:i+1)+')"><span class="pecImage"><svg viewBox="0 0 105 69" aria-hidden="true">'+paths+'<g transform="translate(105 0) scale(-1 1)">'+paths+'</g></svg></span><strong>'+L(t)+'</strong><small>'+count(raw.filter(x=>x.g===0&&x.t===t).length)+'</small></button>'
 }).join('')+'</div><p class="explain">'+L('Fotoğrafta bir bölgeye dokun. Renkler yaklaşık vurguyu gösterir. Orta ve alt göğüs aynı kasın örtüşen bölgeleridir./Tap a photo to filter. Highlights show approximate emphasis. Mid and lower chest are overlapping regions of the same muscle.')+'</p>'
}
