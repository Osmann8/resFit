// Keep reports from one cohort together under a single study card.
const relatedPublications={
  39945117:[['38483396','Windfeld-Mathiasen · 2024 · Mortality Among Users of Anabolic Steroids']],
  33550376:[
    ['35014715','Smit · 2022 · Prospective study on blood pressure, lipid metabolism and erythrocytosis during and after androgen abuse'],
    ['33038020','Smit · 2021 · Positive and negative side effects of androgen abuse. The HAARLEM study: A one-year prospective cohort study in 100 men']
  ]
}
Object.assign(fullTextIds,{
  26362436:'PMC5206906', 42981097:'PMC13735860', 38254047:'PMC10804719',
  19339124:'PMC2694450', 23253252:'PMC3608708', 30934130:'PMC6682544',
  19917783:'PMC2799287', 40759534:'PMC12323528', 27532478:'PMC4988681',
  24030866:'PMC3773656'
})
function steroidHelpLink(){
 return '<a href="https://www.nhs.uk/conditions/anabolic-steroid-misuse/" target="_blank" rel="noopener">NHS · '+L('Anabolik steroidlerin riskleri ve destek seçenekleri (İngilizce)/Anabolic steroid risks and support')+'</a>'
}
function steroidIntro(){
 return '<p class="studies-note">'+L('Bu bölüm testosteron ve benzeri anabolik androjenik steroidleri (AAS) ele alır. Spor amacıyla kullanımın sonuçları, hekim gözetimindeki hormon tedavisine doğrudan uyarlanamaz. Kullanımı bırakmak veya yan etkileri konuşmak için bir hekime başvurabilirsin./This section covers testosterone and related anabolic androgenic steroids (AAS). Findings on performance use cannot be applied directly to medically supervised hormone therapy. A clinician can help with side effects or stopping use.')+' '+steroidHelpLink()+'</p>'
}

