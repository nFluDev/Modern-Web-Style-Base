# Modern Web Style Base Theme

Modern, elegant ve kullanışlı bir UI component kütüphanesi. Modern Web Style Base tasarım dilinden ilham alınarak oluşturulmuştur.

## 🚀 Özellikler

- ✅ **Dark/Light Tema Desteği** - Otomatik tema geçişi
- ✅ **Zengin Component Kütüphanesi** - 50+ hazır component
- ✅ **Modern CSS Variables** - Kolay özelleştirme
- ✅ **JavaScript İnteraktivitesi** - Smooth animasyonlar
- ✅ **Responsive Tasarım** - Tüm cihazlarda uyumlu
- ✅ **Accessibility** - WCAG uyumlu
- ✅ **Hafif** - Optimize edilmiş kod yapısı

## 📦 Kurulum

### 1. Dosyaları İndirin
```
modern-web-style-base.css    (CSS dosyası)
modern-web-style-base.js     (JavaScript dosyası)
```

### 2. HTML'nize Dahil Edin
```html
<!DOCTYPE html>
<html lang="tr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My Website</title>
    <link rel="stylesheet" href="modern-web-style-base.css">
</head>
<body>
    <!-- İçeriğiniz -->
    
    <script src="modern-web-style-base.js"></script>
</body>
</html>
```

## 🎨 Temel Kullanım

### Tema Değiştirme
```html
<!-- Tema değiştirme butonu -->
<button data-sequoia-theme-toggle>🌓 Tema Değiştir</button>
```

### Buttons
```html
<button class="sequoia-btn sequoia-btn-primary">Primary Button</button>
<button class="sequoia-btn sequoia-btn-secondary">Secondary Button</button>
<button class="sequoia-btn sequoia-btn-success">Success Button</button>
<button class="sequoia-btn sequoia-btn-danger">Danger Button</button>

<!-- Boyutlar -->
<button class="sequoia-btn sequoia-btn-primary sequoia-btn-xs">Extra Small</button>
<button class="sequoia-btn sequoia-btn-primary sequoia-btn-sm">Small</button>
<button class="sequoia-btn sequoia-btn-primary sequoia-btn-base">Base</button>
<button class="sequoia-btn sequoia-btn-primary sequoia-btn-lg">Large</button>
<button class="sequoia-btn sequoia-btn-primary sequoia-btn-xl">Extra Large</button>

<!-- Özel türler -->
<button class="sequoia-btn sequoia-btn-outline">Outline</button>
<button class="sequoia-btn sequoia-btn-ghost">Ghost</button>
<button class="sequoia-btn sequoia-btn-link">Link</button>
<button class="sequoia-btn sequoia-btn-primary sequoia-btn-full">Full Width</button>
```

### Form Elementleri
```html
<div class="sequoia-form-group">
    <label class="sequoia-label sequoia-label-required">Ad Soyad</label>
    <input type="text" class="sequoia-input" placeholder="Adınızı girin">
</div>

<div class="sequoia-form-group">
    <label class="sequoia-label">Mesaj</label>
    <textarea class="sequoia-input sequoia-textarea" placeholder="Mesajınızı yazın..."></textarea>
</div>

<div class="sequoia-form-group">
    <label class="sequoia-checkbox">
        <input type="checkbox">
        <span class="sequoia-checkbox-indicator"></span>
        <span>Şartları kabul ediyorum</span>
    </label>
</div>

<div class="sequoia-form-group">
    <label class="sequoia-switch">
        <input type="checkbox">
        <span class="sequoia-switch-track">
            <span class="sequoia-switch-thumb"></span>
        </span>
        <span>Bildirimleri aç</span>
    </label>
</div>
```

### Cards
```html
<div class="sequoia-card">
    <div class="sequoia-card-header">
        <h3 class="sequoia-card-title">Card Başlığı</h3>
        <p class="sequoia-card-subtitle">Alt başlık</p>
    </div>
    <div class="sequoia-card-body">
        <p>Card içeriği buraya gelir.</p>
    </div>
    <div class="sequoia-card-footer">
        <button class="sequoia-btn sequoia-btn-primary">Devam Et</button>
    </div>
</div>

<!-- Card varyantları -->
<div class="sequoia-card sequoia-card-elevated">...</div>
<div class="sequoia-card sequoia-card-outlined">...</div>
<div class="sequoia-card sequoia-card-filled">...</div>
```

### Alerts
```html
<div class="sequoia-alert sequoia-alert-info">
    <div class="sequoia-alert-icon">ℹ️</div>
    <div class="sequoia-alert-content">
        <div class="sequoia-alert-title">Bilgi</div>
        <div class="sequoia-alert-message">Bu bir bilgilendirme mesajıdır.</div>
    </div>
</div>

<div class="sequoia-alert sequoia-alert-success">
    <div class="sequoia-alert-icon">✅</div>
    <div class="sequoia-alert-content">
        <div class="sequoia-alert-title">Başarılı</div>
        <div class="sequoia-alert-message">İşlem başarıyla tamamlandı!</div>
    </div>
</div>
```

### Modal
```html
<!-- Modal açma butonu -->
<button class="sequoia-btn sequoia-btn-primary" data-sequoia-modal="my-modal">
    Modal Aç
</button>

<!-- Modal -->
<div id="my-modal" class="sequoia-modal">
    <div class="sequoia-modal-backdrop"></div>
    <div class="sequoia-modal-content">
        <div class="sequoia-modal-header">
            <h3 class="sequoia-modal-title">Modal Başlığı</h3>
            <button class="sequoia-modal-close">×</button>
        </div>
        <div class="sequoia-modal-body">
            <p>Modal içeriği...</p>
        </div>
        <div class="sequoia-modal-footer">
            <button class="sequoia-btn sequoia-btn-secondary sequoia-modal-close">İptal</button>
            <button class="sequoia-btn sequoia-btn-primary">Kaydet</button>
        </div>
    </div>
</div>
```

