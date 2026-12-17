// A short study page shares the main index, charts, search and source links.
const studyFocus={}
const briefIds=new Set()
let focusFilter=''
const focusTopics={
 meal:['Tek öğünde protein/Protein per meal','Kasın yeni protein üretme hızı, bir öğünden sonraki saatlerde ölçülebilir. Bu ölçüm ne kadar proteinin sindirildiğini veya aylar sonra ne kadar kas kazanılacağını vermez./Researchers can measure how fast muscle makes protein after a meal. This does not measure total digestion or predict months of muscle growth.'],
 breakfast:['Kahvaltı ve öğün dağılımı/Breakfast and meal distribution','Günde 90 g proteini üç öğünde 30’ar gram yemekle sabah 10, öğlen 20 ve akşam 60 g yemek aynı toplamı verir. Fark, öğünlere ne kadar düştüğüdür./Three meals of 30 g and meals of 10, 20 and 60 g both provide 90 g of protein in a day. Only the distribution differs.'],
 timing:['Antrenman çevresinde protein/Protein timing','Protein zamanlamasını sınamak için aynı miktarı farklı saatlerde alan kişileri karşılaştırmak gerekir. İçeceğin içeriği de değişirse sonucun nedenini ayırmak güçleşir./Timing is easiest to isolate when the same amount is consumed at different times. A change in drink ingredients introduces another difference.'],
 night:['Uyku öncesi protein/Pre-sleep protein','Gece kasın yeni protein üretmesiyle ertesi gün daha hızlı koşmak ayrı sonuçlardır. Deneyde hangi sonucun ölçüldüğüne ve günün kalanında ne yendiğine bak./Overnight protein production and next-day performance are separate outcomes. Check what was measured and what participants ate during the day.'],
 collagen:['Kolajen, kas ve tendon/Collagen, muscle and tendon','Tendon, kası kemiğe bağlayan dokudur. Tendonun genişliği, kas kalınlığı ve kaldırılan ağırlık üç ayrı ölçümdür./A tendon connects muscle to bone. Tendon size, muscle thickness and lifting strength are three distinct measurements.'],
 plant:['Bitkisel ve hayvansal protein/Plant and animal protein','Bir öğündeki protein miktarı, besinin ağırlığından farklıdır. Aynı miktarda protein sağlayan öğünlerin lif, yağ ve amino asit içerikleri farklı olabilir./The weight of a food differs from its protein content. Meals with equal protein may differ in fiber, fat and amino acids.'],
 whey:['Whey ve süt proteini/Whey and milk protein','Whey, peynir altı suyundan elde edilen bir süt proteinidir. Sütte kazein de vardır. Deneylerde tozun toplam ağırlığıyla içerdiği proteinin gramını ayrı okumak gerekir./Whey is a dairy protein. Milk also contains casein. The weight of a powder and the protein it supplies can differ.'],
 enduranceFood:['Dayanıklılık sporlarında beslenme/Endurance nutrition','Bitiş süresi ölçülüyorsa daha kısa süre, yorulana kadar geçen süre ölçülüyorsa daha uzun süre daha iyi performans gösterir./A faster finish means a shorter time. In a test to exhaustion, lasting longer means better performance.'],
 amino:['Amino asitler ve BCAA/Amino acids and BCAAs','Amino asitler proteinlerin yapı taşlarıdır. BCAA kısaltması lösin, izolösin ve valini kapsar. Tam bir protein bu üçü dışında başka amino asitler de içerir./Amino acids make up proteins. BCAAs are leucine, isoleucine and valine. Complete proteins supply additional amino acids.'],
 carbs:['Karbonhidrat ve enerji depoları/Carbohydrate and fuel stores','Kaslar karbonhidratı glikojen olarak depolar. Bir sonraki spor seansı aynı akşamsa ilk birkaç saat, ertesi günse bütün günün beslenmesi önem kazanabilir./Muscle stores carbohydrate as glycogen. Recovery studies differ depending on whether the next session is hours or a day away.'],
 rinse:['Karbonhidratla ağız çalkalama/Carbohydrate mouth rinses','Sıvıyı ağzında kısa süre tutup tükürmekle içmek farklı uygulamalardır. Ağız çalkalama deneyleri tadın ve ağızdaki duyunun etkisini araştırır./Rinsing and spitting out a solution differs from swallowing it. Rinse studies examine the effect of sensing it in the mouth.'],
 alcohol:['Alkol ve toparlanma/Alcohol and recovery','Kas örnekleri, egzersiz sonrası üretimin diğer deneme gününe göre ne kadar değiştiğini gösterir. Bu yüzde doğrudan kaybedilen kas miktarı değildir./Muscle samples show how protein production changes across trials. The percentage does not measure how much muscle was lost.'],
 diet:['Enerji dengesi ve öğün saatleri/Energy intake and eating windows','Tüketilen ve harcanan enerji arasındaki fark, yemeklerin hangi saatlerde yendiğinden ayrı bir değişkendir./The difference between energy intake and expenditure is separate from the hours when food is eaten.'],
 drop:['Drop set/Drop sets','Bir setin sonuna gelince ağırlığı azaltıp uzun ara vermeden devam etmeye drop set denir. Normal sette ise dinlenip yeni sete başlarsın./In a drop set, the weight is reduced near the end so reps can continue with little rest. Regular sets are separated by a break.'],
 super:['Süperset/Supersets','İki farklı hareketi peş peşe yapıp sonra dinlenirsin. Örneğin bir set göğüs itişini bir set sırt çekişi izler./A superset pairs two exercises before a rest. For example, a chest press set can be followed immediately by a row.'],
 pause:['Rest-pause/Rest-pause','Set zorlaştığında kısa bir mola verip aynı ağırlıkla birkaç tekrar daha yaparsın. Drop sette ise ağırlık azaltılır./Rest-pause uses a brief break to complete more reps with the same weight. Drop sets reduce the weight.'],
 myo:['Myo-reps/Myo-reps','İlk uzun setten sonra kısa molalarla birkaç tekrarlık küçük setler yapılır. Kaldırılan toplam yük, her setteki ağırlık ile tekrar sayısının çarpımlarını toplayarak hesaplanır./A longer first set is followed by small groups of reps with brief breaks. Total load adds up weight times reps for every set.'],
 cluster:['Set içi molalar ve cluster set/Cluster sets and rest distribution','Örneğin altı tekrarı tek seferde yapmak yerine ikişer tekrarlık üç parçaya bölersin. Kısa molaların nerede verileceği baştan bellidir./For example, six reps can be split into three pairs. The short breaks within a set are planned in advance.'],
 pyramid:['Piramit set/Pyramid sets','Yükselen piramitte setten sete ağırlık artar, tekrar azalır. Örneğin ilk sette 12, ikinci sette 10, üçüncü sette 8 tekrar yapılır. Azalan piramitte ağırlık düşer./An ascending pyramid adds weight while reps drop, for example from 12 to 10 to 8. A descending pyramid reduces weight.'],
 eccentric:['Negatif tekrar ve tempo/Eccentric training and tempo','Kasın yük altında uzadığı bölüme negatif veya eksantrik bölüm denir. Örneğin pazı çalışırken dambılı kontrollü şekilde aşağı indirdiğin kısımdır./The eccentric or negative phase is when a muscle lengthens under load. Lowering the dumbbell during a curl is one example.'],
 iso:['İzometrik çalışma/Isometric training','İzometrik çalışmada kuvvet üretirsin ama eklem açısı sabit kalır. Duvarı itmek veya bir ağırlığı aynı yükseklikte tutmak buna örnektir./Isometric work produces force without changing the joint angle. Pushing against a wall or holding a weight still are examples.'],
 forced:['Yardımlı tekrar/Forced reps','Tek başına tamamlayamadığın bir tekrarda partnerin yükün bir bölümünü üstlenirse buna yardımlı tekrar denir./A forced rep is completed when a partner takes part of the load after the lifter can no longer finish alone.'],
 rom:['Tam ve kısmi tekrar/Full and partial reps','Tam tekrar, deneyde tanımlanan başlangıçtan bitişe kadar gider. Kısmi tekrarda bu yolun yalnızca bir bölümü kullanılır. Alt ve üst yarılar aynı değildir./Full reps cover the range defined by the study. Partial reps use a portion of it. The lower and upper halves can be quite different.'],
 pre:['Ön yorgunluk/Pre-exhaustion','Önce tek bir kas grubuna odaklanan hareket yapılır. Ardından aynı kasın başka kaslarla birlikte çalıştığı harekete geçilir. Diz açma ve ardından squat buna örnektir./The first exercise targets one muscle group. The second uses it alongside other muscles, as in a leg extension followed by a squat.'],
 sets:['Set sayısı/Set count','Bir hareketi üç kez dinlenerek onar tekrar yaparsan üç set ve toplam 30 tekrar yapmış olursun. Haftalık set sayısı bütün günlerin toplamıdır./Three rounds of ten reps with rests give three sets and 30 reps. Weekly sets add up across all days.'],
 freq:['Antrenman sıklığı/Training frequency','Salona gittiğin gün sayısıyla aynı kası çalıştırdığın gün sayısı farklı olabilir. Salı ve cuma bacak çalışırsan bacak sıklığın haftada ikidir./Gym visits and sessions per muscle can differ. Training legs on Tuesday and Friday gives two leg sessions a week.'],
 load:['Ağırlık ve tekrar/Load and reps','Tek tekrar maksimumu, bir kez kaldırabildiğin en ağır yüktür. Örneğin maksimumun 60 kg ise bunun %50’si 30 kg eder./A one-rep maximum is the heaviest weight you can lift once. If it is 60 kg, half of that is 30 kg.'],
 failure:['Tükeniş ve yedek tekrar/Failure and reps in reserve','Tükeniş, aynı hareketi düzgün biçimde bir kez daha tamamlayamadığın noktadır. İki tekrar yedek bırakmak, iki tekrar daha çıkarabilecekken durmaktır./Failure is the point where another complete rep is no longer possible. Two reps in reserve means stopping while you could still do two more.'],
 memory:['Kas hafızası/Muscle memory','Ara verdikten sonra kasın içinde kalan değişikliklerle tekrar başladığında ne hızda geliştiğin ayrı ayrı ölçülebilir./Researchers can measure both what persists in muscle during a break and how quickly progress resumes.'],
 genetics:['Genetik ve kişisel farklar/Genetics and individual differences','Grup ortalaması kişilerin ne kadar farklı sonuçlar aldığını gizleyebilir. En yüksek ve en düşük değerler de tipik sonucu göstermez./A group mean can hide variation between people. The highest and lowest values are not typical results either.'],
 measure:['Büyümenin ölçülmesi/Measuring growth','Kalınlık tek bir mesafeyi, kesit alanı kasın bir diliminin büyüklüğünü, hacim ise kasın kapladığı toplam yeri gösterir./Thickness measures one distance, cross-sectional area measures a slice, and volume measures the space occupied by the muscle.'],
 tension:['Kas gerginliği ve yorgunluk/Muscle tension and fatigue','Ağırlık, tekrarın süresi ve setin ne kadar zorlaştığı farklı şeylerdir. İki kişi aynı kiloyu farklı hızlarda ve farklı sürelerle kaldırabilir./Load, rep duration and effort describe different things. Two people can move the same weight at different speeds and for different lengths of time.'],
 region:['Bölgesel büyüme/Regional growth','Kasın omza yakın kısmıyla dirseğe yakın kısmı farklı miktarda büyüyebilir. Bu yüzden ölçümün nereden alındığı önemlidir./The ends of an arm muscle near the shoulder and elbow can grow by different amounts. Measurement location matters.'],
 length:['Uzun kas boyu ve kısmi tekrar/Long muscle lengths and partial reps','Kısmi tekrarda hareketin yalnız bir bölümü yapılır. Örneğin baldır kaldırırken topuğun aşağıda olduğu bölümde baldır daha gergindir./Partial reps use only part of a movement. In a calf raise the calf is more stretched when the heel is low.']
}
function addBriefs(category,records){
 for(const [id,focus,author,n,duration,paper,question,answer,method,limit,outcome='',values='',pmc] of records){
   if(trialTitles[id]||reading[id]||!focusTopics[focus])throw new Error('Invalid study '+id)
   briefIds.add(id)
   trialTitles[id]=paper
   studyFocus[id]=focus
   reading[id]=[question,method]
   if(pmc)fullTextIds[id]=pmc
   trials.push([id,category,author,n,duration,question,outcome,values,answer,method,limit])
 }
}
function selectStudyTopic(topic){
 filterStudy=topic
 focusFilter=''
 showTrials()
}
function focusSelector(){
 const keys=[...new Set(trials.filter(row=>+row[1]===filterStudy).map(row=>studyFocus[row[0]]).filter(Boolean))]
 if(!keys.length)return ''
 return '<select class="focus-select" aria-label="'+L('Alt konu/Subtopic')+'" onchange="focusFilter=this.value;showTrials()"><option value="">'+L('Tüm alt konular/All subtopics')+'</option>'+keys.map(key=>'<option value="'+key+'" '+(focusFilter===key?'selected':'')+'>'+L(focusTopics[key][0])+'</option>').join('')+'</select>'
}
function briefArticle(row){
 const [id,,,,,,,values,answer,method,limit]=row
 const key=studyFocus[id]
 const [name,definition]=focusTopics[key]
 return takeaway(L(answer))
   +readBlock('Nasıl karşılaştırdılar?/How did they compare?',para(L(method))+(values?trialGraph(row):''))
   +readBlock(name,para(L(definition)))
   +readBlock('Sonucu nasıl yorumlamalı?/How should we read the result?',para(L(limit)))
}
function relatedStudies(row){
 const key=studyFocus[row[0]]
 if(!key)return ''
 const related=trials.filter(r=>r!==row&&studyFocus[r[0]]===key)
 return related.length?readBlock('Aynı konuda başka araştırmalar/Other studies on this topic','<div class="citations">'+related.map(([pm])=>'<a data-study="'+pm+'" href="#research/'+pm+'">'+L(reading[pm][0])+'</a>').join('')+'</div>'):''
}
