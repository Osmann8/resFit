const muscles={u:'Üst göğüs/Upper chest',p:'Sternokostal göğüs/Sternocostal chest',f:'Ön omuz/Front delts',s:'Yan omuz/Side delts',r:'Arka omuz/Rear delts',b:'Pazı/Biceps',t:'Arka kol/Triceps',w:'Ön kol/Forearms',a:'Karın/Abs',o:'Yan karın/Obliques',y:'Ön dişli kas/Serratus',l:'Kanatlar/Lats',m:'Orta sırt/Mid back',n:'Üst trapez/Upper traps',j:'Alt trapez/Lower traps',e:'Bel/Lower back',q:'Ön uyluk/Quads',h:'Arka uyluk/Hamstrings',g:'Büyük kalça/Gluteus maximus',z:'Yan kalça/Side glutes',i:'İç uyluk/Adductors',c:'Baldır/Calves',d:'Ön kaval/Shins',k:'Omuz rotatorları/Rotator cuff'}
const area=['u-pft','u-pf','up-fta','up-ft','up-fta','up-f','l-bm','l-bmw','m-lrb','mr-j','f-s','s-n','r-m','fs-t','a-o','a-o','a-of','a-o','b-w','bw','b-w','t','t','t-upf','w','w','w-no','q-g','q','q-gia','q-gz','h-ge','h-c','h-g','g-h','z','z-g','c','c','d','n-w','m-r','j-r','i','i','i-gq','o-az','o-a','o-w','e-ga','gh-e','e-gh','qfs-gt','a-qf','qg-af','up-f']
const variants={152:'p-uft',153:'up-lt',156:'ml-br',157:'sn-b',158:'f-stu',159:'qg-hew',61:'u-pf',60:'up-f',62:'up-f',63:'up-tf',64:'up-fta',68:'l-t',72:'m-lrbe',79:'rm-k',93:'k-r',94:'k-r',95:'y-j',96:'sf-n',97:'fs-t',108:'w-b',109:'w-l',118:'q-g',123:'h-c',124:'h-g',138:'i-o',144:'ao',145:'gh-e',146:'e',147:'gh-qew',148:'gqi-he',149:'gh-aew',150:'qg-c',151:'qg-ca'}
const base={
head:'M100 5C83 5 80 19 83 31L87 41L95 48H100',
neck:'M100 49L90 43L89 52L76 60L100 70',
arm:'M52 82Q38 90 35 128L29 140Q21 151 15 183L10 192L9 209L18 216L22 211L20 198L25 202L27 199L23 186Q40 164 43 149L59 111Z',
body:'M100 61L80 57L53 65Q49 87 56 110L68 156L64 185L70 209L100 223Z',
leg:'M99 204L66 181Q56 212 69 266L72 277Q65 301 76 344L75 369L65 385L67 391L89 390L90 371L88 348Q100 310 91 277L99 230Z'
}
const front={
s:'M52 65Q32 71 35 101L44 93L53 78Z',
f:'M63 63Q45 64 42 97L52 94L63 73Z',
u:'M98 71Q78 62 63 65L52 91Q71 76 98 87Z',
p:'M98 87Q77 76 52 91L60 105Q73 116 94 109L98 103Z',
b:'M52 95Q36 97 35 135Q48 136 54 108Z',
w:'M35 136Q24 140 18 182L24 180Q43 157 42 137Z',
y:'M57 104L82 114L75 132L61 121Z',
o:'M62 121L80 136L83 182L65 166L69 153Z',
a:'M98 110L84 113Q77 121 81 134L98 132ZM98 134L81 136L82 151L98 150ZM98 152L82 153L84 168L98 169ZM98 171L84 170L86 184L98 198Z',
i:'M77 197L98 214Q99 239 90 255Z',
q:'M66 184Q57 213 69 262L78 268L74 224L85 266Q94 265 90 246L78 204ZM68 192L76 224L82 239L76 206Z',
d:'M73 282L80 283L81 353Q65 310 73 282Z',
c:'M88 282Q99 304 88 335L85 318Z'
}
const rear={
n:'M98 50L89 48L76 56L55 65L98 83Z',
m:'M98 84L58 69L59 96L98 110Z',
j:'M98 110L72 101L98 145Z',
k:'M60 79L78 87L69 102L55 96Z',
s:'M49 67Q32 75 35 99L43 93Z',
r:'M62 64Q44 65 41 95L58 90L68 73Z',
l:'M54 96L72 103L90 135L76 160L65 142Z',
t:'M55 92Q37 90 35 130L42 136L53 115Z',
w:'M34 136Q23 141 17 183L23 182Q40 162 42 139Z',
e:'M98 145L91 136L77 160L96 181Z',
z:'M70 157L92 180Q75 171 63 190Z',
g:'M98 184Q78 165 63 191L62 210Q75 223 98 210Z',
h:'M63 213Q61 243 72 272L78 248L86 272Q98 246 97 214Q81 223 63 213Z',
c:'M73 279Q62 303 78 337L82 326Q96 330 94 300L89 280L83 292L79 279Z'
}
function figure(back,colors,crop='full'){
const parts={...base,...back?rear:front}
const paths=Object.entries(parts).map(([k,d])=>'<path fill="'+(colors[k]|| (k in base?'#262c32':'#424952'))+'" d="'+d+'"/>').join('')
const box=crop==='chest'?'26 47 148 82':crop==='upper'?'9 0 182 214':'0 0 200 396'
return '<svg class="human" viewBox="'+box+'" aria-hidden="true"><g stroke="#14171b" stroke-width="1.4" stroke-linejoin="round">'+paths+'<g transform="translate(200 0) scale(-1 1)">'+paths+'</g></g></svg>'
}
const hot='#ff684e',warm='#ffbf54',cool='#72b5ec'
function key(c,s,v=''){return '<div class="key"><i style="background:'+c+'"></i><span>'+s+'</span><b>'+v+'</b></div>'}
function roleMap(x){
let [a,b='']=(variants[x.id]||area[x.parent??x.id]).split('-'),colors={}
for(const k of a)colors[k]=hot
for(const k of b)colors[k]=warm
const names=s=>[...s].map(k=>L(muscles[k])).join(', ')
return '<details class="atlas" open><summary>'+L('Kas haritası/Muscle map')+'</summary><div class="mapgrid"><div class="silhouettes">'+figure(false,colors)+figure(true,colors)+'</div><div>'+key(hot,L('Ana hedef/Main focus'))+'<p>'+names(a)+'</p>'+(b?key(warm,L('Yardımcı/Supporting'))+'<p>'+names(b)+'</p>':'')+'<p class="dim">'+L('Şematik kas rolleri. Renkler ölçülmüş aktivasyon veya büyüme yüzdesi göstermez. Gri alanlar değerlendirme dışı./Illustrative muscle roles. Colors do not quantify activation or growth. Gray areas are outside the assessment.')+'</p></div></div></details>'
}
let mode=0
function mapSwitch(i){mode=i;$('#pecmap').innerHTML=pecContent()}
function pecContent(){
const top='<div class="modes">'+['12 haftalık büyüme/12-week growth','Anlık kas etkinliği/Muscle activity'].map((x,i)=>'<button aria-pressed="'+(mode===i)+'" onclick="mapSwitch('+i+')">'+L(x)+'</button>').join('')+'</div>'
if(mode===1){
let colors={p:hot,u:hot,f:hot,t:cool}
return top+'<div class="mapgrid"><div class="silhouettes">'+figure(false,colors,'upper')+figure(true,colors,'upper')+'</div><div><b>'+L('Pec deck · Ortalama EMG/Pec deck · Mean EMG')+'</b>'+key(hot,L('Büyük göğüs/Pectoralis major'),5.501.toFixed(3).replace('.',lang?'.':','))+key(hot,L('Ön omuz/Front delts'),lang?'3.626':'3,626')+key(cool,L('Arka kol/Triceps'),lang?'0.552':'0,552')+'</div></div><p>'+L('Göğüs ve ön omuz ölçümleri arasında anlamlı fark yoktu. İkisi de arka koldan daha aktifti. Çalışma göğsü tek bölge olarak ele aldı. Renkler istatistiksel grupları gösterir./Chest and front delts did not differ significantly. Both showed greater activity than triceps. The study treated chest as one region. Colors denote statistical groups.')+'</p><p class="dim">'+L('Değerler çalışmanın kendi ölçeğinde ortalama elektriksel sinyal (RMS). Yük payı, kuvvet veya büyüme yüzdesi değildir. Gri bölgeler ölçülmedi./Values are mean electrical signals (RMS) on the study scale. They are not shares of load, force or growth. Gray regions were not measured.')+'</p>'+sources(['pec'])
}
return top+'<div class="growth">'+figure(false,{u:warm,p:hot},'chest')+'<div><b>'+L('Kas kalınlığı değişimi/Change in muscle thickness')+'</b><table><thead><tr><th>'+L('Bölge/Region')+'</th><th>1 set</th><th>3 '+L('set/sets')+'</th></tr></thead><tbody><tr><td>'+key(warm,L('Üst/Upper'))+'</td><td>+17%</td><td>+18%</td></tr><tr><td>'+key(hot,L('Sternokostal/Sternocostal'))+'</td><td>+21%</td><td>+21%</td></tr></tbody></table></div></div><p><strong>'+L('Bir bölümün üstünlüğü gösterilmedi./No preferential growth was established.')+'</strong> '+L('Üst bölüm köprücük kemiğine, sternokostal bölüm göğüs kemiği ve kaburgalara bağlanır. Alttaki lifler ayrıca ölçülmedi./The upper portion attaches to the collarbone and the sternocostal portion to the sternum and ribs. Lower fibers were not separately measured.')+'</p><p class="dim">'+L('15 antrenmansız genç erkek, 12 hafta, ultrason. Renkler iki bölgedeki ortalama kalınlık değişimini ayırır. Yüzdeler hareket sırasındaki yük dağılımını veya kişisel sonuç beklentisini göstermez. Bench press grubu yoktu./15 untrained young men, 12 weeks, ultrasound. Colors distinguish mean changes at two regions. Percentages do not describe load distribution or predict your results. No bench press group was included.')+'</p>'+sources(['pecgrow'])
}
function pecIntro(){
return '<p class="lead">'+L('Büyük göğüs kasının iki ana bölümünü de çalıştırır. Göğsünü çalıştırırken arka kolun daha az devreye girmesini istiyorsan tercih edebilirsin. Bench press sırasında arka kol etkinliği daha yüksekti./Trains both main portions of the pectoralis major. Choose it to work the chest with less triceps involvement. Bench pressing showed greater triceps activity.')+'</p><section class="atlas" id="pecmap">'+pecContent()+'</section>'
}
function pecForm(){
return '<div class="formwhy"><h3>'+L('Omuzu çevirmek gerekli mi?/Should you rotate the shoulder?')+'</h3><p>'+L('10 deneyimli erkekte üç farklı sabit kol açısında içe ve dışa rotasyon karşılaştırıldı. Aynı açıda göğüs ve ön omuz etkinliği açısından anlamlı rotasyon farkı bulunmadı. Bu kısa, sabit tutuş testi en iyi hareket mesafesini veya büyümeyi belirlemez. Rahat bir tutuş seç./Researchers tested 10 trained men at three fixed arm angles. At each angle, internal and external rotation did not differ significantly in chest or front delt activity. These brief static tests cannot establish ideal dynamic range or growth. Use a comfortable grip.')+'</p>'+sources(['rot'])+'<b>'+L('Makine ayarı için uygulama kılavuzları/Machine setup guides')+'</b>'+sources(['handles','pads']).replace(L('Araştırmalar/Research'),'')+'</div>'
}
