# Rozet'e katkı

Katkın için teşekkürler! Hata bildirimi, rozet önerisi ve kod katkısı memnuniyetle karşılanır.

## Hata ve öneriler

- Önce [issue'lara](https://github.com/Ozkan-Gunduz/for-the-badge/issues) bakıp aynı konunun açılmadığından emin ol.
- Rozetle ilgili bir sorunsa, sorunlu rozetin `/api/badges/generate?...` adresini ekle.
- Güvenlik açıklarını herkese açık issue olarak değil, GitHub'ın gizli bildirim formuyla ilet.

## Geliştirme ortamı

Node.js 22 ve Yarn 4 gerekir.

```bash
yarn install
yarn dev      # http://localhost:3000
yarn test     # Vitest
yarn build    # üretim derlemesi (Cloudflare Workers)
```

## Yeni hazır rozet eklemek

1. SVG dosyasını `public/badges/` içine koy (ör. `cay-ile-derlendi.svg`).
2. `yarn build` sırasında `server/data/badges-manifest.ts` kendiliğinden yeniden üretilir.

## Kod katkısı

1. Repo'yu forkla ve yeni bir branch aç.
2. Değişikliği yap, `yarn test` ile testlerin geçtiğini kontrol et.
3. Ne değiştiğini ve nedenini anlatan bir pull request aç.

Lütfen [davranış kurallarına](CODE_OF_CONDUCT.md) uy.
