// Each row stores the trial, followed by the two languages of each reader section.
const setPaper='1997148'
const addedTrials=[]
function experiment(header,title,content,cat='3'){
 const [id,author,n,w]=header.split('|')
 addedTrials.push(registerTrial([id,author,n,w+' hafta/'+w+' weeks',cat].join('|'),title,content))
}
experiment('1997148|Ostrowski · 1997|27|10','The Effect of Weight Training Volume on Hormonal Output and Muscular Size and Function',`
Hareket başına 1, 2 veya 4 set yapmak neyi değiştirdi?/What changed with one, two or four sets per exercise?
Aynı hareketleri yapan üç grup, hareket başına 1, 2 veya 4 set yaptı. İki kat set, iki kat gelişim sağladı mı?/Three groups did the same exercises for one, two or four sets each. Did twice the work deliver twice the gains?
10 hafta sonunda hareket başına 1, 2 veya 4 set yapanların hepsi güçlendi ve kasları büyüdü. Dört set yapmak (kas başına haftada 12 set), iki sete (haftada 6 set) kıyasla anlamlı ek kas veya kuvvet kazancı sağlamadı./After ten weeks, one, two and four sets per exercise all built muscle and strength. Doing four sets (12 weekly sets per muscle) did not add statistically greater gains than two sets (6 weekly sets).
Diyelim ki 8 tekrar yaptın, dinlendin ve 8 tekrar daha yaptın. Bu 2 set, toplam 16 tekrar eder. Aynı ağırlıkla 4 set 8 tekrar yaparsan 32 tekrara çıkarsın. Bu örnek set sayısını gösteriyor. Deneyde tekrar hedefleri haftalara göre değişti./Imagine doing eight repetitions, resting, then doing eight more. That is two sets and 16 reps. Four sets of eight at the same load would total 32 reps. This is an illustration. Rep targets in the study changed over time.
Bir tekrar maksimumu, doğru formla bir kez kaldırabildiğin en yüksek ağırlıktır. Tükeniş ise o anda bir düzgün tekrar daha çıkaramaman demektir. Daha hafif bir ağırlıkla da tükenebilirsin. Araştırmacılar yük planını gruplarda aynı tutarak set sayısının etkisini ayırmaya çalıştı./A one-repetition maximum is the heaviest load you can lift once with good form. Failure means you cannot finish another good rep at that moment. You can reach failure with lighter weights too. Researchers kept the loading plan consistent to isolate set count.
Bir ila dört yıldır ağırlık çalışan 27 erkek rastgele üç gruba ayrıldı. Hepsi 10 hafta boyunca haftada dört gün çalıştı. Hareketler ve yükün haftalar içinde nasıl değişeceği ortaktı./Twenty-seven men with one to four years of lifting experience were randomly assigned to three groups. All trained four days a week for ten weeks using the same exercises and planned changes in intensity.
Her kas grubu için haftada üç hareket düşün. Hareket başına 1 set yapanlar haftada 3, 2 yapanlar 6, 4 yapanlar 12 set tamamladı. Yani hareket başına iki set uygulayan grup o kası haftada toplam altı set çalıştırdı./Think of three exercises per muscle each week. One set each meant three weekly sets, two meant six and four meant twelve. So the two-set group actually trained that muscle for six sets a week.
Kas boyutu ultrasonla, kuvvet squat ve bench press testleriyle takip edildi. Ayrıca üst vücudun ne kadar patlayıcı kuvvet üretebildiğine bakıldı. Bu testler farklı soruları yanıtlar. Daha ağır kaldırmayı öğrenmek ile kasın büyümesi aynı hızda ilerlemeyebilir./Researchers used ultrasound for muscle size, squat and bench press tests for strength, and also assessed upper-body power. These answer distinct questions. Learning to lift more and growing muscle may progress at different rates.
Örneklem küçük. Gruplar arasındaki farkın belirsiz kalması, iki yöntemin tam olarak eşit olduğunu göstermez. Bir grup iki kat fazla set yapınca iki kat gelişim elde edildiğini de gösteren bir sonuç yok./This small sample leaves uncertainty. A difference that cannot be reliably detected does not establish exact equality. There is also no evidence here that twice the sets yielded twice the gains.
Hareket başına 3 setlik bir grup yoktu. İki set maksimum yük ile dört set orta yükü karşılaştırmak hem ağırlığı hem set sayısını değiştirir. Bu soruyu tek başına bu deneyle çözemeyiz./There was no three-set arm. Comparing two maximal-load sets with four moderate sets would change both load and volume. This experiment alone cannot settle that question.
FORMA’da başlangıç planları çoğunlukla iki çalışma setiyle başlar. İlerlemeyi görmek için ağırlığını, düzgün tekrarlarını ve kaç tekrar daha yapabileceğini kaydet. İlerliyorsan set eklemek zorunda değilsin. İlerleme durduğunda uyku, dinlenme ve tekniği gözden geçir. Toparlanabiliyorsan tek bir harekete bir set ekleyip diğer değişkenleri sabit tutmak denenebilir. Bu bir uygulama örneğidir./FORMA beginner plans generally start with two working sets. Track load, clean reps and how many more you could do. If you are progressing there is no need to add sets automatically. If progress stalls, check sleep, recovery and technique. If recovering well, try adding one set to one exercise while keeping other variables steady. This is a practical example.
Kas grubu başına haftalık set sayısı · uygulanan program/Weekly sets per muscle group · assigned workload
1 set × 3 hareket/1 set × 3 exercises~3;2 set × 3 hareket/2 sets × 3 exercises~6;4 set × 3 hareket/4 sets × 3 exercises~12
`)
experiment('22518835|Mitchell · 2012|18|10','Resistance exercise load does not determine training-mediated hypertrophic gains in young men',`
Ağır kilo mu, daha çok tekrar mı?/Heavy loads or more reps?
Maksimumun %30’u ve %80’i ile diz açma. Kas hacmi ve kuvvet testleri farklı bir hikâye anlatıyor./Leg extensions at 30% and 80% of maximum. Size and strength tests tell different stories.
Tükenişe kadar üç set yapıldığında çok hafif ağırlık (%30 yük) ile ağır ağırlık (%80 yük) ön uyluğu neredeyse aynı oranda büyüttü (%6,8’e karşı %7,2). En ağır tek tekrar kuvvetini ise ağır ağırlık belirgin daha fazla artırdı; tek ağır set (%3,2) üç setin gerisinde kaldı./Taken to failure for three sets, light loads (30% max) and heavy loads (80% max) grew the quadriceps nearly identically (6.8% versus 7.2%). Heavy loads clearly built more one-rep max strength, while a single heavy set (3.2%) trailed three sets.
Bir makinede tek tekrar en yüksek ağırlığın 50 kg ise bunun %30’u 15 kg, %80’i 40 kg eder. Hafif yükle aynı zorluğa ulaşmak genellikle daha çok tekrar gerektirir./If your heaviest single on a machine is 50 kg, 30% is 15 kg and 80% is 40 kg. Getting to the same effort with lighter weights usually takes more reps.
Üçer set yapan koşulları karşılaştırınca yük değişiyor. %80 ile çalışan iki koşulu karşılaştırınca set sayısı değişiyor. Her bacak tek bir yöntem uyguladı./Compare both three-set conditions to examine load. Compare the two conditions at 80% to examine set count. Each leg followed one protocol.
18 genç erkeğin her bacağı üç yöntemden birine rastgele atandı. Kişi başına iki yöntem uygulandı. Haftada üç kez, 10 hafta çalıştılar./Each leg of 18 young men was randomly assigned to one of three methods. Each man tried two methods, training three times weekly for ten weeks.
Diz açma setleri bir tekrar daha tamamlayamayacakları noktaya kadar sürdü. Hafif grup da yüksek efor harcadı./Knee extension sets continued until another repetition could not be completed. The light group trained hard too.
MR görüntüleri ön uyluk kas hacmini gösterdi. Ayrıca hem ağırlığı hareket ettirirken hem de sabit dirence karşı kuvvet ölçüldü./MRI measured quadriceps volume. Strength was tested while moving a load and while pushing against fixed resistance.
Hacim artışları arasındaki fark için p değeri 0,18 idi. En büyük ortalamayı kazanan ilan etmek için yeterli kanıt yok. Sabit dirençteki kuvvet artışı da gruplara göre belirgin biçimde değişmedi./The p-value for differences in volume gains was 0.18. The largest average alone cannot establish a winner. Gains against fixed resistance also did not clearly differ.
%80 ile çalışmak tek tekrar maksimumu denemek anlamına gelmez. Bu küçük çalışma tek bir hareketi izledi./Training at 80% differs from attempting a maximum single. This small study tracked one exercise.
Hedefin ağır bir tekrar kaldırmaksa o beceriyi çalışmanın etkisi önemli. Kas büyümesi içinse bu deney hafif yükün de yeterince zorlayıcı setlerde işe yarayabildiğini gösteriyor./If your aim is lifting a heavy single, practice matters. For size this experiment shows that lighter loads can work when sets are challenging.
Ön uyluk kas hacmindeki ortalama artış/Mean quadriceps volume gain
%30 · 3 set/30% · 3 sets~6.8~%;%80 · 1 set/80% · 1 set~3.2~%;%80 · 3 set/80% · 3 sets~7.2~%
`)
experiment('30153194|Schoenfeld · 2019|34|8','Resistance Training Volume Enhances Muscle Hypertrophy but Not Strength in Trained Men',`
1, 3 veya 5 set kas büyümesini nasıl etkiledi?/What changed with one, three or five sets?
Kuvvet benzer ilerlerken kol ve uyluğun bazı bölgelerinde daha yüksek hacim avantaj sağladı./Strength progressed similarly while more volume benefited some arm and thigh measurements.
Sekiz hafta boyunca hareket başına 1, 3 veya 5 set yapanlar karşılaştırıldı. Daha çok set yapanlarda pazı ve uyluğun bazı bölümleri daha fazla büyüdü. Bench press ve squat kuvveti benzer arttı./More sets produced more growth at some sites. Squat and bench press strength gains did not clearly differ between groups.
Bir hareketin ilk seti işe yarıyorsa ikinci ve üçüncü set ne ekler? Araştırmacılar bu soruyu ağırlık çalışmaya alışkın erkeklerde inceledi./If the first set works, what does another set add? Researchers tested experienced male lifters.
Bir grup her hareketi bir set yaptı. Diğerleri aynı hareketlere iki veya dört set daha ekledi. Böylece egzersiz seçimini değiştirmeden toplam iş miktarını artırdılar./One group did one set per exercise. The others added two or four more. This increased the amount of work without changing exercise selection.
34 erkek rastgele 1 set (11 kişi), 3 set (12 kişi) veya 5 set (11 kişi) grubuna ayrıldı. Sekiz hafta boyunca haftada üç gün çalıştılar. Seanslar arasında en az bir gün dinlendiler./Thirty-four men were randomized to one set (11), three sets (12) or five sets (11). They trained three nonconsecutive days per week for eight weeks.
Aynı kas birden fazla harekette görev alabilir. Örneğin sırt çekişlerinde pazı da çalışır. Bir hareketin set sayısı tüm haftanın kas yükünü tek başına anlatmaz./One muscle may work across several lifts. For example, pulling exercises also train elbow flexors. The set count of one exercise cannot describe the whole week.
Ultrasonla üst kolda dirseği büken ve açan kasların, uylukta ise orta ve dış bölgelerin kalınlığı ölçüldü. En yüksek tek tekrarla kuvvet test edildi./Ultrasound measured thickness of elbow flexors and extensors and the middle and outer thigh. Maximum singles tested strength.
Daha fazla setin avantajı dirseği büken kaslarda ve uyluğun iki ölçümünde görüldü. Her ek setin aynı miktarda büyüme sağladığını söyleyemeyiz./Higher volume favored elbow flexors and both thigh sites. The study cannot tell us that every additional set adds the same growth.
Ölçülen bölgeler, sekiz haftalık süre ve katılımcıların deneyimi sonucu sınırlar. İki setlik bir grup yoktu./Results apply to the measured sites, eight weeks and experienced participants. There was no two-set group.
Hedef kas gelişimiyse toparlanabildiğin ek setlerin katkısı olabilir. Zamanın sınırlıysa daha az setle de kuvvet artışı gözlendiğini hesaba kat./For size, added sets you can recover from may help. If time is limited, remember that strength improved even with fewer sets.
Hareket başına set/Sets per exercise
1 set/1 set;3 set/3 sets;5 set/5 sets
`)
experiment('37796222|Enes · 2024|31|12','Effects of Different Weekly Set Progressions on Muscular Adaptations in Trained Males: Is There a Dose-Response Effect?',`
İki haftada bir set eklemek işe yarıyor mu?/Does adding sets every two weeks help?
Deneyimli sporcularda squat kuvveti ile uyluk büyümesi aynı yanıtı vermedi./Squat strength and thigh growth gave different answers in experienced lifters.
İki haftada bir haftalık programa 6 set ekleyenler, 4 set ekleyenlerden ve sabit setle devam edenlerden daha fazla squat kuvveti kazandı. Buna karşılık aynı ek setler 12 haftada uyluk kas boyutunda belirgin bir ek üstünlük yaratmadı./Adding six sets every two weeks built more squat strength than adding four sets or keeping sets constant, whereas those extra sets did not produce a clear extra advantage in thigh muscle size over 12 weeks.
Hep aynı sayıda setle devam etmek mi, antrenman ilerledikçe daha fazla iş yapmak mı? Bu deney haftalık set sayısının zamanla değişmesine odaklandı./Keep the same number of sets or do more over time? This trial examined changes in weekly workload.
Sabit grup karşılaştırma noktası sağladı. İki farklı artış hızı, daha hızlı set eklemenin ek fayda getirip getirmediğini sınadı./A constant group served as a reference. Two progression rates tested whether increasing sets faster added a benefit.
Ortalama beş yıllık deneyime sahip 31 erkek rastgele üç gruba ayrıldı. Hazırlık sonrasında 12 hafta boyunca haftada iki alt vücut seansı yaptılar./Thirty-one men with about five years of experience were randomized to three groups. Following preparation they completed two lower-body sessions a week for 12 weeks.
10 kişi set sayısını korudu. Diğerleri iki haftada bir haftalık toplama 4 set (10 kişi) veya 6 set (11 kişi) ekledi. Bu sayılar her hareketin başlangıç set sayısını göstermiyor./Ten kept volume constant. Every two weeks the others added four (10 men) or six (11 men) sets to the weekly total. These numbers describe the increase, not starting sets per exercise.
Tek tekrarda en ağır squat, dış uyluk kasının kesit alanı ve uyluğun üç noktasındaki kas kalınlığı değerlendirildi./Tests included the heaviest single squat, outer thigh muscle cross-sectional area and muscle thickness at three thigh locations.
Kuvvette altı set ekleyenler dört set ekleyenleri, dört set ekleyenler sabit grubu geçti. Kas ölçümlerinde daha küçük bir fayda olasılığı açık kaldı./For strength, adding six beat adding four, which beat keeping sets constant. A smaller benefit for muscle growth remained possible.
Yalnızca deneyimli erkeklerin alt vücudu incelendi. Artışın yıllarca aynı şekilde sürdürülebileceği ölçülmedi./Only lower-body training in experienced men was tested. Sustaining this progression for years was not studied.
Bu artışları başlangıç programına doğrudan taşımak için dayanak yok. Set eklemenin etkisini değerlendirirken kuvvet ve kas boyutunu ayrı izle./The protocol cannot be applied directly to beginners on this evidence. Track strength and size separately when evaluating extra sets.
Haftalık hacim/Weekly volume
Sabit/Constant;+4 set/+4 sets;+6 set/+6 sets
`)
experiment('24149379|Simão · 2010|31|12','Influence of exercise order on maximum strength and muscle thickness in untrained men',`
Kolların gerideyse antrenmana curl ile mi başlamalısın?/Should you start with curls if your arms lag?
Bir grup bench press ile, diğeri pazıyla başladı. Sona kalan harekette ne oldu?/One group began with bench presses and the other with curls. What happened to the last exercise?
Antrenmana önce curl ile başlamak 12 haftada pazıyı daha fazla büyütmedi; ancak her iki grupta da antrenmanın sonuna bırakılan hareketin kuvvet gelişimi geri kaldı. Yani hangi harekette güçlenmek istiyorsan ona dinçken başlamak daha etkili./Starting with curls did not grow the biceps more over 12 weeks, but in both groups the lift placed last showed weaker strength gains. Placing your priority strength lift first when fresh makes practical sense.
Önce sırt çekişleri yaptığında pazın da yorulabilir. Curl hareketine dinç başlamak kuvvet gelişimini değiştirir mi?/Pulling exercises can tire the biceps. Would starting curls fresh change strength gains?
İki grup aynı listeyi ters sırayla yaptı. Üçüncü grup antrenman yapmadan izlenerek zaman içinde kendiliğinden oluşabilecek değişimleri görmeye yardımcı oldu./Two groups used the same list in reverse orders. A nontraining group helped account for changes over time.
Ağırlık antrenmanı deneyimi olmayan 31 erkek rastgele üç gruba ayrıldı. Antrenman programı 12 hafta sürdü./Thirty-one untrained men were randomly assigned to three groups. Training lasted 12 weeks.
Bir grupta sıralama bench press, yukarıdan çekiş, arka kol açış ve pazı büküştü. Diğeri pazı, arka kol, çekiş ve bench press yaptı./One order was bench press, lat pulldown, triceps extension and curl. The other was curl, triceps extension, pulldown and bench press.
Her harekette tek tekrarda kaldırılan en büyük ağırlık, ayrıca ultrasonla pazı ve arka kol kalınlığı ölçüldü./Researchers tested the heaviest single on each exercise and measured biceps and triceps thickness by ultrasound.
Her iki grupta da sona kalan hareketin kendi başlangıcına göre kuvvet artışı istatistiksel olarak net değildi. Arka kol kalınlığında antrenman grupları arasında anlamlı fark görülmedi./In both groups the last lift lacked a statistically clear strength increase from baseline. Triceps thickness did not differ significantly between training groups.
Bir grupta gelişimin anlamlı olup diğerinde olmaması tek başına iki grup arasında fark kanıtlamaz. Katılımcıların hepsi yeni başlayanlardı./A significant change in only one group does not itself prove a difference between groups. Experienced lifters were not tested.
Kol odaklı programda iki güne doğrudan kol çalışmasıyla başlıyoruz. Bu yaklaşım öncelikli hareketi dinçken yapmanı sağlar. Sonraki itiş ve çekişlerde performansını da izle./The arm program starts two days with direct arm work. This lets you practice priority lifts fresh. Monitor subsequent presses and pulls as well.
Sıralama/Order
Önce bench/Bench first;Önce curl/Curl first;Kontrol/Control
`)
addedTrials.push(registerTrial('35819335|Maeo · 2023|21|12 hafta/12 weeks|10','Triceps brachii hypertrophy is substantially greater after elbow extension training performed in the overhead versus neutral arm position',`
Arka kol için baş üstü mü, aşağı itiş mi?/Overhead extensions or pushdowns?
Aynı kişinin iki kolu farklı açılarda çalıştı. Daha düşük ağırlık kullanılan taraf daha fazla büyüdü./Two arm positions in the same person. The arm using less weight grew more.
12 haftada dirseğini başının üzerinde açan kolda arka kol kası ortalama %19,9 büyüdü. Üst kolu gövdenin yanında tutan tarafta artış %13,9 oldu./Total triceps volume increased by an average of 19.9% overhead and 13.9% with the arm by the side.
Arka kolun uzun başı omuz ve dirsekten geçer. Kolu baş üstüne kaldırmak bu bölümü uzatır. Araştırmacılar bu konumun büyümeyi etkileyip etkilemediğini sordu./The long head of the triceps crosses the shoulder and elbow. Raising the arm lengthens it. Researchers asked whether this position affects growth.
Bir kol baş üstünde, diğeri gövde yanında çalıştı. Her iki kol aynı beslenme ve uyku koşullarını paylaşırken omuz konumu değişti./One arm trained overhead and the other by the torso. Both shared diet and sleep while shoulder position differed.
21 yetişkin kabloda haftada iki kez, 12 hafta boyunca her kolla 5 set 10 tekrar dirsek açtı./Twenty-one adults performed five sets of ten cable elbow extensions per arm twice weekly for 12 weeks.
Yük o konumdaki tek tekrar kapasitesinin %70’ine göre ayarlandı. İki konum için aynı yüzde farklı kilolar anlamına gelebilir./Load was based on 70% of the maximum single for that position. Matching percentages can mean different weights.
MR ile arka kolun tamamı ve alt bölümleri incelendi. Grafik tüm kasın hacmindeki değişimi gösterir./MRI assessed the entire triceps and its parts. The chart shows the change across the whole muscle.
Uzun başta da baş üstü lehine fark görüldü. Ortalama artışlar %28,9 ve %19,6 idi. Ağırlık yığınındaki sayı tek başına kasın nasıl gelişeceğini göstermedi./The long head also favored overhead training, averaging 28.9% versus 19.6%. The weight stack alone did not predict growth.
İki hareket de gelişim sağladı. Çalışma kablo kullandı. Dambıl ile aynı farkın oluşacağı bilinmiyor./Both positions produced growth. The trial used cables. Whether dumbbells produce the same difference is unknown.
Baş üstü pozisyonu rahat geliyorsa programına almayı düşünebilirsin. Omuzda ağrıya rağmen bu açıyı zorlamak için bir gerekçe yok./If the overhead position is comfortable, consider including it. There is no reason to force the angle through shoulder pain.
Arka kol hacmindeki artış/Increase in triceps volume
Baş üstü/Overhead~19.9~%;Gövde yanında/By the torso~13.9~%
`))
addedTrials.push(registerTrial('33009197|Maeo · 2021|20|12 hafta/12 weeks|10','Greater Hamstrings Muscle Hypertrophy but Similar Damage Protection after Training at Long versus Short Muscle Lengths',`
Leg curl oturarak mı, yüzüstü mü?/Seated or lying leg curls?
Diz iki harekette de bükülüyor. Kalçanın açısı arka bacağın gelişimini değiştiriyor mu?/Both bend the knee. Does hip position change hamstring growth?
12 hafta boyunca oturarak leg curl yapan bacakta arka uyluk kasları toplam %14, yüzüstü yapan bacakta %9 büyüdü. Fark her kasta görülmedi./Total hamstring volume grew more on the seated side. The advantage varied by muscle.
Arka uyluktaki kasların çoğu hem kalça hem dizden geçer. Otururken kalça büküldüğü için bu kaslar diz aynı açıdayken daha uzun konumdadır./Most hamstrings cross both hip and knee. Sitting bends the hip, lengthening these muscles at the same knee angle.
Her kişi bir bacakla oturarak, diğer bacakla yüzüstü diz büktü. Böylece kişisel farklılıkların sonuç üzerindeki etkisi azaltıldı./Each person trained one leg seated and the other prone. This reduced the impact of individual differences.
20 yetişkin 12 hafta boyunca haftada iki seans çalıştı. Her bacak tek tekrar maksimumunun %70’iyle 5 set 10 tekrar yaptı./Twenty adults trained twice weekly for 12 weeks. Each leg completed five sets of ten at 70% of its maximum single.
İki bacağın set ve tekrar sayısı eşitti. Asıl fark gövdeyle uyluk arasındaki açıydı./Both legs did the same sets and repetitions. The main difference was the angle between torso and thigh.
Başlangıçta ve sonda MR ile hem tüm arka uyluk kaslarının hem de tek tek kasların hacmi ölçüldü./MRI measured total hamstring volume and each individual muscle before and after training.
Toplam artış oturarak %14, yüzüstü %9 oldu. İki eklemden geçen kaslarda oturarak çalışma avantajlıydı. Sadece dizden geçen kısa başta belirgin fark yoktu./Overall growth was 14% seated and 9% prone. Muscles crossing both joints favored sitting. The short head, crossing only the knee, showed no clear difference.
Deneyin ikinci kısmında zorlayıcı bir indirme çalışmasının ardından iki antrenman koşulu arasında hasar göstergelerinde belirgin fark görülmedi. Sakatlanma sıklığı ölçülmedi./In a second phase, damage markers after demanding lowering work did not clearly differ between training conditions. Injury rates were not measured.
İki makineye de erişimin varsa oturarak yapılan sürüm bu deneyde avantajlıydı. Yüzüstü çalışan bacak da büyüdü./With access to both machines, the seated version has support here. The prone leg also grew.
Arka uyluk hacmindeki artış/Hamstring volume gain
Oturarak/Seated~14~%;Yüzüstü/Prone~9~%
`))
addedTrials.push(registerTrial('31230110|Kubo · 2019|17|10 hafta/10 weeks|8','Effects of squat training with different depths on lower limb muscle volumes',`
Squatta ne kadar aşağı inmek fark yaratır?/Does squat depth matter?
Tam ve yarım squat, kalça ve ön uylukta farklı sonuçlar verdi./Full and half squats showed different patterns for glutes and thighs.
10 haftada büyük kalça kası tam squat yapanlarda %6,7, yarım squat yapanlarda %2,2 büyüdü. Ön uyluktaki toplam büyüme ise birbirine yakındı./Full squats produced greater gluteus maximus and adductor growth. Total knee extensor growth was similar.
Aşağı inerken hem diz hem kalça bükülür. Daha uzun bir hareket yolunun bütün kaslara aynı katkıyı yapıp yapmadığı araştırıldı./Both knee and hip bend during descent. Researchers tested whether more range helps all muscles equally.
Bir grup daha derine indi, diğeri inişi yarıda bitirdi. Bu sayede iki farklı çömelme derinliğinde gelişim karşılaştırıldı./One group descended deeper, the other stopped at a half squat. This compared adaptations at two depths.
17 erkek rastgele tam squat (8) ve yarım squat (9) gruplarına ayrıldı. On hafta boyunca haftada iki kez çalıştılar./Seventeen men were randomly assigned to full (8) or half squats (9). They trained twice a week for ten weeks.
Her iki grup da hem tam hem yarım squat kuvvet testine girdi. Böylece bir derinlikte kazanılan kuvvetin diğerine geçişi incelendi./Both groups were tested at both depths to examine transfer of strength.
MR ile ön ve arka uyluk, iç uyluk ve büyük kalça kasları ölçüldü. Grafikte büyük kalça kası gösteriliyor./MRI assessed the front, back and inner thigh and gluteus maximus. The graph focuses on gluteus maximus.
İç uylukta artış %6,2 ve %2,7 oldu. Diz açıcılarında ise değerler %4,9 ve %4,6 idi. Tam squat kuvveti tam squat grubunda daha fazla arttı./Adductor gains were 6.2% and 2.7%. Knee extensor gains were 4.9% and 4.6%. Full squat strength increased more with full squats.
Bu 17 kişilik deneyde sakatlanma riski karşılaştırılmadı. Herkes için zorunlu bir derinlik belirlenmedi./This 17-person trial did not compare injury rates or establish a mandatory depth for everyone.
Kalça gelişimi önceliğinse kontrol edebildiğin rahat hareket aralığını değerlendir. Sandalyeye çömelmede sandalye yüksekliği de hareket yolunu değiştirir./If glutes are a priority, consider the comfortable range you can control. Chair height also changes the range of a chair squat.
Büyük kalça kası hacmindeki artış/Gluteus maximus volume gain
Tam squat/Full squat~6.7~%;Yarım squat/Half squat~2.2~%
`))
addedTrials.push(registerTrial('38156065|Kinoshita · 2023|14|12 hafta/12 weeks|10','Triceps surae muscle hypertrophy is greater after standing versus seated calf-raise training',`
Baldır için ayakta mı, oturarak mı?/Standing or seated calf raises?
Dizi bükünce baldırdaki iki kas neden farklı tepki veriyor?/Why might two calf muscles react differently to bending the knee?
12 haftada baldırın dışta kalan yüzeysel kas bölümü ayakta çalışan bacakta %12,4, oturarak çalışan bacakta %1,7 büyüdü. Daha derindeki kas iki yöntemde benzer gelişti./Standing produced more growth in the superficial calf muscle. The deeper soleus showed no clear difference between methods.
Yüzeydeki gastroknemius hem dizi hem ayak bileğini geçer. Derindeki soleus dizden geçmez. Bu yüzden diz açısı ikisinin uzunluğunu aynı biçimde değiştirmez./The gastrocnemius crosses the knee and ankle. The deeper soleus does not cross the knee. Knee angle therefore affects their lengths differently.
Aynı kişi bir bacakla ayakta dizi açık, diğeriyle otururken dizi 90 derece bükülü topuk kaldırdı./Each person raised one heel standing with the knee extended and the other seated with the knee bent to 90 degrees.
14 antrenmansız yetişkin 12 hafta boyunca haftada iki kez her bacakla 5 set 10 tekrar yaptı./Fourteen untrained adults performed five sets of ten per leg twice weekly for 12 weeks.
Yük o pozisyondaki tek tekrar maksimumunun %70’iydi. Çalışma süresi, set ve tekrar sayısı iki bacakta aynıydı./Load was 70% of the maximum single for that position. Both legs trained for the same duration, sets and reps.
MR ile baldırın üç kas bölümü ayrı ölçüldü. Grafik dış gastroknemius başını gösterir./MRI assessed three calf components separately. The graph shows the outer gastrocnemius head.
Dış başın hacmi ayakta %12,4, oturarak %1,7 arttı. Oturarak çalışan tarafta bu değişim istatistiksel olarak net değildi. İç başta da ayakta çalışma avantajlıydı./The outer head grew 12.4% standing and 1.7% seated. The seated change was statistically unclear. The inner head also favored standing.
Bu yüzdeler tüm baldır çevresindeki artış değildir. Deney yalnızca 14 yeni başlayan yetişkini kapsıyor./These percentages concern one muscle region rather than total calf circumference. Only 14 untrained adults participated.
Tek bir hareket seçeceksen ve yüzeydeki baldır kası önceliğinse bu deney ayakta versiyonu destekliyor. Oturarak da soleus çalıştı./If choosing one exercise for the superficial calf, this trial supports standing. Seated raises still trained the soleus.
Dış gastroknemius hacmindeki artış/Lateral gastrocnemius volume gain
Ayakta/Standing~12.4~%;Oturarak/Seated~1.7~%
`))
addedTrials.push(registerTrial('37461495|Plotkin · 2023|34|9 hafta/9 weeks|10','Hip thrust and back squat training elicit similar gluteus muscle hypertrophy and transfer similarly to the deadlift',`
Kalça için hip thrust mı, squat mı?/Hip thrust or squat for glutes?
İlk gün daha yüksek kas aktivitesi gösteren hareket, dokuz hafta sonra daha çok büyüme sağladı mı?/Did the lift with more muscle activity on day one produce more growth after nine weeks?
Dokuz haftada squat ve hip thrust kalçayı benzer ölçüde büyüttü. Squat yapanların bacaklarının ön ve iç kısımları daha çok gelişti./Glute growth was similar. Front and inner thigh growth favored squats.
Hip thrust sırasında sırtın bir sehpaya dayanır ve kalçanı yukarı itersin. Squatta ayakta çömelip kalkarsın. Her ikisi de kalçayı açar, ancak dizin yaptığı iş farklıdır./A hip thrust uses a bench to support the upper back as you drive the hips up. A squat involves lowering and standing up. Both extend the hip but involve different knee demands.
Bir gruba barla squat, diğerine barla hip thrust verildi. Set sayısı eşit tutuldu. Böylece ek set avantajı azaltıldı./One group performed barbell squats, the other barbell hip thrusts. Matching sets reduced the influence of extra sets.
Antrenmansız genç yetişkinler rastgele gruplandırıldı. 16 kişi squat ve 18 kişi hip thrust ile dokuz haftalık çalışmayı tamamladı./Untrained young adults were randomized. Sixteen finished in the squat group and eighteen in the hip thrust group over nine weeks.
Katılımcılar 15–17 gözetimli seans yaptı. İlk seansta cilt üzerindeki elektrotlarla kasların elektriksel etkinliği kaydedildi. Bu yönteme EMG denir./Participants completed 15–17 supervised sessions. During the first session skin electrodes recorded muscle electrical activity, a technique called EMG.
MR görüntülerinde kasın farklı seviyelerdeki kesit alanına bakıldı. Kuvvet için üç tekrar kaldırılabilen en yüksek ağırlık da test edildi./MRI measured muscle cross-sectional area at several levels. Strength tests included the heaviest load lifted for three reps.
Hip thrust sırasında kalça kasının elektriksel sinyali daha yüksekti. Bu fark daha fazla büyümeye dönüşmedi. Her grup en çok kendi uyguladığı harekette kuvvet kazandı./Glute electrical signals were higher during hip thrusts. This did not translate into clearly greater growth. Each group gained more strength in its practiced lift.
Dokuz haftalık benzer sonuçlar yıllar boyunca veya deneyimli sporcularda birebir eşitlik anlamına gelmez./Similar nine-week results cannot establish exact equality over years or in experienced lifters.
Bacakları da geliştirmek istiyorsan squat verimli bir seçim olabilir. Sadece bir seansta kası ne kadar hissettiğine bakarak uzun dönem sonuç çıkarma./Squats can be efficient if you also want thigh growth. A single session’s sensation cannot establish long-term growth.
Hareket/Exercise
Barla squat/Back squat;Barla kalça itiş/Barbell hip thrust
`))
trials.splice(1,0,...addedTrials)
function relatedSets(){
 return readBlock('Set, ağırlık ve tükenişi ayrı değerlendir/Separate sets, load and failure','<div class="citations">'+['22518835','30153194','38393985','37796222'].map(id=>'<a href="#research/'+id+'" data-study="'+id+'">'+L(reading[id][0])+'</a>').join('')+'</div>')
}
