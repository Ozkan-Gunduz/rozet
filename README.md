<div align="center">

<a href="https://rozet.dev"><img src="https://rozet.dev/b/rozet/.dev?c=e30a17,1f2937&scale=2" alt="ROZET .DEV" height="70"></a>

### Rozetini tak, her şey güzelleşsin.
*Badges for badges' sake.*

<img src="https://rozet.dev/badges/ataturkun-izindeyiz.svg" alt="Atatürk'ün İzindeyiz" height="35">
<img src="https://rozet.dev/badges/nuxt-ile-yapildi.svg" alt="Nuxt ile yapıldı" height="35">
<img src="https://rozet.dev/badges/cloudflare-ile-yapildi.svg" alt="Cloudflare ile yapıldı" height="35">
<img src="https://rozet.dev/badges/sonsuz-mutluluk.svg" alt="∞ Mutluluk" height="35">

**[rozet.dev](https://rozet.dev)** · [Oluşturucu](https://rozet.dev/generator) · [Koleksiyon](https://rozet.dev/badges) · [API](https://rozet.dev/api)

[Türkçe](#türkçe) · [English](#english)

</div>

---

<div align="center">

<img src="https://rozet.dev/badges/boyoz-yerken-yapildi.svg" alt="Boyoz yerken yapıldı" height="35">
<img src="https://rozet.dev/badges/izmirde-uretilmistir.svg" alt="İzmir'de üretilmiştir" height="35">
<img src="https://rozet.dev/badges/bende-calisiyordu.svg" alt="Bende çalışıyordu" height="35">
<img src="https://rozet.dev/badges/prodda-test-edildi.svg" alt="Prod'da test edildi" height="35">
<img src="https://rozet.dev/badges/cuma-1759da-deploy-edildi.svg" alt="Cuma 17:59'da deploy edildi" height="35">
<img src="https://rozet.dev/badges/made-with-spring-boot.svg" alt="Made with Spring Boot" height="35">
<img src="https://rozet.dev/badges/made-with-kotlin.svg" alt="Made with Kotlin" height="35">
<img src="https://rozet.dev/badges/infinite-fun.svg" alt="∞ Fun" height="35">

</div>

---

## Türkçe

**Rozet**, README'lerin için SVG rozetler üretir. Görsel oluşturucuda tasarla, koleksiyondan seç ya da tek bir URL yaz. Hesap yok, veritabanı yok, takip yok.

### Neden Rozet?

- **Türkçe doğru büyür.** `kod inceleme` → `KOD İNCELEME`, `ışık` → `IŞIK`. İngilizce metin ve marka adları (`Spring Boot`, `GitHub`) için İngilizce kurallar.
- **Her yerde aynı görünür.** Yazılar font yerine çizgi olarak çizilir: GitHub, Confluence, Outlook imzası, Teams ya da PNG; fark etmez.
- **Hazır koleksiyon.** Yüzlerce rozet; Türkçe yazılımcı klasikleri ve 48 teknoloji için *Made with X* / *X ile yapıldı* serisi. Renklerini kartın üstünde değiştir ya da oluşturucuda kendi rozetini türet.
- **PNG indir.** SVG kabul etmeyen yerler için tek tık.
- **Kısa URL.** Rozetin adresi okunabilir kalır.

### Hızlı başlangıç

URL'deki her parça bir panel, `_` boşluk demek:

```markdown
![Kod inceleme bekliyor](https://rozet.dev/b/kod/inceleme_bekliyor?c=1f2937,e30a17)
```

![Kod inceleme bekliyor](https://rozet.dev/b/kod/inceleme_bekliyor?c=1f2937,e30a17)

| Parametre | Ne yapar | Örnek |
| --- | --- | --- |
| `c` | Panel arka plan renkleri | `c=1f2937,e30a17` |
| `t` | Panel yazı renkleri | `t=,ffd700` |
| `i` | Panel ikonları ([Simple Icons](https://simpleicons.org)) | `i=,cloudflare` |
| `lang` | Büyük harf kuralları: `tr` (varsayılan) ya da `en` | `lang=en` |

Boş bırakılan değer varsayılanı kullanır. Tüm seçenekler [API sayfasında](https://rozet.dev/api).

### Dinamik rozetler

Değeri canlı gelen rozetler; 10 dakikada bir yenilenir:

```markdown
![Maven Central](https://rozet.dev/d/maven/org.springframework.boot/spring-boot)
![CI](https://rozet.dev/d/ci/Ozkan-Gunduz/rozet?workflow=ci.yml)
```

`workflow` ve `branch` isteğe bağlı; `label` sol paneldeki yazıyı değiştirir. Kısa URL parametrelerinin hepsi burada da çalışır.

### Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build    # Cloudflare Workers için derleme
```

Nuxt 4 ile yazıldı, Cloudflare Workers üzerinde çalışır. Rozet eklemek ve katkı vermek için [CONTRIBUTING.md](CONTRIBUTING.md), güvenlik bildirimleri için [SECURITY.md](SECURITY.md).

---

## English

**Rozet** makes SVG badges for your READMEs. Design one in the visual generator, pick one from the collection, or just write a URL. No accounts, no database, no tracking.

### Why Rozet?

- **Casing that knows its languages.** Turkish text gets Turkish capitals (`ışık` → `IŞIK`), English text and brand names (`Spring Boot`, `GitHub`) get English ones.
- **Looks the same everywhere.** Text is drawn as outlines, not fonts: GitHub, Confluence, Outlook signatures, Teams or a PNG.
- **A ready-made collection.** Hundreds of badges, including a *Made with X* series for 48 technologies. Recolour any of them right on the card, or open it in the generator and make it your own.
- **PNG download.** One click for places that don't take SVG.
- **Short URLs.** Badge links you can actually read.

### Quick start

Each path segment is a panel, `_` is a space:

```markdown
![Code review pending](https://rozet.dev/b/code/review_pending?c=1f2937,e30a17&lang=en)
```

![Code review pending](https://rozet.dev/b/code/review_pending?c=1f2937,e30a17&lang=en)

| Parameter | What it does | Example |
| --- | --- | --- |
| `c` | Panel background colours | `c=1f2937,e30a17` |
| `t` | Panel text colours | `t=,ffd700` |
| `i` | Panel icons ([Simple Icons](https://simpleicons.org)) | `i=,cloudflare` |
| `lang` | Casing rules: `tr` (default) or `en` | `lang=en` |

An empty value keeps the default. Every option is on the [API page](https://rozet.dev/en/api).

### Dynamic badges

Badges with live values, refreshed every 10 minutes:

```markdown
![Maven Central](https://rozet.dev/d/maven/org.springframework.boot/spring-boot?lang=en)
![CI](https://rozet.dev/d/ci/Ozkan-Gunduz/rozet?workflow=ci.yml&lang=en)
```

`workflow` and `branch` are optional; `label` renames the left panel. Every short URL parameter works here too.

### Development

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build    # build for Cloudflare Workers
```

Built with Nuxt 4, running on Cloudflare Workers. See [CONTRIBUTING.md](CONTRIBUTING.md) to add badges or contribute, and [SECURITY.md](SECURITY.md) to report a vulnerability.

---

## Teşekkür · Thanks

Rozet, 2026'nın sonunda kapanan ve kaynak kodunu MIT lisansıyla açan [For the Badge](https://github.com/forthebadge/for-the-badge) projesinden türetildi. On yılı aşkın rozet keyfi için teşekkürler.

Rozet is a fork of [For the Badge](https://github.com/forthebadge/for-the-badge), which shut down at the end of 2026 and open-sourced its code under the MIT licence. Thanks for more than a decade of badges.

<div align="center">

<sub>MIT · Rozet katkıcıları · Made in İzmir</sub>

</div>
