<div align="center">

# 🌌 Corenya UI

**Neon cyberpunk estetiğinde, sıfır bağımlılıklı CSS + JavaScript bileşen kütüphanesi.**

[![CSS](https://img.shields.io/badge/CSS-1572B6?style=for-the-badge&logo=css3&logoColor=white)](corenya-ui.css)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](corenya-ui.js)
[![Bağımlılık](https://img.shields.io/badge/bağımlılık-0-00F0FF?style=for-the-badge&labelColor=0D1117)](#)
[![Sürüm](https://img.shields.io/badge/sürüm-v1.0.0-FF2BD6?style=for-the-badge&labelColor=0D1117)](#)
[![Lisans](https://img.shields.io/badge/lisans-MIT-3DF5A5?style=for-the-badge&labelColor=0D1117)](LICENSE)

[🎨 Canlı Dokümantasyon](https://rushflex.github.io/corenya-ui/) · [📦 GitHub](https://github.com/rushflex/corenya-ui) · [👤 Rush Flex](https://github.com/rushflex)

<img src="ekran-goruntusu.png" alt="Corenya UI dokümantasyon sayfası" width="100%" />

</div>

## ✨ Neden Corenya UI?

- **Sıfır bağımlılık** — framework, build aracı, paket yöneticisi yok; iki dosya yeter.
- **İsim alanı güvenli** — tüm sınıflar `cui-`, tüm değişkenler `--cui-` önekli. Kendi sayfanın stillerini ezmez, global reset içermez.
- **Türkçe dokümantasyon** — her bileşenin canlı önizlemesi, kopyalanabilir kodu ve erişilebilirlik notları var.
- **Erişilebilir** — gerçek `<dialog>`, `role="tablist"` / `role="tab"` / `role="tabpanel"`, ok tuşu navigasyonu, `aria-*` durumları, görünür odak halkaları.
- **Hafif** — toplam ~35 KB (sıkıştırılmamış), harici görsel ya da ikon fontu yok.
- **Karanlık temaya hazır** — neon cyan `#00F0FF`, magenta `#FF2BD6`, mor `#7C3AED` ve gece `#070A12` paleti.
- **Hareket azaltma desteği** — `prefers-reduced-motion` açıkken tüm animasyonlar sadeleşir.

## 📦 Kurulum

### Yerel

Dosyaları projene kopyala ve sayfana ekle:

```html
<link rel="stylesheet" href="corenya-ui.css">
<script src="corenya-ui.js" defer></script>
```

### CDN (jsDelivr)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/rushflex/corenya-ui@main/corenya-ui.css">
<script src="https://cdn.jsdelivr.net/gh/rushflex/corenya-ui@main/corenya-ui.js" defer></script>
```

> İpucu: `@main` yerine bir sürüm etiketi sabitlemek istersen `@v1.0.0` kullanabilirsin.

### Yazı tipleri (isteğe bağlı)

Kütüphane sistem yazı tipleriyle de güzel çalışır. Neon görünümü tam almak için:

```html
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;600&display=swap" rel="stylesheet">
```

## 🧩 Bileşenler

| Bileşen | Sınıflar | JS gerekli? |
| --- | --- | --- |
| **Buton** | `.cui-btn` + `--primary`, `--secondary`, `--outline`, `--ghost`, `--danger`, `--success`, `--sm`, `--lg`, `--block`, `--icon`, `.is-loading` | Hayır |
| **Rozet** | `.cui-badge` + `--cyan`, `--pink`, `--violet`, `--green`, `--amber`, `--red`, `--outline` | Hayır |
| **Kart** | `.cui-card`, `--glow`, `--featured`, `__header`, `__title`, `__subtitle`, `__body`, `__footer` | Hayır |
| **Form** | `.cui-field`, `.cui-label`, `.cui-input`, `.cui-textarea`, `.cui-select`, `.cui-hint`, `.is-invalid` | Hayır |
| **Anahtar** | `.cui-switch` + `.cui-switch__track` | Hayır |
| **Onay / Radyo** | `.cui-check` + `.cui-check__box`, `.cui-radio` + `.cui-radio__dot` | Hayır |
| **Sekmeler** | `.cui-tabs[data-cui-tabs]`, `.cui-tab`, `.cui-tab-panel` | Evet |
| **Diyalog** | `dialog.cui-dialog`, `__header`, `__title`, `__close`, `__body`, `__footer` + `data-cui-dialog-open` / `data-cui-dialog-close` | Evet |
| **Toast** | `.cui-toast` + `--success/--error/--warning/--info` + `CUI.toast()` veya `data-cui-toast` | Evet |
| **İpucu** | `[data-cui-tooltip="Metin"]` | Hayır |
| **Uyarı** | `.cui-alert` + `--success`, `--warning`, `--danger`, `__icon`, `__content`, `__title` | Hayır |
| **İlerleme** | `.cui-progress` + `--sm/--lg/--pink/--green/--amber`, `.cui-progress__bar` | Hayır |
| **Avatar** | `.cui-avatar` + `--sm/--lg/--cyan/--pink/--green/--amber/--ring`, `.cui-avatar-group` | Hayır |
| **Tablo** | `.cui-table-wrap`, `.cui-table` | Hayır |
| **İskelet** | `.cui-skeleton` + `--title/--text/--circle/--btn/--block` | Hayır |
| **Yardımcılar** | `.cui-gradient-text`, `.cui-glow`, `.cui-glow--pink`, `.cui-mono`, `.cui-muted`, `.cui-sr-only` | Hayır |

## ⚡ Hızlı örnek

```html
<!-- Buton -->
<button class="cui-btn cui-btn--primary">Başla</button>

<!-- Neon kart -->
<article class="cui-card cui-card--glow cui-card--featured">
  <div class="cui-card__header">
    <div>
      <h3 class="cui-card__title">Neon Kart</h3>
      <p class="cui-card__subtitle">featured + glow</p>
    </div>
    <span class="cui-badge cui-badge--cyan">Yeni</span>
  </div>
  <div class="cui-card__body">
    <p>Kart gövdesi.</p>
  </div>
  <div class="cui-card__footer">
    <button class="cui-btn cui-btn--primary cui-btn--sm">Detaylar</button>
  </div>
</article>

<!-- Toast: JavaScript'siz -->
<button class="cui-btn cui-btn--success"
        data-cui-toast="Profil kaydedildi."
        data-cui-toast-title="Başarılı"
        data-cui-toast-variant="success">Kaydet</button>

<!-- Diyalog -->
<button class="cui-btn cui-btn--primary" data-cui-dialog-open="benim-dialogum">Aç</button>
<dialog class="cui-dialog" id="benim-dialogum" aria-labelledby="dlg-baslik">
  <div class="cui-dialog__header">
    <h2 class="cui-dialog__title" id="dlg-baslik">Başlık</h2>
    <button class="cui-dialog__close" type="button" data-cui-dialog-close aria-label="Kapat">✕</button>
  </div>
  <div class="cui-dialog__body"><p>İçerik.</p></div>
  <div class="cui-dialog__footer">
    <button class="cui-btn cui-btn--ghost" type="button" data-cui-dialog-close>Vazgeç</button>
    <button class="cui-btn cui-btn--primary" type="button" data-cui-dialog-close>Onayla</button>
  </div>
</dialog>
```

### JavaScript API

```js
// Toast
CUI.toast("Kısa mesaj");
CUI.toast({ title: "Başarılı", message: "Kaydedildi.", variant: "success", duration: 4000 });
// variant: "success" | "error" | "warning" | "info" — duration: 0 ise otomatik kapanmaz

// Diyalog
CUI.openDialog("benim-dialogum");
CUI.closeDialog("benim-dialogum"); // veya CUI.closeDialog(dialogElement)

// Dinamik içerik eklendikten sonra sekmeleri yeniden başlat
CUI.initTabs();

// Sürüm
CUI.version; // "1.0.0"
```

## 🎨 Tema değişkenleri

Tüm renkler `:root` içindeki `--cui-*` değişkenleriyle yönetilir. Kendi temanı oluşturmak için bu değerleri ezen bir stil bloğu ekle:

```css
:root {
  --cui-bg: #070a12;
  --cui-bg-2: #0d1117;
  --cui-surface: #161b22;
  --cui-text: #e6edf3;
  --cui-muted: #93a1b8;
  --cui-cyan: #00f0ff;
  --cui-pink: #ff2bd6;
  --cui-violet: #7c3aed;
  --cui-green: #3df5a5;
  --cui-amber: #ffc857;
  --cui-red: #ff5c7a;
  --cui-radius-sm: 8px;
  --cui-radius-md: 12px;
  --cui-radius-lg: 18px;
  --cui-font-display: "Chakra Petch", system-ui, sans-serif;
  --cui-font-body: "Inter", system-ui, sans-serif;
  --cui-font-mono: "JetBrains Mono", Consolas, monospace;
}
```

## 🗂️ Dosya yapısı

```
corenya-ui/
├── corenya-ui.css        # Tüm bileşenler, değişkenler ve animasyonlar
├── corenya-ui.js         # Sekmeler, diyaloglar, toast (window.CUI)
├── index.html            # Canlı dokümantasyon ve demo sayfası
├── favicon.svg
├── ekran-goruntusu.png   # README için ekran görüntüsü
├── LICENSE
└── README.md
```

## 🧪 Tarayıcı desteği

- Chrome / Edge 105+, Firefox 121+, Safari 15.4+ (`<dialog>` ve `color-mix()` desteğiyle)
- `color-mix()` desteklemeyen eski tarayıcılarda toast ikon arka planı şeffaf kalır; işlevsellik etkilenmez.

## 📄 Lisans

[MIT](LICENSE) © 2026 [Rush Flex](https://github.com/rushflex)
