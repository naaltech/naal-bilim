# Nevzat Ayaz Anadolu Lisesi Bilim Kulübü

Nevzat Ayaz Anadolu Lisesi Bilim Kulübü'nün resmi web sitesi: [bilim.naal.org.tr](https://bilim.naal.org.tr)

## Kurulum

```bash
# Ortam değişkenlerini hazırla
cp .env.example .env

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## Teknolojiler

- Astro
- TypeScript
- Tailwind CSS
- Supabase

## Proje Yapısı

- `/src/pages` - Sayfa rotaları
- `/src/components` - Astro bileşenleri
- `/src/layouts` - Sayfa iskeleti ve SEO etiketleri
- `/src/lib` - Supabase bağlantısı ve yardımcı fonksiyonlar
- `/public` - Statik dosyalar ve Naal Bilim dergisinden alınan çizimler

## Lisans

Sitenin ve etkileşimli simülasyonların kaynak kodu [GNU GPLv3](LICENSE) ile lisanslanmıştır.

### Sanal Laboratuvar

Nevzat Ayaz Anadolu Lisesi Bilim Kulübü’nün Sanal Laboratuvar için hazırladığı özgün 3B modeller, görseller, önizlemeler ve eğitim metinleri [Creative Commons Atıf 4.0 Uluslararası (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/deed.tr) ile lisanslanmıştır. Bu içerikleri ticari amaçlar dâhil kullanabilir, uyarlayabilir ve paylaşabilirsiniz.

Paylaşırken NAAL Bilim’e atıf yapın, mümkün olduğunda model bağlantısını ekleyin, lisans bağlantısını ve önceki atıfları koruyun. İçeriği değiştirdiyseniz bunu belirtin. Her modelin **Kullanım ve kaynaklar** menüsündeki **Atfı kopyala** düğmesi ilgili metni verir.

> [Nöron ve sinaps](https://bilim.naal.org.tr/laboratuvar/noron) — Nevzat Ayaz Anadolu Lisesi Bilim Kulübü (NAAL Bilim), Sanal Laboratuvar · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

Kitap çizimleri, bunlardan uyarlanan bölümler ve üçüncü taraf verileri bu lisansın kapsamı dışındadır. İlgili kaynakların kendi koşulları geçerlidir.

- Beyin ve göz modellerinde [FreeSurfer fsaverage](https://www.templateflow.org/templates/fsaverage/) verilerinin değiştirilmiş sürümleri kullanılır. Bu verileri dağıtırken [FreeSurfer lisans metnini ve bildirimini](public/beyin/FreeSurfer.txt) ekleyin.
- [BodyParts3D, © The Database Center for Life Science licensed under CC Attribution 4.0 International](https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html) ve [Kristen Browne ve Heidi Schlehlein, HuBMAP, 3D Reference Organ for Lung, Male v1.2 (2022)](https://doi.org/10.48539/HBM787.FWXN.723) kaynaklarından seçilen yüzeyler sadeleştirildi, yeniden ölçeklendi ve renklendirildi. Her iki kaynağın da lisansı [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)’dır.
- Moleküler yapı verilerinin [RCSB PDB](https://www.rcsb.org/pages/policies) kayıtları ilgili modellerin kaynaklarında belirtilir.
