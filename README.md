# Flight Planner - MSFS 2024 Rota Planlayıcı

Microsoft Flight Simulator 2024 için geliştirilmiş kapsamlı bir rota planlama ve uçuş hesaplama web uygulaması.

## ✈️ Özellikler

### 🎯 Temel Özellikler
- **Kalkış/Varış Havaalanı Seçimi**: 
  - ICAO, IATA kodları veya isim ile havaalanı arama
  - **Şehir ismi yazıldığında otomatik doldurma** ✨
  - **Haritadan havaalanı seçimi** 🗺️
- **Rota Planlama**: İki nokta arası rota hesaplama
- **Mesafe Hesaplama**: Haversine formülü ile hassas mesafe hesaplama (deniz mili)
- **Waypoint Yönetimi**: İsteğe bağlı waypoint ekleme, düzenleme ve silme
- **Yakıt Tahmini**: Uçuş süresine göre yakıt tüketimi hesaplama
- **Süre Tahmini**: Mesafe ve hıza göre uçuş süresi hesaplama
- **İnteraktif Harita**: Tüm havaalanlarını görselleştirme ve haritadan seçim

### 📊 Detaylı Bilgiler
- Her rota segmenti için mesafe ve bearing (yön açısı) bilgisi
- Toplam mesafe, süre ve yakıt özeti
- Özelleştirilebilir uçuş parametreleri (hız, yakıt tüketimi)

## 🚀 Kurulum

```bash
# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Uygulama [http://localhost:3000](http://localhost:3000) adresinde çalışacaktır.

## 🛠️ Teknolojiler

- **Next.js 16** - React framework
- **TypeScript** - Tip güvenliği
- **Tailwind CSS** - Modern UI tasarımı
- **Lucide React** - İkon kütüphanesi
- **Leaflet & React-Leaflet** - İnteraktif harita görselleştirme

## 📝 Kullanım

1. **Kalkış Havaalanı Seçin**: 
   - Arama kutusuna ICAO/IATA kodu, havaalanı ismi veya **şehir ismi** yazın
   - Şehir ismi yazdığınızda (örn: "Istanbul", "London") otomatik olarak havaalanı seçilir
   - "Haritadan Seç" butonuna tıklayarak haritadan seçim yapabilirsiniz
2. **Varış Havaalanı Seçin**: Aynı şekilde varış havaalanını seçin
3. **Haritadan Seçim**: Harita modalında tüm havaalanları görüntülenir, marker'lara tıklayarak seçim yapabilirsiniz
4. **Waypoint Ekleyin (İsteğe Bağlı)**: Rota üzerinde waypoint ekleyebilirsiniz
5. **Ayarları Düzenleyin**: Ortalama hız ve yakıt tüketim oranını ayarlayın
6. **Sonuçları Görüntüleyin**: Sağ panelde detaylı rota bilgilerini görüntüleyin

## 🎨 Özellikler Detayı

### Havaalanı Arama
- ICAO kodları (örn: LTBA, EGLL)
- IATA kodları (örn: IST, LHR)
- Havaalanı isimleri
- Şehir ve ülke isimleri

### Hesaplamalar
- **Mesafe**: Haversine formülü ile deniz mili (NM) cinsinden
- **Bearing**: Her segment için yön açısı (0-360°)
- **Süre**: Mesafe ve hıza göre dakika cinsinden
- **Yakıt**: Süre ve tüketim oranına göre galon cinsinden

## 📦 Proje Yapısı

```
flight-planner/
├── app/
│   ├── components/          # React bileşenleri
│   │   ├── AirportSearch.tsx
│   │   ├── WaypointManager.tsx
│   │   ├── RouteDetails.tsx
│   │   └── FlightSettings.tsx
│   ├── lib/                 # Yardımcı fonksiyonlar
│   │   ├── airports.ts      # Havaalanı veritabanı
│   │   └── calculations.ts  # Hesaplama fonksiyonları
│   ├── types/               # TypeScript tip tanımları
│   │   └── index.ts
│   ├── page.tsx             # Ana sayfa
│   └── layout.tsx           # Layout bileşeni
└── package.json
```

## 🔮 Gelecek Özellikler

- [x] Harita görselleştirme (Leaflet entegrasyonu) ✅
- [x] Şehir ismi ile otomatik doldurma ✅
- [ ] Gerçek zamanlı hava durumu bilgileri
- [ ] Uçuş planı dışa aktarma (PDF, JSON)
- [ ] Daha fazla havaalanı verisi
- [ ] Uçuş geçmişi kaydetme
- [ ] Farklı uçak tipleri için önceden tanımlı ayarlar

## 📄 Lisans

Bu proje eğitim ve kişisel kullanım amaçlıdır.

## 🤝 Katkıda Bulunma

Önerileriniz ve geri bildirimleriniz için issue açabilirsiniz!

---

**Not**: Bu uygulama Microsoft Flight Simulator 2024 için eğitim ve planlama amaçlıdır. Gerçek uçuş planlaması için lisanslı havacılık yazılımları kullanılmalıdır.
