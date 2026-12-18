# Rozet

![Rozet](https://rozet.dev/api/badges/generate?primaryLabel=%C3%A7ay%20ile&secondaryLabel=derlendi&primaryBGColor=%23E30A17&secondaryBGColor=%231F2937)

**README rozetleri, Türkçe.** Projen için SVG rozetler oluştur: görsel oluşturucuyla tasarla ya da tek bir URL ile API'den üret.

- **Türkçe karakterler doğru:** `çay ile` → `ÇAY İLE`. İngilizce metinler için `lang=en`.
- **Hesap yok, veritabanı yok:** rozetler adresteki parametrelerden anında üretilir ve uzun süre önbelleğe alınır.
- **İki dilli:** Türkçe (`rozet.dev`) ve İngilizce (`rozet.dev/en`).
- **Açık kaynak:** MIT lisanslı.

## Kullanım

```markdown
![Rozet](https://rozet.dev/api/badges/generate?primaryLabel=çay%20ile&secondaryLabel=derlendi)
```

Tüm parametreler için sitedeki [API dokümanına](https://rozet.dev/api) bak.

## Geliştirme

```bash
npm install
npm run dev      # http://localhost:3000
npm test
npm run build    # Cloudflare Workers için derleme
```

## Yayına alma

```bash
npx wrangler login   # ilk seferde, tarayıcıdan Cloudflare hesabına bağlanır
npm run deploy       # derler ve rozet.dev'e yayınlar
```

Nuxt 4 ile yazıldı, Cloudflare Workers üzerinde çalışır. Ayrıntılar için [CONTRIBUTING.md](CONTRIBUTING.md).

## Teşekkür

Rozet, 2026'nın sonunda kapanan ve kaynak kodunu MIT lisansıyla açan [For the Badge](https://github.com/forthebadge/for-the-badge) projesinden türetilmiştir. On yılı aşkın rozet keyfi için For the Badge ekibine teşekkürler.
