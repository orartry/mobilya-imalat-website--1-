# Linea Mobilya — Modern Mobilya İmalat Web Sitesi

Bu proje, mobilya imalat ve proje sektörüne özel hazırlanmış, tamamen mobil uyumlu (responsive), modern ve hızlı bir kurumsal web sitesidir. Ekstra kurulum veya framework gerektirmez; doğrudan **GitHub Pages** üzerinde yayınlanabilir.

## Dosya Yapısı
- `index.html` — Tüm sayfa yapısı ve bölümler (Hero, Hakkımızda, Koleksiyonlar, Üretim Süreci, İletişim, Ürün Detay Modalı)
- `style.css` — Modern tipografi, sıcak ahşap/antrasit renk paleti ve responsive tasarım
- `script.js` — Mobil menü, kategori filtreleme, ürün detay modalı ve teklif formu etkileşimleri

## GitHub Pages ile Yayınlama Adımları
1. GitHub'da yeni bir repository (ör. `mobilya-imalat-sitesi`) oluşturun.
2. Bu ZIP dosyasını çıkartıp içindeki `index.html`, `style.css`, `script.js` ve `README.md` dosyalarını repository'ye yükleyin.
3. Repository içinde **Settings > Pages** bölümüne gidin.
4. **Source** kısmından `Deploy from a branch`, branch olarak `main` ve klasör olarak `/ (root)` seçip **Save** deyin.
5. Birkaç dakika içinde siteniz `https://kullaniciadiniz.github.io/mobilya-imalat-sitesi/` adresinde yayına girer.

## Özelleştirme
- Marka adı, adres, telefon ve e-posta bilgilerini `index.html` içinde güncelleyebilirsiniz.
- Teklif formundan gerçek mesaj almak için `script.js` içindeki form gönderimini **Formspree** veya **Google Apps Script** URL'sine bağlayabilirsiniz.
