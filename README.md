# Nazlı & Fatih — Nişan Davetiyesi (Video referanslı sürüm)

Bu sürüm, yüklenen Reels videosundan çıkarılan gerçek görsel kareleri temel alır.
- `public/cover-art.jpg`: videodaki bordo kadife, dantel ve mühürlü kapak karesi.
- `public/envelope-art.png`: videodaki çiçekli, bordo zarflı davetiye kompozisyonu.

Eski çift isimleri ve tarih görsel üzerinde kapatılarak Nazlı & Fatih ve 10.03.2027 metinleri HTML katmanı olarak eklenmiştir.

## Çalıştırma
Node.js 18.17+:
```bash
npm install
npm run dev
```
http://localhost:3000

## Vercel
Projeyi GitHub'a yükleyin, Vercel'de Add New → Project ile depoyu içe aktarın ve Deploy'a basın.

## Düzenlenecek bilgi
- Saat şu an geri sayım için örnek olarak 19:00 kabul edilmiştir (`app/page.tsx` içindeki `EVENT_DATE`).
- Mekân metni “Bizim Evimiz / Ordu” olarak girilmiştir.
- RSVP yanıtı veritabanına kaydedilmez; ziyaretçinin WhatsApp mesajı olarak hazırlanır.
- Açık adres paylaşılmadığı için harita/yol tarifi eklenmemiştir.
