# Rozet'e katkı

Katkın için teşekkürler! Hata bildirimi, rozet önerisi ve kod katkısı memnuniyetle karşılanır.

## Hata ve öneriler

- Önce [issue'lara](https://github.com/Ozkan-Gunduz/rozet/issues) bakıp aynı konunun açılmadığından emin ol.
- Rozetle ilgili bir sorunsa, sorunlu rozetin `/api/badges/generate?...` adresini ekle.
- Güvenlik açıklarını herkese açık issue olarak değil, GitHub'ın gizli bildirim formuyla ilet.

## Geliştirme ortamı

Node.js 24.15 veya üzeri gerekir (npm ile gelir).

```bash
npm install
npm run dev      # http://localhost:3000
npm test     # Vitest
npm run build    # üretim derlemesi (Cloudflare Workers)
```

## Arayüz metinleri

Sitedeki tüm metinler `i18n/locales/tr.json` ve `i18n/locales/en.json` dosyalarında. Yeni bir metin eklerken iki dosyaya da aynı anahtarı ekle; şablonda `{{ $t('anahtar') }}`, script içinde `const { t } = useI18n()` ile kullan.

## Yeni hazır rozet eklemek

**Rozet koleksiyonu:** `data/tr-badges.json` (Türkçe rozetler) ya da `data/made-with.json` (Made with / ile yapıldı serisi) dosyasına bir satır ekle (dosya adı, görünen ad, küçük harfli panel metinleri, renkler), sonra rozetleri yeniden üret:

```bash
pip install fonttools
python3 scripts/build-badges.py --roboto "Roboto[wdth,wght].ttf" --montserrat "Montserrat[wght].ttf"
```

Fontlar Google Fonts'tan (Roboto ve Montserrat, değişken font dosyaları). Bir rozetin başına `data/icons/` içindeki bir ikonu koymak için satıra `"icon": "dosya-adı"` ekle (ör. `ataturk-imza`). Logo kendi renkleriyle çizilsin istersen `"iconColors": "original"` da ekle (ör. `turkishc`); koleksiyonda renk değiştirince logo olduğu gibi kalır. Metinler SVG yoluna çevrildiği için rozetler her yerde aynı görünür.

**Dinamik rozetlerin font çizgileri:** `/b/...` ve `/api/badges/generate` rozetleri metni `server/data/fontOutlines.ts` içindeki Roboto/Montserrat çizgileriyle çizer (Outlook, Teams, Confluence ve PNG çıktısında aynı görünsün diye). Desteklenen karakterleri ya da ağırlıkları değiştirirsen dosyayı yeniden üret:

```bash
python3 scripts/build-font-outlines.py --roboto "Roboto[wdth,wght].ttf" --montserrat "Montserrat[wght].ttf"
```

**İkonlar:** Simple Icons sunucu koduna gömülmez. `npm run build` (ve `npm run dev`) öncesinde `scripts/generate-icon-assets.ts` ikonları `public/icons/` altına statik dosya olarak yazar; bu klasör git'e girmez.

**Diğer rozetler:** SVG dosyasını `public/badges/` içine koy. Her iki durumda da `npm run build` sırasında `server/data/badges-manifest.ts` kendiliğinden güncellenir.

## Kod katkısı

1. Repo'yu forkla ve yeni bir branch aç.
2. Değişikliği yap, `npm test` ile testlerin geçtiğini kontrol et.
3. Ne değiştiğini ve nedenini anlatan bir pull request aç.

Lütfen [davranış kurallarına](CODE_OF_CONDUCT.md) uy.

## Dinamik rozetler ve GitHub token'ı

`/d/ci/...` rozetleri GitHub API'yi kullanır. Token olmadan GitHub IP başına saatte 60 istek tanır; Cloudflare'in paylaşılan IP'lerinde bu hemen dolar. Canlıda Worker'a `GITHUB_TOKEN` adında bir secret eklenir (hiçbir izni olmayan, yalnızca herkese açık verileri okuyan bir fine-grained token yeterli):

```bash
npx wrangler secret put GITHUB_TOKEN
```

Yerelde `GITHUB_TOKEN` ortam değişkeni kullanılır; yoksa rozetler yine çalışır, yalnızca sınır düşüktür. Maven Central için token gerekmez.