### Dropdown
```html
<div class="sequoia-dropdown">
    <button class="sequoia-btn sequoia-btn-secondary" data-sequoia-dropdown>
        Dropdown ▼
    </button>
    <div class="sequoia-dropdown-menu">
        <a href="#" class="sequoia-dropdown-item">Option 1</a>
        <a href="#" class="sequoia-dropdown-item">Option 2</a>
        <div class="sequoia-dropdown-divider"></div>
        <a href="#" class="sequoia-dropdown-item">Option 3</a>
    </div>
</div>
```

### Progress Bar
```html
<div class="sequoia-progress">
    <div class="sequoia-progress-bar" style="width: 75%;"></div>
</div>

<!-- Renkli varyantlar -->
<div class="sequoia-progress sequoia-progress-success">
    <div class="sequoia-progress-bar" style="width: 100%;"></div>
</div>
```

### Table
```html
<div class="sequoia-table-container">
    <table class="sequoia-table">
        <thead>
            <tr>
                <th>Ad</th>
                <th>E-posta</th>
                <th>Durum</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>Ahmet Yılmaz</td>
                <td>ahmet@example.com</td>
                <td><span class="sequoia-badge sequoia-badge-success">Aktif</span></td>
            </tr>
        </tbody>
    </table>
</div>
```

### Badges
```html
<span class="sequoia-badge sequoia-badge-primary">Primary</span>
<span class="sequoia-badge sequoia-badge-success">Success</span>
<span class="sequoia-badge sequoia-badge-warning">Warning</span>
<span class="sequoia-badge sequoia-badge-danger">Danger</span>
```

### Avatars
```html
<div class="sequoia-avatar sequoia-avatar-sm">JS</div>
<div class="sequoia-avatar">AB</div>
<div class="sequoia-avatar sequoia-avatar-lg">CD</div>
<div class="sequoia-avatar sequoia-avatar-xl">EF</div>
```

## 🎯 JavaScript API

### Tema Yönetimi
```javascript
// Tema değiştir
window.sequoiaTheme.toggleTheme();

// Belirli tema uygula
window.sequoiaTheme.applyTheme('dark'); // veya 'light'

// Mevcut temayı al
const currentTheme = window.sequoiaTheme.currentTheme;
```

### Modal Yönetimi
```javascript
// Modal aç
window.sequoiaTheme.openModal('modal-id');

// Modal kapat
window.sequoiaTheme.closeModal(modalElement);

// Tüm modalleri kapat
window.sequoiaTheme.closeModals();
```

### Bildirimler
```javascript
// Bildirim göster
window.sequoiaTheme.showNotification('Mesaj', 'success', 5000);

// Türler: 'info', 'success', 'warning', 'danger'
```

### Animasyonlar
```javascript
// Fade in/out
window.sequoiaTheme.fadeIn(element, 300);
window.sequoiaTheme.fadeOut(element, 300);

// Slide up/down
window.sequoiaTheme.slideUp(element, 300);
window.sequoiaTheme.slideDown(element, 300);

// Progress bar animasyonu
window.sequoiaTheme.animateProgressBar(progressBarElement, 75, 1000);
```

## 🎨 Özelleştirme

### CSS Variables
```css
:root {
    /* Renkler */
    --primary: #007AFF;
    --secondary: #5AC8FA;
    --success: #34C759;
    --warning: #FF9500;
    --danger: #FF3B30;
    
    /* Spacing */
    --spacing-4: 1rem;
    --spacing-6: 1.5rem;
    
    /* Border Radius */
    --radius-lg: 0.5rem;
    --radius-xl: 0.75rem;
    
    /* Font */
    --font-family-primary: 'Inter', sans-serif;
    --font-size-base: 1rem;
}
```

### Kendi Renklerinizi Tanımlayın
```css
:root {
    --primary: #your-color;
    --primary-hover: #your-hover-color;
    --primary-active: #your-active-color;
}
```

## 📱 Responsive Breakpoints

Sistem otomatik olarak responsive'dir. Ancak ihtiyaç duyarsanız:

```css
/* Mobile First */
@media (min-width: 640px) { /* sm */ }
@media (min-width: 768px) { /* md */ }
@media (min-width: 1024px) { /* lg */ }
@media (min-width: 1280px) { /* xl */ }
```

## 📋 Browser Desteği

- ✅ Chrome 80+
- ✅ Firefox 75+
- ✅ Safari 13+
- ✅ Edge 80+

## 🔧 Geliştirme

### CSS Sınıf Yapısı
Tüm sınıflar `sequoia-` prefix'i ile başlar:
- `sequoia-btn` - Buttonlar
- `sequoia-card` - Cardlar
- `sequoia-input` - Form elementleri
- `sequoia-modal` - Modaller
- vb.

### Data Attributes
- `data-sequoia-theme="dark"` - Tema ayarı
- `data-sequoia-modal="modal-id"` - Modal tetikleyici
- `data-sequoia-dropdown` - Dropdown tetikleyici
- `data-sequoia-tooltip="text"` - Tooltip metni

## 🎉 Demo

Demo sayfasını açmak için `sequoia-demo.html` dosyasını tarayıcınızda açın.

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunun

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📞 Destek

Sorularınız için:
- Issue açın
- E-posta gönderin
- Dokümantasyonu inceleyin

---

**Modern Web Style Base Theme** ile modern ve şık web siteleri oluşturun! 🚀