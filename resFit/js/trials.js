const trialTitles={"10449017":"Performance and muscle fiber adaptations to creatine supplementation and heavy resistance training","20921542":"Insufficient sleep undermines dietary efforts to reduce adiposity","23486511":"Effects of whey proteins and carbohydrates on the efficacy of resistance training in elderly people: double blind, randomised controlled trial","24015719":"Whey protein supplementation during resistance training augments lean body mass","26068323":"Effects of acute caffeine ingestion on resistance training performance and perceptual responses during repeated sets to failure","26605807":"Longer Interset Rest Periods Enhance Muscle Strength and Hypertrophy in Resistance-Trained Men","26817506":"Higher compared with lower dietary protein during an energy deficit combined with intense exercise promotes greater lean mass gain and fat mass loss: a randomized trial","35568897":"A randomized trial on the efficacy of split-body versus full-body resistance training in non-resistance trained women","36465581":"Effects of creatine monohydrate timing on resistance training adaptations and body composition after 8 weeks in male and female collegiate athletes","38393985":"Similar muscle hypertrophy following eight weeks of resistance training to momentary muscular failure or with repetitions-in-reserve in resistance-trained individuals","40266636":"Pectoralis Clavicular and Sternocostal Thicknesses Increase Similarly in Response to One and Three Sets of Pec Deck Resistance Training in Untrained Young Men","40292479":"The Effect of Creatine Supplementation on Lean Body Mass with and Without Resistance Training","40692697":"Dumbbell versus cable lateral raises for lateral deltoid hypertrophy: an experimental study"}
const trialTopics=['Tümü/All','Kreatin ve supplementler/Creatine and supplements','Protein ve beslenme/Protein and nutrition','Antrenman/Training','Uyku ve toparlanma/Sleep and recovery','Steroidler ve hormonlar/Steroids and hormones','Hipertrofi/Hypertrophy','Antrenman teknikleri/Training techniques','Powerlifting/Powerlifting','Bulk ve cut/Bulk and cut','Kas gruplarına özel/Muscle-specific','Form ve biyomekanik/Form and biomechanics','Kardiyo ve yağ yakımı/Cardio and fat loss','Ekipman ve sakatlıklar/Gear and injuries','Diğer konular/Other topics']
let research=false,filterStudy=0
const trials=`
24015719|2|Volek · 2013|63|9 ay/9 months
Protein tozu fark yarattı mı?/Did whey protein make a difference?
Yağsız kütle artışı/Lean mass gain
Whey proteini/Whey protein~3.3~kg;Soya proteini/Soy protein~1.8~kg;Karbonhidrat/Carbohydrate~2.3~kg
Dokuz ay sonunda yağsız ağırlık whey grubunda 3,3 kg, soya grubunda 1,8 kg, karbonhidrat grubunda 2,3 kg arttı. Buna su da dahil./Average gains were greater with whey than with either alternative.
Daha önce ağırlık çalışmayan kadın ve erkekler rastgele üç gruba ayrıldı. Aynı kaloriyi veren takviyelerle 96 gözetimli antrenman yaptılar. Whey grubunda 19, diğer iki grupta 22’şer kişi vardı./Previously untrained adults completed 96 supervised workouts with equal-calorie supplements. Researchers randomly assigned 19 to whey and 22 each to soy and carbohydrate.
Günlük toplam protein, vücut ağırlığının kilosu başına whey ve soyada 1,4 g, karbonhidratta 1,1 g idi. Bu deney tozun normal besinlerden üstün olduğunu test etmedi./Total daily protein was 1.4 g per kg of body weight for whey and soy, versus 1.1 for carbohydrate. The study did not compare powder with whole foods.
10449017|1|Volek · 1999|19|12 hafta/12 weeks
Kreatinle daha çok ağırlık kaldırıldı mı?/Did creatine improve strength gains?
Bench press kuvvet artışı/Bench press strength gain
Kreatin/Creatine~24~%;Plasebo/Placebo~16~%
12 haftada kreatin alanların bench press’te kaldırdığı en yüksek ağırlık %24, aynı programı kreatinsiz yapanlarınki %16 arttı. Squat artışları da %32 ve %24 oldu./The creatine group gained more strength on both bench press and squat.
Ağırlık antrenmanı deneyimi olan erkekler rastgele kreatin (10 kişi) ve plasebo (9 kişi) gruplarına ayrıldı. Çift kör deneyde aynı ağır antrenman programını izlediler. Squat kuvveti sırasıyla %32 ve %24 arttı./Trained men were randomized to creatine (10) or placebo (9) in a double-blind lifting study. Both followed the same heavy training program. Squat strength rose by 32% and 24% respectively.
Örneklem küçük ve yalnızca antrenmanlı erkeklerden oluşuyor. Yüzdeler başlangıç kuvvetine göre grup ortalamaları./The sample was small and limited to trained men. Percentages reflect group averages relative to baseline strength.
23486511|2|Arnarson · 2013|161|12 hafta/12 weeks
İleri yaşta ek whey proteini/Extra whey in older adults
Yağsız kütle ve kuvvet/Lean mass and strength
Antrenman sonrası whey/Post-workout whey;Eş kalorili karbonhidrat/Equal-calorie carbohydrate
65–91 yaşındaki katılımcılar 12 hafta boyunca haftada üç gün ağırlık çalıştı. Antrenmandan sonra 20 g whey alanlar, aynı kaloriyi karbonhidrattan alanlara göre daha fazla kas veya kuvvet kazanmadı./Both groups improved. Gains did not differ significantly by supplement.
65–91 yaş aralığındaki yetişkinler haftada üç gün çalıştı. Çift kör deneyde 83 kişi antrenmanlardan sonra 20 g whey, 78 kişi aynı kaloriyi sağlayan karbonhidrat aldı./Adults aged 65–91 trained three days a week. In this double-blind trial, 83 received 20 g whey after workouts and 78 received carbohydrate with matching calories.
Başlangıçtaki katılımcılardan 20’si ayrıldı. Katılımcıların enerji ve protein alımı yeterliydi. Sonuç yetersiz beslenen kişilere doğrudan uygulanamaz./Twenty participants withdrew. Energy and protein intake were sufficient. These findings may not extend to undernourished adults.
40292479|1|Desai · 2025|63|13 hafta/13 weeks
Kreatin ve ilk haftadaki değişim/Creatine and the first week
Antrenman döneminde yağsız kütle artışı/Lean mass gain during training
Kreatin/Creatine~2~kg;Takviye yok/No supplement~2~kg
Kreatin alanlarda ilk hafta yağsız ağırlık yaklaşık yarım kilo daha fazla arttı. Bunun bir kısmı su olabilir. Sonraki 12 haftalık antrenmanda iki grup da yaklaşık 2 kg yağsız ağırlık kazandı./During the 12 training weeks after the first week, both groups gained about 2 kg.
34 kadın ve 29 erkek rastgele iki gruba ayrıldı. Kreatin grubu, antrenmana başlamadan önceki 7 günde kontrol grubuna göre ortalama 0,51 kg daha fazla yağsız kütle kazandı. Sonraki değişim gruplar arasında anlamlı farklılık göstermedi./Researchers randomized 34 women and 29 men. In the 7 days before training the creatine group gained 0.51 kg more lean mass than controls. Subsequent gains did not differ significantly.
Kontrol grubuna plasebo verilmedi. Ölçüm vücut suyundan etkilenebilir. Bu deneyin ana sonucu yağsız kütle, önceki kreatin kartındaki ölçüm ise kuvvet./Controls received no placebo. Hydration can affect these measurements. This comparison concerns lean mass, while the earlier creatine card reports strength.
36465581|1|Dinan · 2022|34|8 hafta/8 weeks
Kreatin önce mi, sonra mı?/Creatine before or after training?
Kuvvet ve yağsız kütle/Strength and lean mass
Önce/Before;Sonra/After;Plasebo/Placebo
Kreatini antrenmandan önceki bir saat içinde alanlarla sonraki bir saat içinde alanlar arasında sekiz haftanın sonunda kuvvet veya yağsız ağırlık açısından net bir fark çıkmadı./No clear advantage emerged for either timing strategy.
Antrenmanlı kadın ve erkek üniversite sporcuları rastgele üç gruba ayrıldı. Bir grup antrenmandan önceki bir saat içinde, diğeri sonraki bir saat içinde kreatin aldı. Üçüncü grup plasebo kullandı./Trained collegiate athletes of both sexes were randomized to creatine within an hour before training, within an hour after, or placebo.
Üç grup da whey ve maltodekstrin aldı. Küçük bir örneklemde 8 haftalık sonuçlar, zamanlamanın her durumda önemsiz olduğunu kanıtlamaz./All groups also took whey and maltodextrin. A small eight-week trial cannot rule out a timing effect in every context.
26068323|1|Da Silva · 2015|14|Tek seans etkisi/Acute effects
Kafein ve tekrar sayısı/Caffeine and repetitions
Üç bench press setinde toplam tekrar/Total reps across three bench press sets
Kafein/Caffeine~30~;Plasebo/Placebo~26.86~
Testten 1 saat önce kafein alan 14 erkek, kafeinsiz güne göre üç setin toplamında ortalama 3 bench press ve 8 bacak itişi tekrarı fazla yaptı./With caffeine one hour before testing, 14 men averaged about 3 extra bench press reps and 8 extra leg press reps across three sets compared with the caffeine-free day.
Orta düzeyde antrenmanlı 14 erkek ayrı seanslarda kafeini ve plaseboyu denedi. Hangi koşulu önce denedikleri dengelendi. Üç setin toplamında ortalama bacak itişi tekrarı 47,64 ve 40 oldu./Fourteen men with training experience tried caffeine and placebo in separate sessions with order balanced across participants. Mean total leg press repetitions were 47.64 and 40.
Aynı kişilerin kısa süreli performansı incelendi. Uzun dönemde daha çok kas kazanımı ölçülmedi./The same people tested both conditions. This measures acute performance, not long-term muscle gain.
26817506|2|Longland · 2016|40|4 hafta/4 weeks
Kalori açığında protein miktarı/Protein intake in a calorie deficit
Ortalama yağ kaybı/Average fat loss
Kilo başına günde 2,4 g protein/2.4 g protein per kg daily~4.8~kg;Kilo başına günde 1,2 g protein/1.2 g protein per kg daily~3.5~kg
Dört haftada daha çok protein yiyenler ortalama 4,8 kg, diğerleri 3,5 kg yağ kaybetti. Yani fark 1,3 kg yağdı. 70 kiloluk biri için iki grubun günlük protein miktarları 168 ve 84 grama denk geliyor./In four weeks the higher-protein group lost 4.8 kg of fat on average versus 3.5 kg in the other group, a difference of 1.3 kg. For someone weighing 70 kg, the two diets would provide 168 and 84 g of protein per day.
40 genç erkek iki gruba ayrıldı. Hepsi ihtiyaçlarından yaklaşık %40 daha az kalori aldı ve haftada altı gün yoğun egzersiz yaptı. Bir grup her gün vücut ağırlığının kilosu başına 2,4 g, diğer grup 1,2 g protein yedi./Forty young men ate about 40% fewer calories than they needed and trained hard six days a week. One group ate 2.4 g of protein per kilogram of body weight daily and the other ate 1.2 g.
Yaklaşık %40 enerji açığı ve yoğun egzersiz kontrollü deney koşullarıydı. Bu düzen bir diyet önerisi değildir./The roughly 40% energy deficit and intense exercise were controlled experimental conditions, not a suggested diet.
35568897|3|Pedersen · 2022|50|12 hafta/12 weeks
Full Body mi, Split mi?/Full body or split?
Kas kütlesi artışı/Muscle mass gain
Tüm vücut · 2 gün/Full body · 2 days~1.9~%;Üst ve alt · 4 gün/Upper and lower · 4 days~1.7~%
Yeni başlayan kadınlarda haftada iki gün tüm vücudu çalıştırmakla dört gün alt ve üst vücudu ayrı çalıştırmak benzer sonuç verdi. 12 haftada kas kütlesi ilk grupta %1,9, diğerinde %1,7 arttı./The trial found no significant between-group differences in strength or muscle gains.
Ağırlık antrenmanı geçmişi olmayan kadınlar başlangıç güçlerine göre eşleştirildi ve rastgele iki gruba ayrıldı. Egzersizler, haftalık set ve tekrar sayıları eşitlendi./Women without resistance training experience were matched on initial strength and randomized. Exercises, weekly sets and repetitions were the same.
Bu sonuç, antrenman hacmi farklı programları veya yıllar süren uygulamaları karşılaştırmıyor./This comparison does not cover different weekly volumes or training over several years.
26605807|3|Schoenfeld · 2016|21|8 hafta/8 weeks
Set aralarında ne kadar dinlenildi?/How long between sets?
Dinlenme aralığı/Rest interval
Kısa dinlenme/Short rest~1~min;Uzun dinlenme/Long rest~3~min
Setler arasında 1 yerine 3 dakika dinlenen erkekler sekiz haftada bench press ve squatta daha fazla güçlendi. Ön uyluk kasları da daha çok kalınlaştı./Three-minute rests led to larger gains in bench press and squat strength and front thigh thickness.
Deneyimli erkekler rastgele iki gruba ayrıldı. Her grup haftada üç kez aynı yedi hareketi üçer set uyguladı. Set aralarındaki süre farklıydı./Trained men were randomized to two groups. Both did three sets of the same seven exercises three days a week. Rest intervals differed.
Grafik dinlenme süresini gösteriyor. Üst vücut kas dayanıklılığı iki grupta da gelişti ve gruplar arasında anlamlı fark yoktu./Bars show rest duration. Upper-body endurance improved in both groups without a significant between-group difference.
38393985|3|Refalo · 2024|18|8 hafta/8 weeks
Tükenişe kadar çalışmak gerekli mi?/Is training to failure necessary?
Ön uyluk kalınlığındaki ortalama artış/Mean increase in quadriceps thickness
Tükenişe kadar/To failure~1.81~mm;1–2 tekrar yedekte/1–2 reps in reserve~1.82~mm
Son tekrara kadar giden bacakla bir veya iki tekrar yapabilecek durumdayken duran bacak sekiz haftada yaklaşık aynı ölçüde kalınlaştı. Sonuna kadar gidenler sonraki setlerde daha fazla hız ve tekrar kaybetti./Growth was similar. Training to failure caused greater losses of speed and repetitions.
12 erkek ve 6 kadın her bacakta farklı bir koşul uyguladı. Bir bacak tükenişe gitti. Diğeri bacak itişinde iki, diz açmada bir tekrar daha yapabilecek noktada durdu./Twelve men and six women trained one leg to failure. The other stopped two repetitions short on the leg press and one short on the leg extension.
İki bağımsız grup yerine aynı kişinin bacakları karşılaştırıldı. Ölçümler iki ön uyluk kasının ortalamasıdır./Each person acted as their own control. The outcome averages two quadriceps muscles.
40266636|3|Pinto · 2025|15|12 hafta/12 weeks
Pec deck için bir set mi, üç set mi?/One or three sets of pec deck?
Üst göğüs kalınlığındaki artış/Upper chest thickness gain
1 set/1 set~17~%;3 set/3 sets~18~%
12 haftada pec deck makinesinde tek set yapan tarafta üst göğüs %17, üç set yapan tarafta %18 kalınlaştı. Göğsün orta ve alt bölümündeki artış iki tarafta da %21’di./Growth was similar. The sternocostal region increased by 21% under both conditions.
Daha önce ağırlık çalışmayan genç erkeklerde aynı kişinin iki tarafı farklı set sayılarını uyguladı. Araştırmacılar kas kalınlığını ultrasonla ölçtü./Untrained young men used different set counts on opposite sides. Researchers measured muscle thickness with ultrasound.
Tek bir hareket ve küçük bir örneklem. İleri düzey sporcularda tüm kaslar için bir setin yeterli olduğu çıkarılamaz./One exercise in a small sample cannot establish an optimal set count for all muscles in advanced lifters.
40692697|10|Larsen · 2025|24|8 hafta/8 weeks
Yana kaldırışta kablo mu, dambıl mı?/Cable or dumbbell lateral raises?
Yan omuz kas kalınlığı/Side delt thickness
Kablo/Cable;Dambıl/Dumbbell
Sekiz hafta boyunca haftada iki gün yana kaldırış yapanlarda kablo ve dambıl benzer sonuç verdi. Yan omuz kası, ölçülen noktaya göre %3,3 ile %4,6 arasında kalınlaştı./Growth was similar, with increases across measurement sites ranging from 3.3% to 4.6%.
Antrenmanlı yetişkinlerin bir kolu rastgele kabloya, diğeri dambıla atandı. Hareket mesafesi eşitlendi. Haftada iki kez çalıştılar./Trained adults used a randomly assigned arm for cables and the other for dumbbells. Both trained twice weekly through a matched range.
Verilen aralık ölçüm noktalarını kapsar. En yüksek ve en düşük değerler iki ayrı grubun sonuçları olarak yorumlanmamalı./The range spans measurement sites. Its endpoints do not represent separate group results.
20921542|4|Nedeltcheva · 2010|10|2 × 14 gün/2 × 14 days
Diyet sırasında uyku süresi/Sleep during a diet
Ortalama yağ kaybı/Mean fat loss
8,5 saat yatak süresi/8.5 hours in bed~1.4~kg;5,5 saat yatak süresi/5.5 hours in bed~0.6~kg
Aynı kişiler iki haftalık diyette geceleri yatakta 8,5 saat geçirdiklerinde ortalama 1,4 kg yağ, 5,5 saat geçirdiklerinde 0,6 kg yağ kaybetti. Kısa uyku döneminde yağ dışındaki dokulardan daha çok kaybettiler./Shorter sleep opportunity led to less fat loss and more fat-free mass loss.
Fazla kilolu 10 yetişkin, kalori kısıtlı iki ayrı dönemi rastgele sırayla tamamladı. Yatakta geçirilen süre değişti. Yağsız kütle kaybı kısa sürede 2,4 kg, uzun sürede 1,5 kg oldu./Ten adults with overweight completed two calorie-restricted periods in randomized order. Fat-free mass loss was 2.4 kg with shorter time in bed and 1.5 kg with longer time in bed.
Yatakta kalma fırsatı gerçek uyku süresinden farklıdır. Küçük ve kısa bir laboratuvar deneyi./Time in bed differs from actual sleep. The sample and laboratory periods were small.
`.trim().split('\n').reduce((a,s,i)=>{if(i%7===0)a.push(s.split('|'));else a[a.length-1].push(s);return a},[])
function trialNav(){
 const bar=$('#nav'),button=document.createElement('button')
 button.className='nav'+(research?' active':'')
 button.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M8 3h8M10 3v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M8 14h8"/></svg>'+L('Araştırmalar/Research')
 button.onclick=browseStudies
 if(research)bar.querySelectorAll('.nav').forEach(el=>el.classList.remove('active'))
 bar.insertBefore(button,bar.querySelectorAll('.nav')[2])
}
function trialHome(){
 if(currentStory())return readPage(currentStory())
 document.title=L('Forma · Araştırmalar/Forma · Research')
 $('#back').innerHTML=''
 $('h1').innerHTML=L('Araştırmalar/Research')+'<b>.</b>'
 $('#desc').textContent=L('Bir araştırma seç, yöntemi ve bulguları adım adım incele./Select a study to explore its methods and findings.')
 $('#lens').innerHTML=icon('find')
 q.placeholder=L('Kreatin, uyku, steroid…/Creatine, sleep, steroids…')
 q.setAttribute('aria-label',q.placeholder)
 showTrials()
}
function trialGraph([pm,cat,author,n,duration,title,outcome,values,result,methods,limit]){
 const rows=values.split(';').map(v=>v.split('~')),max=Math.max(...rows.map(v=>Number(v[1])||0))
 const graph=rows.map(([name,val,unit],i)=>{
 const display=val?(unit==='%'&&!lang?'%':'')+(lang?val:val.replace('.',','))+(unit==='%'?(lang?'%':''):unit==='min'?L(' dk/ min'):unit?' '+unit:''):''
 return '<div class="condition"><div><span>'+L(name)+'</span><strong>'+display+'</strong></div>'+(max?'<div class="track"><i style="width:'+(100*Number(val)/max)+'%"></i></div>':'')+'</div>'
 }).join('')
 return '<div class="measures"><h3>'+L(outcome)+'</h3>'+graph+'</div>'
}
function studySearchText(row){
 const [id,cat]=row
 const terms=[...row,...reading[id],trialTitles[id],trialTopics[cat]]
 if(studyFocus[id])terms.push(...focusTopics[studyFocus[id]],'antrenman training')
 if(caffeineIds.includes(id))terms.push('kafein kahve zamanlama caffeine coffee timing')
 if(['24015719','23486511'].includes(id))terms.push('protein tozu whey powder')
 if(cat==='5')terms.push('anabolik androjenik steroidler anabolic androgenic steroids AAS doping',...(relatedPublications[id]||[]).flat())
 return normalize(terms.join(' '))
}
const searchIndex=new Map()
function showTrials(){
 const words=normalize(q.value.trim()).split(/\s+/)
 const results=trials.filter(row=>{
   if(filterStudy&&+row[1]!==filterStudy)return false
   if(focusFilter&&studyFocus[row[0]]!==focusFilter)return false
   if(!words[0])return true
   if(!searchIndex.has(row[0]))searchIndex.set(row[0],studySearchText(row))
   const content=searchIndex.get(row[0])
   return words.every(w=>content.includes(w))
 })
 const tabs=trialTopics.map((s,i)=>'<button class="'+(filterStudy===i?'on':'')+'" onclick="selectStudyTopic('+i+')">'+L(s)+'</button>').join('')
 const count=results.length+L(results.length===1?' araştırma/ study':' araştırma/ studies')
 const intro=focusSelector()+(filterStudy===5?steroidIntro():'')
 $('#body').innerHTML='<div class="tools study-tools"><div class="tabs">'+tabs+'</div><span class="count">'+count+'</span></div>'+intro+'<div class="studies">'+results.map(studyCard).join('')+'</div>'+(!results.length?'<div class="empty">'+L('Eşleşen araştırma yok./No matching studies.')+'<br><button class="clear" onclick="q.value=\'\';selectStudyTopic(0)">'+L('Filtreleri temizle/Clear filters')+'</button></div>':'')
}
