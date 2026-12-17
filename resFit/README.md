# FORMA

Türkçe ve İngilizce egzersiz kütüphanesi, antrenman programları ve spor araştırmaları.

- 16 kategoride 160 hareket, harekete özgü görseller ve form animasyonları
- Üç seviye ve bölge önceliklerine göre 27 antrenman programı
- Kaynak bağlantıları ve karşılaştırmalarla 301 araştırma
- Hipertrofi için 50, antrenman teknikleri için 40, protein ve beslenme için 50, powerlifting için 40 ve kreatin-supplementler için 50 yeni yayın ile alt konu filtreleri
- Steroidler filtresinde 21 yayından derlenen 18 araştırma yazısı
- Egzersiz ve program kaydetme, dil seçimi ve kafein zamanlama hesaplayıcısı

## Windows ve yerel Git

ZIP dosyasını boş bir klasöre çıkar. Baslat.cmd dosyasına çift tıkla veya index.html dosyasını aç. Uygulama internet sunucusu olmadan çalışır. Araştırmaların dış bağlantıları için internet gerekir.

Bu paket main dalında, uzak bağlantısı ve commit geçmişi olmayan bir Git deposu içerir. Dosyalar ilk commit için hazırlanmıştır. İlk commit için kendi Git kimliğini kontrol ettikten sonra proje klasöründe Git Bash ile aşağıdaki komutları kullanabilirsin.

```sh
git status
git config user.name
git config user.email
git commit -m "FORMA ilk sürüm"
```

## Çalıştırma

Arşivi çıkardıktan sonra proje klasöründeki `index.html` dosyasını tarayıcıda aç. Yerel sunucu kullanmak için Python 3 ile proje dizininde şu komutu çalıştırabilirsin.

```sh
python -m http.server 8080 --bind 127.0.0.1
```

Tarayıcıda [FORMA](http://127.0.0.1:8080/) sayfasını aç. Uygulama için derleme, paket kurulumu, veritabanı veya API anahtarı gerekmez.

## Klasörler

| Yol | İçerik |
| --- | --- |
| `index.html` | Sayfa yapısı ve betiklerin yüklenme sırası |
| `css/` | Temel stil, mobil düzen, animasyon, program ve araştırma stilleri |
| `js/data.js`, `js/library.js` | Hareket verileri ve açıklamalar |
| `js/atlas.js`, `js/motion.js` | Kas haritası ve animasyonlar |
| `js/science.js`, `js/programs.js` | Kaynaklar, puanlar, programlar ve görsel eşlemeleri |
| `js/trials.js`, `js/reading.js`, `js/training.js`, `js/caffeine.js`, `js/studies.js` | Araştırma verileri, okuma sayfaları ve kafein hesaplayıcısı |
| `js/steroids.js` | Anabolik androjenik steroid araştırmaları ve aynı katılımcı grubundan çıkan ek yayınlar |
| `js/briefs.js`, `js/hypertrophy.js`, `js/techniques.js`, `js/nutrition.js`, `js/powerlifting.js`, `js/supplements.js` | Hipertrofi, antrenman teknikleri, beslenme, powerlifting ve supplement özetleri, kavram açıklamaları, alt konular ve ilgili yayınlar |
| `js/ui.js` | Arayüz, dil seçimi ve filtreler |
| `assets/images/` | Bölge görseli ve 22 egzersiz görsel tablosu |
| `tests/check.mjs` | İçerik ve yerel dosya kontrolleri |

## Geliştirme

Betikler ortak değişkenler kullanır. Yüklenme sırasını koru. Görsel tablolarındaki kareler `js/programs.js` içindeki `photoSheets` dizisinde soldan sağa ve yukarıdan aşağıya hareket numaralarıyla eşleştirilir.

Node.js 18 veya daha yeni bir sürümle proje kökünde kontrolleri çalıştır.

```sh
node tests/check.mjs
```

## Yayınlama ve veriler

Statik bir sunucuya `index.html`, `css/`, `js/` ve `assets/` dizinlerini aynı düzenle kopyala. GitHub Pages için yayın kaynağı olarak `main` dalının kök dizini seçilebilir.

Dil ve kayıtlar tarayıcının yerel depolamasında tutulur. Farklı bir alan adına geçildiğinde önceki kayıtlar otomatik taşınmaz. Görseller örnek pozlardır. Bilimsel çalışmaların kaynaklarına ilgili sayfalardan ulaşılabilir.