trials.push(
registerTrial('8637535|Bhasin · 1996|40|10 hafta/10 weeks|5','The effects of supraphysiologic doses of testosterone on muscle size and strength in normal men',`
Testosteron deneyinde ölçülen artışın tamamı kas mıydı?/Was all the weight gained in the testosterone trial muscle?
Sık aktarılan 6,1 kg rakamını anlamak için araştırmacıların tartıda, MR görüntüsünde ve kuvvet testinde ne bulduğuna bakalım./To interpret the often quoted 6.1 kg figure, look at the body composition, MRI and strength tests separately.
Hayır. 10 haftada testosteron alan ve ağırlık çalışan erkekler ortalama 6,1 kg yağsız ağırlık kazandı. Kasları büyüdü ama bu 6,1 kilonun içinde su gibi başka bileşenler de var./The group that trained and received testosterone gained an average of 6.1 kg of fat-free mass. MRI also showed muscle growth. Fat-free mass includes water.
Araştırmacılar normal fizyolojik düzeylerin üzerine çıkan testosteronun kas boyutu ve kuvvet üzerindeki etkisini antrenmanın etkisinden nasıl ayırabilir?/How can researchers separate the effects of above-normal testosterone levels on strength and muscle size from those of training?
Dört grup vardı. Hem testosteron hem de plasebo alanların bir bölümü ağırlık çalıştı, diğerleri çalışmadı./There were four groups. Both the testosterone and placebo arms included men who trained and men who did not.
43 sağlıklı erkek rastgele gruplara ayrıldı. 40 kişi çalışmayı tamamladı. Antrenman grupları aynı programı haftada üç gün uyguladı./Researchers randomized 43 healthy men. Forty finished. The training groups followed the same lifting program three days a week.
Grafik, aynı antrenmanı yapan iki grubun sonuçlarını karşılaştırıyor. Plasebo grubunda dokuz, testosteron grubunda on bir kişi vardı./The chart compares the two groups doing the same training. Nine received placebo and eleven received testosterone.
Su altında tartım yağsız kütleyi, MR kol ve bacak kaslarının kesit alanını gösterdi. Kuvvet için bench press ve squat testleri kullanıldı./Underwater weighing estimated fat-free mass. MRI measured arm and thigh muscle cross-sections. Strength tests used the bench press and squat.
Testosteronla birlikte çalışan grupta bench press kuvveti ortalama 22 kg arttı. Bu sayı o grubun kendi başlangıcına göre değişimidir./The testosterone and training group increased bench press strength by 22 kg on average. That is a change from its own baseline.
Gruplar küçüktü. On haftalık sonuçlar kazanımın ne kadarının korunacağını veya yıllar içindeki sağlık risklerini göstermiyor./The groups were small. Ten weeks cannot establish how much of the gain persists or what happens to health over years.
Bir kas kazanımı iddiasını değerlendirirken ölçümün tüm vücudun yağsız kütlesine mi, tek bir kasın büyüklüğüne mi ait olduğuna bak./When assessing a muscle gain claim, check whether it concerns whole-body fat-free mass or the size of a particular muscle.
Antrenman yapan gruplarda ortalama yağsız kütle artışı/Mean fat-free mass gain in the training groups
Plasebo ve antrenman/Placebo and training~1.9~kg;Testosteron ve antrenman/Testosterone and training~6.1~kg
`),
registerTrial('39945117|Windfeld-Mathiasen · 2025|60639|Ortalama 11 yıl/11 years on average|5','Cardiovascular Disease in Anabolic Androgenic Steroid Users',`
Steroid kullanan erkeklerde kalp hastalıkları daha mı sık?/Was heart disease more frequent in men using steroids?
Danimarka’daki iki yayın aynı grubu izledi. Biri kalp ve damar hastalıklarını, diğeri tüm nedenlere bağlı ölümleri inceledi./Two Danish reports followed the same cohort. One examined cardiovascular disease and the other deaths from all causes.
Yaklaşık 11 yıllık takipte steroid kullandığı saptanan erkeklerde kalp krizi, ritim bozukluğu ve kalp yetersizliği daha sık görüldü. Aradaki farkın ne kadarının yalnızca steroidlerden geldiği bilinmiyor./Heart attacks, arrhythmias and heart failure were more frequent in the steroid group. The observational design cannot attribute the entire difference to one cause.
Spor salonlarında saptanan kullanım ile yıllar sonra sağlık kayıtlarına giren hastalıklar arasında ilişki var mı?/Was steroid use identified in gyms associated with diagnoses recorded over subsequent years?
Danimarka’da doping yaptırımı alan her erkek için genel nüfustan aynı yaşta 50 erkek seçildi./For each man sanctioned for steroid use in Denmark, researchers selected 50 men of the same age from the general population.
Araştırmacılar 1.189 erkeğin kayıtlarını 59.450 kontrolle karşılaştırdı. Takip ortalama 11 yıl sürdü./Researchers compared records for 1,189 men with 59,450 controls over an average of 11 years.
Ulusal kayıtlardan hastane başvuruları ve reçete bilgileri toplandı. İkinci yayın aynı grubun ölüm kayıtlarını inceledi./National registries supplied hospital and prescription data. A separate report examined deaths in the same cohort.
Araştırmacılar hastalıkların ne zaman ortaya çıktığını da hesaba kattı. Kalp krizi için düzeltilmiş tehlike oranı 3,00, %95 güven aralığı 1,67–5,39 idi./The analysis accounted for time to diagnosis. For heart attack, the adjusted hazard ratio was 3.00 with a 95% confidence interval of 1.67–5.39.
Ölüm çalışmasında 1.189 kişiden 33’ü, kontrol grubunda 59.450 kişiden 578’i hayatını kaybetti. Grafikte tüm nedenler dahil bu iki ham oran var./In the mortality study, 33 of 1,189 men died compared with 578 of 59,450 controls. The chart shows these crude proportions for all causes combined.
Grupların başka madde kullanımı ve yaşam koşulları farklı olabilir. Genel nüfus grubunda steroid kullanımı tek tek dışlanmadı./Other substance use and living conditions may have differed. Steroid exposure was not individually ruled out in population controls.
Kalp krizi için verilen göreli değerle grafikteki tüm nedenlere bağlı ölüm yüzdeleri farklı soruları yanıtlıyor. Bunlardan kişisel risk hesaplanamaz./The relative estimate for heart attack and the percentages for all deaths answer different questions. Neither gives a personal risk estimate.
Takipte hayatını kaybedenlerin oranı · tüm nedenler/Proportion who died during follow-up · all causes
Steroid grubunda/Steroid group~2.78~%;Genel nüfus kontrolünde/Population controls~0.97~%
`),
registerTrial('33550376|Smit · 2021|100|1 yıl/1 year|5','Disruption and recovery of testicular function during and after androgen abuse: the HAARLEM study',`
Testosteron normale dönünce sperm sayısı da düzelir mi?/Does sperm count recover when testosterone returns to normal?
HAARLEM araştırmasında aynı 100 erkekten alınan kan ve meni örnekleri farklı toparlanma sürelerine işaret etti./Blood and semen samples from the same 100 men in the HAARLEM study suggested different recovery timelines.
Her zaman değil. Bıraktıktan üç ay sonra çoğu erkeğin testosteronu normal aralıktaydı. Ancak toplam sperm sayısı hâlâ kullanım öncesinden ortalama 61,7 milyon düşüktü./Testosterone returned to the normal range within three months of stopping for most men. Sperm production took longer to recover and some values were still low at the final visit.
Tek bir kan tahlili üreme işlevinin ne kadar toparlandığını gösterebilir mi?/Can one blood test reveal how far reproductive function has recovered?
Kan testi dolaşımdaki hormonu, meni analizi ise toplam sperm sayısını ölçtü. Aynı kişiler farklı zamanlarda değerlendirildi./Blood tests measured circulating hormones and semen analysis measured total sperm count. The same men were examined at several points.
Araştırmacılar kendi kararıyla androjen kullanmayı planlayan 100 erkek amatör sporcuyu izledi. Kullanımı araştırmacılar başlatmadı./Researchers followed 100 male amateur athletes who had independently decided to use androgens. The study did not assign exposure.
İlk iki değerlendirme kullanımdan önce ve kullanım bittiğinde yapıldı. Diğerleri bırakıldıktan üç ay sonra ve başlangıçtan bir yıl sonraydı./Visits took place before use, at the end of use, three months after stopping and one year after starting.
Üçüncü ayda ortalama toplam sperm sayısı başlangıcın 61,7 milyon altındaydı. Aynı grubun diğer yayınlarında tansiyon, kan yağları ve yan etkiler de incelendi./Three months after stopping, mean total sperm count was 61.7 million below baseline. Other reports assessed blood pressure, blood lipids and side effects in this cohort.
Son ölçümlerde 25 kişide toplam sperm sayısı 40 milyonun altında kaldı. Kullanım sırasında büyük tansiyon ortalama 6,87 mmHg arttı, LDL yükseldi ve HDL düştü. Muayenelerde akne ve meme dokusunda büyüme de görüldü./At the final assessment 25 men had a total sperm count below 40 million. During use, systolic pressure rose by 6.87 mmHg on average, LDL rose and HDL fell. Examinations also identified acne and breast tissue enlargement.
Son ziyaret bırakmadan tam bir yıl sonra yapılmadı. Her kontrolde aynı sayıda örnek alınamadı. Tek başına sperm sayısı gebelik olasılığını belirlemez./The final visit was one year from starting, with less time since stopping. Sample counts varied by visit. Sperm count alone cannot predict pregnancy.
Çocuk sahibi olmayı planlıyorsan geçmiş steroid kullanımını ve zamanını hekimle paylaş. Grup ortalaması kişisel toparlanma takvimi vermez./If planning a family, discuss past steroid use and its timing with a clinician. A group average cannot predict individual recovery.
Son kontrolde ölçüm yapılanlar içinde düşük değerlerin oranı/Proportion below each study threshold among those tested at the final visit
Normalin altında testosteron/Below-normal testosterone~11~%;Toplam sperm sayısı 40 milyonun altında/Total sperm count below 40 million~34~%
`),
registerTrial('26362436|Kanayama · 2015|142|Kesitsel çalışma/Cross-sectional study|5','Ruptured Tendons in Anabolic-Androgenic Steroid Users: A Cross-Sectional Cohort Study',`
Tendon kopması steroid kullananlarda daha mı yaygındı?/Were tendon ruptures more common among steroid users?
142 deneyimli vücut geliştiricinin sakatlık geçmişi incelendi. Kopmaların çoğu ağırlık kaldırırken gerçekleşmemişti./Researchers reviewed injuries in 142 experienced bodybuilders. Most ruptures occurred outside weightlifting.
En az bir tendon kopması bildirenlerin oranı uzun süre steroid kullananlarda %22, hiç kullanmayanlarda %6 idi. Fark özellikle üst vücutta görüldü./At least one rupture was reported by 22% of long-term users and 6% of nonusers. The difference was most apparent in the upper body.
Spor geçmişi benzer kişilerde tendon yaralanmaları hangi bölgelerde daha sık görülüyor?/Where do tendon injuries occur more often among people with similar training backgrounds?
İki grupta da deneyimli sporcuların bulunması, ağırlık çalışanlarla hiç çalışmayanlar arasındaki farkı azalttı./Recruiting experienced lifters in both groups reduced differences related to participation in lifting.
35–55 yaşlarındaki erkeklerden 88’i yaşamı boyunca toplam en az iki yıl steroid kullandığını, 54’ü hiç kullanmadığını belirtti./Among men aged 35–55, 88 reported at least two cumulative years of use and 54 reported no use.
Araştırmacılar yaralanmanın koşullarını sordu ve çoğu vakada ameliyat kayıtlarına ulaştı./Researchers asked about injury circumstances and obtained surgical records in most cases.
Ana karşılaştırma en az bir kez tendon kopması yaşayan kişi sayısıydı. Aynı kişinin birden fazla yaralanması olabilirdi./The main comparison counted people with at least one rupture. One person could sustain several injuries.
İki grupta sırasıyla 19 ve 3 kişi kopma bildirdi. İncelenen 31 kopmanın altısı ağırlık kaldırırken oldu. Alt vücutta anlamlı grup farkı bulunmadı./Nineteen users and three nonusers reported ruptures. Six of 31 ruptures occurred while lifting. Lower-body differences were not significant.
Geçmişe dayalı bildirimler ve farklı antrenman yükleri sonucu etkileyebilir. Çalışma tendonun neden koptuğunu doğrudan ölçmedi./Recall and differences in training load may affect the result. The study did not directly measure the injury mechanism.
Grafikteki yüzde yaşam boyu bildirilen yaralanmaları kapsıyor. Tek bir antrenmandaki riski vermiyor./The percentages cover reported injuries across a lifetime. They cannot estimate the risk of one session.
En az bir tendon kopması bildirenler/Reported at least one tendon rupture
Uzun süre kullananlar/Long-term users~22~%;Hiç kullanmayanlar/Never users~6~%
`),
registerTrial('31615775|Hirschberg · 2020|48|10 hafta/10 weeks|5','Effects of moderately increased testosterone concentration on physical performance in young women: a double blind, randomised, placebo controlled study',`
Kadınlarda testosteron deneyinde hangi performans ölçüleri değişti?/Which performance measures changed in a testosterone trial in women?
Koşu, sıçrama, bisiklet ve diz açma testleri aynı sonucu vermedi./Running, jumping, cycling and knee extension tests told different stories.
10 haftada testosteron alan kadınların koşu bandında yorulana kadar koşabildikleri süre, karşılaştırma grubuna göre ortalama 15,5 saniye daha fazla uzadı. Sıçramada ve diz açma kuvvetinde belirgin değişim görülmedi./Running time to exhaustion improved more with testosterone than placebo. Jumping and knee extension strength showed no significant changes.
Kandaki testosteron artışı aerobik dayanıklılık ve kısa süreli güç testlerine aynı şekilde yansır mı?/Does a rise in blood testosterone affect endurance and short power tests in the same way?
Araştırmacılar ana ölçüm olarak koşu bandında tükenişe kadar geçen süreyi seçti. Diğer testler farklı becerileri değerlendirdi./Time to exhaustion on a treadmill was the primary outcome. Other tests assessed different abilities.
Fiziksel olarak aktif, 18–35 yaş arası 48 sağlıklı kadın çift kör deneyde rastgele testosteron veya plasebo grubuna ayrıldı./In this double-blind trial, 48 healthy active women aged 18–35 were randomized to testosterone or placebo.
Katılımcıların tümü on haftayı tamamladı. Performansla birlikte DXA taramasıyla vücut bileşimi de ölçüldü./All participants completed ten weeks. DXA scans assessed body composition alongside performance testing.
Koşu süresindeki ortalama artış iki grup arasında 15,5 saniye farklıydı. Bisiklet testindeki ortalama güç farkı istatistiksel olarak anlamlı değildi./Mean improvements in running time differed by 15.5 seconds between groups. Mean cycling power did not differ significantly.
Grafik tüm vücuttaki yağsız kütle değişimini gösteriyor. Bu artış her kuvvet ölçümünde gelişimle birlikte görülmedi./The chart shows changes in whole-body lean mass. The gain did not translate to improvements on every strength measure.
Bu kısa deney uzun vadeli yan etkileri veya farklı steroidlerin sonuçlarını değerlendiremez./This brief trial cannot evaluate long-term adverse effects or the effects of other steroids.
Koşu bandında daha uzun dayanmak, belirli bir yarış mesafesini aynı sayıda saniye daha hızlı bitirmek anlamına gelmez./Extra time to exhaustion does not translate directly into seconds saved over a race distance.
Ortalama yağsız kütle artışı/Mean lean mass gain
Testosteron/Testosterone~923~g;Plasebo/Placebo~135~g
`),
registerTrial('42981097|Petz · 2026|54|Kesitsel çalışma/Cross-sectional study|5','Anabolic Androgenic Steroid Use and Myocardial Flow Reserve Among Women',`
Kadınlarda kalbin kan akımı rezervi farklı mıydı?/Did heart blood flow reserve differ in women?
Düzenli ağırlık çalışan kadınlarda kalp kasına giden kanın ihtiyaç arttığında ne kadar artabildiği incelendi./Researchers studied how much blood flow to the heart muscle could increase in women who regularly lifted weights.
Kalp kasına giden kanın ihtiyaç anında ne kadar artabildiği üç grupta benzerdi. Ancak kullanımı bırakmış 17 kadın kendi aralarında karşılaştırıldığında daha uzun süre kullanmış olanlarda bu artış daha sınırlıydı./Group averages did not differ significantly. Among 17 former users, longer exposure was associated with lower reserve.
Erkek sporculardan elde edilen bulguların kadınlar için de geçerli olup olmadığını nasıl araştırabiliriz?/How can findings in male athletes be examined in women?
Araştırmacılar halen kullanan, bırakmış ve hiç kullanmamış kadınları karşılaştırdı. Kalp damar hastalığı öyküsü olanlar alınmadı./Researchers compared current, former and never users. Women with a history of cardiovascular disease were excluded.
Kesitsel araştırmada 20 kadın halen steroid kullanıyordu. 17 kişi bırakmıştı, 17 kişi hiç kullanmamıştı./This cross-sectional study included 20 current users, 17 former users and 17 never users.
Kalp kasının kanlanması dinlenirken ve damarların genişlemesini sağlayan bir ilaç verildiğinde görüntülendi./Imaging measured heart muscle blood flow at rest and during drug-induced vessel dilation.
Artan kan akımı dinlenme değerine bölününce akım rezervi elde edilir. Örneğin 3, akımın dinlenmedeki düzeyin üç katına çıktığını anlatır./Dividing stimulated flow by resting flow gives flow reserve. A value of 3 means flow reached three times the resting level.
Grafikteki küçük ortalama farklar istatistiksel olarak anlamlı değildi. Kullanım süresiyle ilgili bulgu yalnızca bırakmış kadınların kendi aralarındaki karşılaştırmadan geliyor./Small differences in the chart were not statistically significant. The duration finding comes from a comparison within former users alone.
Tek seferlik görüntüleme kişide zamanla neyin değiştiğini göstermez. Alt grup küçüktü./A single imaging visit cannot show changes within a person over time. The subgroup was small.
Bu çalışma kalp krizi sıklığını ölçmedi. Bu ölçümde fark çıkmaması genel kalp güvenliği hakkında yeterli bilgi vermez./This study did not count heart attacks. A similar average here cannot establish overall cardiac safety.
Kalp kasında ortalama kan akımı rezervi · oran/Mean myocardial flow reserve · ratio
Hiç kullanmayanlar/Never users~3.1;Halen kullananlar/Current users~3.3;Bırakanlar/Former users~3.1
`),
registerTrial('40759534|Fyksen · 2025|45|13–16 yıl takip/13–16 years of follow-up|5','Cardiac structure and function in anabolic-androgenic steroid users: a 16-year follow-up study',`
Steroid kullanımını bırakanlarda kalp ölçümleri nasıl değişti?/How did heart measurements change after steroid cessation?
Araştırmacılar yıllar sonra aynı sporcuların kalp görüntülerini yeniden değerlendirdi./Researchers repeated heart imaging in the same lifters years later.
Bırakanlarda kalbin kan pompalayan sol bölümünün kas kütlesi azaldı. Kalp her atışta kanın biraz daha büyük bir kısmını dışarı pompalayabildi. Devam edenlerde bu oran kontrol grubunun altında kaldı./Left ventricular mass declined and pumping function appeared to improve among former users. Function remained lower than in controls among continuing users.
Kalbin yapısı ve her atımda pompaladığı kan oranı yıllar içinde birlikte değişiyor mu?/Do heart structure and the fraction of blood pumped each beat change together over time?
Başlangıçta steroid kullanan 32 kişi ve kullanmayan 13 kuvvet sporcusu incelendi. Son kontrolde 15 kişi bırakmış, 17 kişi devam etmişti./At baseline 32 users and 13 nonusing strength athletes were assessed. At follow-up 15 had stopped and 17 continued.
Bu ileriye dönük gözlemde ortanca takip süresi ilk grupta 16, kontrol grubunda 13 yıldı./In this prospective cohort, median follow-up was 16 years for the original user group and 13 for controls.
İki değerlendirmede kalp ultrasonu ve koroner damar tomografisi kullanıldı. Kullanım bilgisi kan ve idrar testleriyle kontrol edildi./Both assessments used echocardiography and coronary CT imaging. Blood and urine tests helped verify exposure.
Sol karıncığın her kasılmada içindeki kanın ne kadarını dışarı attığı ölçüldü. Bu değere ejeksiyon fraksiyonu denir./Researchers measured the fraction of blood expelled by the left ventricle per beat, called ejection fraction.
Ortanca değişim bırakanlarda 3 yüzde puan artış, devam edenlerde 2 yüzde puan düşüştü. Grupların değişimleri arasında anlamlı fark vardı./The median change was a rise of 3 percentage points after cessation and a fall of 2 with continued use. These changes differed significantly.
Bırakma kararı rastgele verilmedi. Küçük gruplardaki başka sağlık ve yaşam tarzı farkları sonucu etkilemiş olabilir./Stopping was a personal decision. Other health and lifestyle differences in these small groups may have influenced the result.
Ölçümlerin bazılarında iyileşme görülmesi herkesin aynı ölçüde toparlanacağını göstermez./Improvements in some measurements cannot predict how fully any one person will recover.
Takip sonundaki gruplar/Groups at follow-up
Bırakanlar/Former users;Devam edenler/Continuing users;Kontrol/Controls
`),
registerTrial('32736958|Havnes · 2021|16|Bireysel görüşmeler/Interviews|5','Anabolic-androgenic steroid use among women - A qualitative study on experiences of masculinizing, gonadal and sexual effects',`
Ses değişikliği ve adet düzensizliği kadınların yaşamını nasıl etkiledi?/How did changes in voice and periods affect women’s lives?
16 kadın steroid kullanırken ve sonrasında yaşadıkları değişimleri kendi sözleriyle anlattı./Sixteen women described changes they experienced during and after steroid use.
Bazı kadınlar ses kalınlaşmasını gizlemekte zorlandıklarını, bunun sosyal ilişkilerini ve özgüvenlerini etkilediğini anlattı./Some women found a deeper voice hard to conceal and described effects on social interactions and confidence.
Bir yan etkinin günlük yaşamdaki önemini kan tahlili veya performans testi tek başına anlatabilir mi?/Can blood tests or performance measures alone capture the everyday impact of a side effect?
Görüşmelerde bedensel değişiklikler, bunlara verilen duygusal tepkiler ve çevrenin rolü ele alındı./Interviews explored physical changes, emotional responses and the role of other people.
Araştırmacılar halen steroid kullanan veya geçmişte kullanmış 16 kadınla tek tek görüştü./Researchers interviewed 16 current or former users individually.
Ortak soruların yanında katılımcılar kendi deneyimlerini ayrıntılandırabildi. Görüşmeler kaydedildi ve yazıya aktarıldı./A common set of questions left room for personal accounts. Interviews were recorded and transcribed.
Ekip anlatılarda tekrar eden konuları belirledi. Ses, kıllanma, adet görmeme ve cinsel yaşamdaki değişimler bunlar arasındaydı./The team identified recurring themes including voice changes, body hair, absent periods and changes in sexual function.
Bazı katılımcılar adetlerinin geri dönmesini toparlanma işareti sayıyordu. Araştırma bu ölçütün güvenilirliğini sınamadı./Some participants treated the return of periods as a sign of recovery. The study did not test whether that indicator was reliable.
Nitel araştırma insanların neler yaşadığını ortaya koyar. Bu görüşmelerden bir yan etkinin toplumda görülme yüzdesi hesaplanamaz./Qualitative research describes lived experiences. These interviews cannot estimate population rates of side effects.
Ses veya adet düzenindeki değişimleri değerlendirirken ne zaman başladıklarını ve kullanılan maddeleri hekimle paylaşabilirsin./When discussing changes in voice or periods with a clinician, include when they began and what substances you used.
Görüşme konuları/Interview topics
Ses ve beden değişimleri/Voice and body changes;Adet ve cinsel sağlık/Menstrual and sexual health;Sosyal yaşam/Social life
`),
registerTrial('27532478|Rasmussen · 2016|100|Kesitsel çalışma/Cross-sectional study|5','Former Abusers of Anabolic Androgenic Steroids Exhibit Decreased Testosterone Levels and Hypogonadal Symptoms Years after Cessation: A Case-Control Study',`
Steroid bıraktıktan yıllar sonra hormonlar nasıldı?/How did hormones compare years after stopping steroids?
Bırakmanın üzerinden ortalama iki buçuk yıl geçmiş erkeklerde sabah testosteronu ve belirtiler incelendi./Researchers examined morning testosterone and symptoms in men who had stopped an average of two and a half years earlier.
Bırakmalarının üzerinden ortalama iki buçuk yıl geçmiş erkeklerin yaklaşık %27’sinde testosteron çalışmanın normal kabul ettiği aralığın altındaydı. Kontrol grubunda bu sınırın altında kimse yoktu./Former users had lower median testosterone than controls. They also more often reported reduced sexual desire and depressive symptoms.
Bıraktıktan uzun süre sonra belirti yaşayan kişilerde hangi farklılıklar görülebilir?/What differences might be present well after stopping?
Araştırmada 37 aktif kullanıcı, 33 eski kullanıcı ve 30 kontrol vardı. Hepsi hobi olarak kuvvet çalışıyordu./There were 37 current users, 33 former users and 30 controls. All trained recreationally for strength.
18–50 yaş aralığındaki katılımcılardan sabah kan örnekleri alındı. Gruplar tek bir dönemde karşılaştırıldı./Participants aged 18–50 supplied morning blood samples. The comparison was cross-sectional.
Araştırmacılar yorgunluk, cinsel isteksizlik, sertleşme sorunları ve depresif belirtileri de kaydetti./Researchers recorded fatigue, reduced libido, erectile difficulties and depressive symptoms.
Grafikte eski kullanıcıların ve kontrol grubunun toplam testosteron ortancaları yer alıyor. Ölçü birimi litre başına nanomol./The chart compares median total testosterone for former users and controls, in nanomoles per liter.
Bırakmış grupta yaklaşık %27 çalışmanın alt referans sınırının altındaydı. Kontrol grubunda bu sınırın altında ölçüm yoktu./About 27% of former users fell below the study’s lower reference limit. No controls were below it.
Araştırmacılar kullanım öncesi değerleri bilmiyordu. İki buçuk yıl, grubun bırakalı geçen ortalama süresidir. Kişiler bu süre boyunca takip edilmedi./Pre-use values were unknown. Two and a half years was the average time since stopping. Participants were not followed throughout that period.
Süren belirtileri tek bir kan sonucuna göre yorumlamak yerine bir hekimle birlikte değerlendir./Discuss persistent symptoms with a clinician who can interpret them alongside blood test results.
Sabah toplam testosteronu · ortanca, litre başına nanomol/Morning total testosterone · median nanomoles per liter
Bırakmış grup/Former users~14.4;Kontrol/Controls~18.8
`),
registerTrial('10665615|Pope · 2000|56|18 hafta/18 weeks|5|paired','Effects of supraphysiologic doses of testosterone on mood and aggression in normal men: a randomized controlled trial',`
Testosteron ruh halini herkeste aynı şekilde mi etkiledi?/Did testosterone affect everyone’s mood the same way?
Grup ortalamasındaki artışın arkasında birbirinden çok farklı bireysel tepkiler vardı./Individual responses varied widely behind the rise in the group average.
Hayır. En yüksek miktarda testosteron alan 50 erkeğin 42’sinde ruh hali çok az değişti. Sekiz kişide olağandışı bir taşkınlık ve hareketlilik görüldü. Laboratuvar testinde saldırgan tepkiler de ortalama olarak arttı./Manic symptoms and aggressive responses on a laboratory task increased during testosterone exposure. Psychiatric changes were minimal for most participants but marked for some.
Normal fizyolojik aralığın üzerindeki testosteron duygudurum ve davranış ölçümlerini değiştirir mi?/Does testosterone above the usual physiological range change measures of mood and behavior?
Her katılımcı kendi kontrolü olarak değerlendirildi. Dönemlerin sırası rastgele belirlendi./Participants served as their own controls. The order of the two periods was randomized.
20–50 yaşındaki 56 erkek çalışmaya katıldı. Altışar haftalık testosteron ve plasebo dönemlerini altı haftalık ara ayırdı./Fifty-six men aged 20–50 entered the trial. A six-week break separated six-week testosterone and placebo periods.
Katılımcılar ve yakınları günlük yaşamdaki değişimleri kaydetti. Araştırmacılar ayrıca standart bir mani ölçeği kullandı./Participants and people close to them recorded everyday changes. Researchers also used a standardized mania rating scale.
Bilgisayar görevinde kışkırtmaya verilen tepkiler ölçüldü. Bu görev gerçek hayattaki şiddet olaylarını saymıyordu./A computer task measured responses to provocation. It did not count violent incidents in everyday life.
En yüksek maruziyet düzeyine ulaşan 50 kişinin 42’sinde etki sınırlı kaldı. Altısında hafif, ikisinde belirgin hipomani bulguları gözlendi./Of 50 men reaching the highest exposure level, 42 had minimal effects. Six had mild and two had marked hypomanic symptoms.
Grafik bu 50 kişinin dağılımıdır. Kısa süreli ve seçilmiş bir gruptan toplum geneli için oran çıkarılamaz./The chart describes these 50 men. A selected group observed briefly cannot establish population rates.
Ruh halinde belirgin bir değişim olursa bunu ve kullanılan maddeleri bir sağlık uzmanıyla paylaş./If you notice a marked mood change, discuss it and any substance use with a health professional.
En yüksek maruziyette değerlendirilen 50 kişide bulgular/Findings in 50 men assessed at the highest exposure
Sınırlı değişim/Minimal change~84~%;Hafif hipomani/Mild hypomania~12~%;Belirgin hipomani/Marked hypomania~4~%
`),
registerTrial('38254047|Klonteig · 2024|126|Anket ve takip/Survey and follow-up|5','Sleep pathology and use of anabolic androgen steroids among male weightlifters in Norway',`
Steroid kullanımı ve bırakma döneminde uyku nasıldı?/How did sleep vary during use and withdrawal?
Norveç’te 126 kuvvet sporcusunun uyku anketleri karşılaştırıldı. Daha küçük bir grup tekrar değerlendirildi./A Norwegian study compared sleep surveys from 126 lifters and followed a smaller group over time.
Uyku anketinde sorunlara işaret eden puanı steroid kullanmış erkeklerin %72’si, kullanmamış erkeklerin %34’ü aştı. Bırakma döneminde takip edilenler daha da kötü uyuduklarını bildirdi./Participants with a history of use reported poorer sleep. Repeated measures showed more sleep problems during withdrawal.
Uyku güçlüğü yalnızca kullanım döneminde mi görülüyor, yoksa bıraktıktan sonra da sürüyor mu?/Are sleep problems confined to active use or can they persist after stopping?
Hem geçmişte hem halen kullanan erkekler aynı ana grupta değerlendirildi. Karşılaştırma grubu da ağırlık çalışıyordu./Past and current users formed one main group. The comparison group also lifted weights.
Uzun süreli steroid kullanım öyküsü olan 68 erkekle kullanmayan 58 erkek uyku ve psikolojik sıkıntı ölçeklerini doldurdu./Sixty-eight men with a long-term history of steroid use and 58 nonusers completed sleep and psychological distress questionnaires.
Katılımcılardan 22’si yaklaşık altı ay boyunca tekrar değerlendirildi./A subgroup of 22 participants was monitored for about six months.
Pittsburgh Uyku Kalitesi İndeksi’nde daha yüksek puan daha fazla güçlüğe işaret eder. Grafikte toplam puanı beşin üzerinde olanlar gösteriliyor./Higher Pittsburgh Sleep Quality Index scores indicate more difficulty. The chart shows the proportion scoring above five.
Kullanım öyküsü olan 68 kişiden 49’u ve kontrol grubundaki 58 kişiden 20’si bu eşiği geçti./Forty-nine of 68 men with a history of use and 20 of 58 controls scored above the threshold.
Sonuçlar kişilerin bildirimlerine dayanıyor. Anketle tek başına uyku bozukluğu tanısı konulamaz./Results relied on self-report. A questionnaire alone cannot diagnose a sleep disorder.
Uyku sorunlarını görüşürken hangi dönemde başladıklarını ve gündüz işlevini nasıl etkilediklerini anlatmak yararlı olabilir./When discussing sleep problems, describe when they began and how they affect daytime function.
Uyku kalitesi puanı beşin üzerinde olanlar/Participants with a sleep quality score above five
Kullanım öyküsü/History of use~72~%;Kontrol/Controls~34~%
`),
registerTrial('19339124|Kanayama · 2009|134|Kesitsel çalışma/Cross-sectional study|5','Features of men with anabolic-androgenic steroid dependence: A comparison with nondependent AAS users and with AAS nonusers',`
Steroid bağımlılığı olan grupta başka hangi sorunlar görüldü?/What other problems accompanied steroid dependence?
Araştırmacılar kullanım geçmişine ek olarak bağımlılık ölçütlerini de değerlendirdi./Researchers assessed dependence criteria alongside history of use.
Bağımlılık ölçütlerini karşılayan erkeklerde geçmişte davranım bozukluğu ve opioidlerle ilgili sorunlar daha sık kaydedildi./Men meeting dependence criteria more frequently had a history of conduct disorder and opioid-related problems.
Steroid kullanan herkesi tek gruba koymak önemli farklılıkları gizleyebilir mi?/Could pooling everyone who has used steroids hide important differences?
Üç grup oluşturuldu. 72 erkek hiç kullanmamıştı. 42 kişi kullanmış ama bağımlılık ölçütlerini karşılamamıştı. 20 kişi geçmişte veya çalışmanın yapıldığı sırada bu ölçütleri karşılıyordu./Seventy-two men had never used steroids. Forty-two had used them without dependence and 20 met criteria for past or current dependence.
Araştırmacılar deneyimli erkek kuvvet sporcularıyla yapılandırılmış klinik görüşmeler yaptı./Researchers conducted structured clinical interviews with experienced male lifters.
O dönemdeki tanı ölçütleri anabolik steroid kullanımı için uyarlandı. Saç ve idrar testleri de incelendi./Diagnostic criteria of the time were adapted for anabolic steroids. Hair and urine tests were also examined.
Ekip, yaşam boyu psikiyatrik öyküyü ve başka maddelerle ilgili sorunları gruplar arasında karşılaştırdı./The team compared lifetime psychiatric histories and problems with other substances across groups.
Bağımlılık grubunda opioidlerle ilgili sorunlar diğer iki gruba göre daha sıktı. Hangisinin önce başladığı bu sonuçtan anlaşılamaz./Opioid-related problems were more frequent in the dependent group than in either comparison group. The finding cannot establish which came first.
Bağımlılık grubunda yalnızca 20 kişi vardı. Örneklemdeki grup büyüklükleri toplumdaki bağımlılık sıklığını göstermez./Only 20 men were in the dependent group. Group sizes do not estimate population prevalence.
Zarar gördüğün halde bırakmakta zorlanıyorsan bir hekimden destek isteyebilirsin. Görüşmede diğer maddeleri de belirtmek önemli./If you struggle to stop despite harm, a clinician can help. Mention other substances as well.
Kullanım ve bağımlılık öyküsü/History of use and dependence
Hiç kullanmamış/Never used;Bağımlılık öyküsü yok/Use without dependence;Bağımlılık öyküsü/History of dependence
`),
registerTrial('23253252|Kanayama · 2013|44|Kesitsel çalışma/Cross-sectional study|5','Cognitive deficits in long-term anabolic-androgenic steroid users',`
Uzun süreli steroid kullanımı hangi bellek testleriyle ilişkiliydi?/Which memory tests were associated with long-term steroid use?
Şekilleri tanıma, sözcükleri hatırlama ve dikkati sürdürme ayrı ayrı test edildi./Pattern recognition, verbal memory and sustained attention were tested separately.
Uzun süre steroid kullananlar şekilleri ve konumları hatırlama testlerinde daha düşük puan aldı. Kelimeleri hatırlamada, tepki hızında ve dikkati sürdürmede belirgin fark çıkmadı./Long-term users scored lower on visuospatial memory tasks. Verbal memory, response speed and sustained attention showed no clear differences.
Hatırlanan bilginin türü değişince gruplar arasındaki fark da değişiyor mu?/Do group differences depend on the type of information being remembered?
Görsel bellek desen ve konumları, sözel bellek ise kelimeleri akılda tutmayı gerektirir./Visual memory tasks involve patterns and locations, while verbal tasks involve words.
Birleşik Krallık’ta steroid kullanım öyküsü olan 31 ve hiç kullanmamış 13 erkek kuvvet sporcusu beş bilgisayar testine girdi./In the UK, 31 male lifters with a history of use and 13 nonusers completed five computer tests.
Yaşlar 29 ile 55 arasındaydı. Testi uygulayanlar kimin steroid kullandığını bilmiyordu./Participants were aged 29–55. Test administrators did not know who had used steroids.
Araştırmacılar görsel örüntüleri tanımayı, eşleştirme yoluyla öğrenmeyi, sözel belleği, tepki hızını ve dikkati değerlendirdi./Researchers assessed pattern recognition, paired-associate learning, verbal memory, reaction time and attention.
Uzun süre kullananlarla kontroller arasında desen tanıma testinde yaklaşık bir standart sapma fark vardı. Bu, test puanları arasındaki farkın büyüklüğünü ifade eder./Long-term users and controls differed by nearly one standard deviation on pattern recognition. This describes the size of the test score gap.
Kullanım öncesi testler yoktu. Araştırma kişilerin zaman içinde bellek kaybettiğini veya farkın kalıcı olduğunu gösteremez./There were no pre-use tests. This study cannot establish memory decline over time or permanence.
Tek bir görevdeki sonucu kişinin bütün zihinsel becerilerine genellememek gerekir./A score on one task cannot describe a person’s overall cognitive ability.
İncelenen alanlar/Domains assessed
Görsel ve mekânsal bellek/Visuospatial memory;Sözel bellek/Verbal memory;Hız ve dikkat/Speed and attention
`),
registerTrial('30934130|Stolz · 2019|44|Vaka serisi/Case series|5','Severe and protracted cholestasis in 44 young men taking bodybuilding supplements: assessment of genetic, clinical and chemical risk factors',`
Etiketinde steroid yazmayan ürünlerde ne bulundu?/What did testing find in products that did not list steroids?
Araştırmacılar karaciğer hasarı gelişen 44 erkeği ve ulaşabildikleri vücut geliştirme ürünlerinin içeriğini inceledi./Researchers examined 44 men with liver injury and tested available bodybuilding products.
İncelenen bazı ürünlerde etikette belirtilmeyen anabolik steroidler saptandı. Hasta grubunun tamamında sarılık vardı./Some tested products contained anabolic steroids not listed on the label. Every patient in the series had jaundice.
Vücut geliştirme ürünü sonrası görülen karaciğer hasarı nasıl seyrediyor ve etiket gerçekte ne kadar bilgi veriyor?/What course does liver injury take after bodybuilding products and how accurately do labels describe exposure?
Araştırmacılar hastaların bulgularıyla ürün analizlerini birlikte değerlendirdi. Ürün örneği olmayan durumlarda içeriğin tamamını doğrulamak mümkün değildi./Researchers considered clinical findings alongside product analyses. Contents could not be verified without a product sample.
Bir araştırma ağı, karaciğer hasarının kullandıkları vücut geliştirme ürünleriyle ilişkili olduğu düşünülen 44 erkeği değerlendirdi./A liver injury research network examined 44 men whose injury was likely linked to a bodybuilding product.
Ürün kullanımından hasarın ortaya çıkmasına kadar geçen ortanca süre 73 gündü. Bazı hastalardan karaciğer biyopsisi alındı./The median interval from product exposure to injury was 73 days. Some patients underwent liver biopsy.
Kan testleri ve doku örnekleri değerlendirildi. Hastalarda safranın akışının bozulmasıyla ilişkili bulgular görüldü. Bu duruma kolestaz denir./Blood and tissue tests helped characterize impaired bile flow, a condition called cholestasis.
Hastaların %84’ünde kaşıntı vardı ve %71’i hastaneye yatırıldı. Bu seride ölüm veya karaciğer nakli bildirilmedi./Itching occurred in 84% of patients and 71% were hospitalized. No deaths or liver transplants were reported in this series.
Araştırmaya zaten karaciğer hasarı gelişen kişiler alındı. Grafik bu ürünleri kullanan herkeste hasar olasılığını göstermez./Only people with existing liver injury were included. The chart cannot estimate injury risk among everyone taking such products.
Bir ürün sonrası sağlık sorunu yaşarsan ambalajı ve kullanım tarihlerini hekimle paylaşmak değerlendirmeye yardımcı olabilir./If symptoms follow product use, sharing the packaging and dates of use may help a clinician assess the exposure.
Karaciğer hasarı olan 44 hastada bulgular · bir kişide birden fazlası olabilir/Findings in 44 patients with liver injury · categories can overlap
Sarılık/Jaundice~100~%;Kaşıntı/Itching~84~%;Hastaneye yatış/Hospitalization~71~%
`),
registerTrial('19917783|Herlitz · 2010|10|Vaka serisi/Case series|5','Development of focal segmental glomerulosclerosis after anabolic steroid abuse',`
Böbrek biyopsilerinde hangi hasar görüldü?/What did kidney biopsies reveal?
İdrarla protein kaybeden on vücut geliştiricinin böbrek dokusu incelendi./Researchers examined kidney tissue from ten bodybuilders losing protein in urine.
Uzun süredir anabolik steroid kullanan bu on hastanın dokuzunda böbreğin süzme birimlerinin bazı bölümlerinde yara dokusu vardı./Nine of these ten patients with long-term steroid use had scarring in parts of the kidney’s filtering units.
Kas kütlesi fazla olan birinde böbrek işlevini değerlendirirken kan kreatinini dışında hangi bilgiler yararlı olabilir?/Beyond blood creatinine, what information helps assess kidney function in a muscular person?
Araştırmacılar idrardaki protein miktarını, kan testlerini ve böbrek dokusunu birlikte inceledi./Researchers combined urine protein measurements, blood tests and examination of kidney tissue.
Çalışma böbrek sorunu nedeniyle değerlendirilmiş on vücut geliştiricinin tıbbi kayıtlarını ve biyopsilerini kapsadı./The case series examined medical records and biopsies from ten bodybuilders evaluated for kidney problems.
Sekiz kişinin sonraki kayıtlarına ulaşılabildi. Bu kişilerin ortalama takip süresi 2,2 yıldı./Follow-up records were available for eight people over an average of 2.2 years.
Böbreğin küçük filtrelerine glomerül denir. Dokuz biyopsideki yara dokusu paterni fokal segmental glomerüloskleroz olarak adlandırılır./The kidney’s small filters are called glomeruli. The pattern of scarring in nine biopsies is called focal segmental glomerulosclerosis.
Takip edilenlerden birinde böbrek hastalığı son evreye ilerledi. Diğer yedisinde tedavi ve kullanımı bırakma sonrasında idrardaki protein azaldı./One person progressed to end-stage kidney disease. In seven others, urinary protein decreased after treatment and stopping steroid use.
Kontrol grubu yoktu. İlaçların, vücut kütlesinin ve diğer etkenlerin katkıları bu verilerle ayrılamaz./There was no control group. These data cannot separate the contributions of drugs, body mass and other factors.
On hastadan dokuzunda görülen bulgu, steroid kullanan her on kişiden dokuzunda böbrek hasarı geliştiği anlamına gelmez./Nine affected biopsies in this selected series cannot be extrapolated to nine in ten steroid users.
İncelenen kayıtlar/Records examined
İdrarda protein/Urine protein;Kan testleri/Blood tests;Böbrek biyopsisi/Kidney biopsy
`),
registerTrial('24030866|Hope · 2013|395|Kesitsel çalışma/Cross-sectional study|5','Prevalence of, and risk factors for, HIV, hepatitis B and C infections among men who inject image and performance enhancing drugs: a cross-sectional study',`
Enfeksiyon taramasında hangi bulgulara rastlandı?/What did screening for blood-borne infections find?
İngiltere ve Galler’de performans veya görünüm amacıyla madde enjekte eden erkekler anonim bir araştırmaya katıldı./Men in England and Wales who injected drugs for appearance or performance joined an anonymous study.
395 erkeğin %1,5’inde HIV saptandı. Bazı kişilerde hepatit B veya C virüsüyle karşılaşıldığını gösteren kan testi bulguları da vardı. Araştırma bulaşın nasıl gerçekleştiğini belirleyemedi./Researchers detected HIV and markers of hepatitis exposure. Nine percent of participants reported sharing injection equipment.
Bu hizmetlere başvuran kişilerin enfeksiyon testleri ile önceki tarama geçmişleri ne gösteriyordu?/What did infection tests and prior screening histories show among people attending these services?
Araştırma gönüllülerin yanıtlarıyla biyolojik test sonuçlarını bir arada değerlendirdi./The study paired volunteers’ survey answers with biological test results.
19 merkezde 395 erkek araştırmaya katıldı. Katılımcıların %86’sı anabolik steroid enjekte ettiğini bildirdi. Başka maddeler de kullanılıyordu./At 19 services, 395 men participated. Eighty-six percent reported injecting anabolic steroids. Other substances were also used.
Araştırmacılar ekipman paylaşımı, cinsel sağlık, önceki testler ve hepatit B aşısı hakkında sorular sordu./Researchers asked about shared equipment, sexual health, prior testing and hepatitis B vaccination.
HIV enfeksiyonu ile hepatit B ve C virüslerine karşı belirli antikorlar araştırıldı. Bu ölçümler farklı anlamlara gelir./Tests assessed HIV infection and specific antibodies to hepatitis B and C. These markers have different meanings.
Katılımcıların %1,5’inde HIV saptandı. Hepatit B çekirdek antikoru %9, hepatit C antikoru %5 oranında bulundu./HIV was detected in 1.5% of participants. Hepatitis B core antibodies were present in 9% and hepatitis C antibodies in 5%.
Çalışma bulaşın ne zaman veya hangi yolla gerçekleştiğini belirleyemez. Bu örneklem tüm spor salonu üyelerini temsil etmiyor./This study cannot identify when or how transmission occurred. The sample does not represent all gym members.
Olası bir maruziyeti ve hangi testlere gerek olduğunu bir sağlık uzmanıyla görüşebilirsin./A health professional can help assess possible exposure and appropriate testing.
Taranan göstergeler/Screening markers
HIV/HIV;Hepatit B çekirdek antikoru/Hepatitis B core antibody;Hepatit C antikoru/Hepatitis C antibody
`),
registerTrial('42246246|Ahmadinejad · 2026|1146|Uluslararası anket/International survey|5','Comparing Motivations for Anabolic-Androgenic Steroid Use Among an International Sample of Men',`
Steroid kullanma nedenleri yaşa göre değişiyor mu?/Do reasons for steroid use vary with age?
Uluslararası ankette performans, görünüm ve hormon tedavisi gibi farklı gerekçeler bildirildi./An international survey recorded reasons ranging from performance and appearance to hormone therapy.
İki yaş grubunun yanıtları büyük ölçüde benzerdi. Genç görünümü koruma veya yeniden kazanma isteği 40 yaş ve üzerinde daha sık bildirildi./Answers were largely similar across age groups. Maintaining or regaining a youthful appearance was more frequently reported from age 40 onward.
Anabolik steroid kullandığını söyleyen kişiler aynı amaçları mı taşıyor?/Do people reporting anabolic steroid use share the same goals?
Araştırmacılar 40 yaş altındaki erkeklerin yanıtlarını 40 yaş ve üzerindekilerle karşılaştırdı./Researchers compared men younger than 40 with those aged 40 and older.
2024 Küresel Madde Anketi’nde son 12 ay içinde kullanım bildiren 1.146 erkeğin yanıtları incelendi./The analysis included 1,146 men in the 2024 Global Drug Survey who reported use during the preceding 12 months.
Katılımcılar çevrim içi ankete kendi istekleriyle katıldı. Araştırmacılar seçilen nedenlerin yaşa göre dağılımını inceledi./Participants volunteered for an online survey. Researchers examined how reported reasons varied by age.
Sonuçlar kişilerin bildirdiği amaçları yansıtıyor. Performans artışı veya tedavi başarısı ölçülmedi./The survey measured stated goals. It did not test performance gains or treatment success.
Grafikte tüm örneklemde öne çıkan üç neden var. Yaş grupları arasında anlamlı fark çıkan tek gerekçe genç görünümle ilgiliydi./The chart shows three prominent reasons across the full sample. Youthful appearance was the only motive that differed significantly by age.
Gönüllü bir anket kullanımın toplumdaki yaygınlığını göstermez. Hormon tedavisi yanıtı klinik tanıyı doğrulamaz./A volunteer survey cannot estimate population prevalence. Reporting hormone replacement does not verify a clinical diagnosis.
Bir kullanım oranına bakarken araştırmanın tedavi ve performans amaçlı kullanımı nasıl ayırdığına dikkat et./When reading prevalence figures, check how the study distinguishes treatment from performance use.
Ankette bildirilen başlıca gerekçeler · tüm yaşlar/Selected reasons reported in the survey · all ages
Performans/Performance~18.9~%;Fiziksel görünüm/Appearance~18.3~%;Hormon replasman tedavisi/Hormone replacement therapy~16.9~%
`),
registerTrial('8918852|Goldberg · 1996|1506|9–12 ay takip/9–12 months of follow-up|5','Effects of a multidimensional anabolic steroid prevention intervention. The Adolescents Training and Learning to Avoid Steroids (ATLAS) Program',`
Takım eğitimi gençlerin steroid kullanma niyetini değiştirdi mi?/Did team education affect young athletes’ intentions to use steroids?
31 lise takımında antrenörler ve öğrenciler steroidlerle ilgili baskılara nasıl yanıt verebileceklerini çalıştı./Coaches and students in a study of 31 high school teams practiced how to respond to pressure around steroids.
Eğitimden 9 veya 12 ay sonra öğrenciler steroid kullanmayı daha az düşündüklerini ve kendilerine teklif edildiğinde daha kolay hayır diyebildiklerini söyledi. Araştırma gerçek kullanımın aynı ölçüde azaldığını göstermiyor./At follow-up, students in ATLAS reported less intention to use steroids and better refusal skills.
Bilgi vermenin yanında takım arkadaşlarıyla pratik yapmak gençlerin kararlarını etkileyebilir mi?/Could practicing with teammates alongside receiving information influence young athletes’ decisions?
Eğitim programına katılan okulların oyuncuları kontrol okullarındaki oyuncularla karşılaştırıldı./Players at participating schools were compared with players at control schools.
ABD’deki bu randomize araştırmada Amerikan futbolu oynayan 702 öğrenci eğitim grubunda, 804 öğrenci kontrol grubundaydı./This randomized US study included 702 high school football players in intervention schools and 804 in control schools.
Yedi sınıf oturumunda beslenme, kuvvet çalışması, reklam mesajları ve teklifleri reddetme ele alındı. Buna yedi spor salonu oturumu eklendi./Seven classroom sessions covered nutrition, strength training, advertising and refusing offers. Seven weight-room sessions complemented them.
Öğrenciler program öncesi, bitiminde ve 9 veya 12 ay sonraki takipte bilgi, tutum ve kullanım niyetiyle ilgili soruları yanıtladı./Students answered questions about knowledge, attitudes and intentions before the program, afterward and at nine or twelve months.
Eğitim alanlar steroidleri öven medya mesajlarına daha az inandıklarını ve kuvvet antrenmanında kendilerine daha çok güvendiklerini bildirdi./Students receiving the program reported less belief in promotional messages and greater confidence in strength training.
Niyetteki azalma gerçek kullanımda aynı oranda düşüş olduğunu göstermez. Araştırma belirli bir bölgedeki lise takımlarında yapıldı./Lower intentions do not establish an equivalent reduction in actual use. Teams came from one region.
Koçlar için somut bir örnek, sporcuların istemedikleri bir teklife nasıl yanıt vereceklerini güvenli bir ortamda prova etmeleridir./One practical example for coaches is to let athletes rehearse declining an unwanted offer in a supportive setting.
Okullara göre karşılaştırma/Comparison by school
ATLAS eğitimi/ATLAS program;Kontrol okulları/Control schools
`),
)
