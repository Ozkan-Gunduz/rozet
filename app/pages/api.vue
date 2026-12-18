<template>
  <div class="api-page">
    <!-- Desktop Navigation -->
    <NavBar v-if="!isMobile" />
    
    <!-- Mobile Navigation -->
    <MobileNavBar v-if="isMobile" />

    <!-- Hero Section -->
    <SubPageHeader
      title="Herkese Açık API"
      subtitle="Basit REST API ile rozetleri kodla üret"
    />

    <!-- Main Content -->
    <div class="api-wrapper">
      <div class="api-layout">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
          <nav class="sidebar-nav">
            <div class="nav-section">
              <h3>Başlarken</h3>
              <ul>
                <li><a href="#overview" @click.prevent="scrollTo('overview')" :class="{ active: activeSection === 'overview' }">Genel Bakış</a></li>
                <li><a href="#quickstart" @click.prevent="scrollTo('quickstart')" :class="{ active: activeSection === 'quickstart' }">Hızlı Başlangıç</a></li>
              </ul>
            </div>
            <div class="nav-section">
              <h3>Başvuru</h3>
              <ul>
                <li><a href="#endpoint" @click.prevent="scrollTo('endpoint')" :class="{ active: activeSection === 'endpoint' }">Uç Nokta</a></li>
                <li><a href="#parameters" @click.prevent="scrollTo('parameters')" :class="{ active: activeSection === 'parameters' }">Parametreler</a></li>
                <li><a href="#response" @click.prevent="scrollTo('response')" :class="{ active: activeSection === 'response' }">Yanıt</a></li>
                <li><a href="#examples" @click.prevent="scrollTo('examples')" :class="{ active: activeSection === 'examples' }">Örnekler</a></li>
              </ul>
            </div>
            <div class="nav-section">
              <h3>İleri Düzey</h3>
              <ul>
                <li><a href="#styling" @click.prevent="scrollTo('styling')" :class="{ active: activeSection === 'styling' }">Stil Seçenekleri</a></li>
                <li><a href="#errors" @click.prevent="scrollTo('errors')" :class="{ active: activeSection === 'errors' }">Hata Yönetimi</a></li>
              </ul>
            </div>
          </nav>
        </aside>

        <!-- Main Content -->
        <main class="content">
          <!-- Overview -->
          <section id="overview" class="doc-section">
            <h2>Genel Bakış</h2>
            <p>Rozet API'si ile SVG rozetleri kodla üretebilirsin. İstediğin ayarları sorgu parametresi olarak verip uç noktaya bir GET isteği atman yeterli; kullanıma hazır bir SVG rozet döner.</p>
            <p>Şunlar için ideal:</p>
            <ul>
              <li>CI/CD hatlarında dinamik rozet üretmek</li>
              <li>Uygulamalarında anında rozet oluşturmak</li>
              <li>Kendi stilinle rozet galerileri kurmak</li>
              <li>Statik site üreticilerine rozet eklemek</li>
            </ul>
          </section>

          <!-- Quick Start -->
          <section id="quickstart" class="doc-section">
            <h2>Hızlı Başlangıç</h2>
            <p>Başlamak için basit bir örnek:</p>
            <div class="code-block">
              <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=%C3%87AY%20%C4%B0LE&secondaryLabel=DERLEND%C4%B0&primaryBGColor=%23E30A17&secondaryBGColor=%231F2937</code></pre>
            </div>
            <p>Bu adresi tarayıcında açınca "ÇAY İLE" ve "DERLENDİ" yazan bir rozet görürsün.</p>
            <p>Markdown'da kullanımı:</p>
            <div class="code-block">
              <pre><code>![Rozet](https://rozet.dev/api/badges/generate?primaryLabel=%C3%A7ay%20ile&secondaryLabel=derlendi)</code></pre>
            </div>
          </section>

          <!-- Endpoint -->
          <section id="endpoint" class="doc-section">
            <h2>Uç Nokta</h2>
            <div class="endpoint-box">
              <div class="method get">GET</div>
              <div class="path">/api/badges/generate</div>
            </div>
            <p><strong>Temel adres:</strong> <code>https://rozet.dev</code></p>
            <p><strong>Yanıt türü:</strong> <code>image/svg+xml</code></p>
            <p><strong>Önbellek:</strong> Yanıtlar en iyi performans için immutable bayrağıyla 1 yıl önbelleğe alınır.</p>
          </section>

          <!-- Parameters -->
          <section id="parameters" class="doc-section">
            <h2>Sorgu Parametreleri</h2>
            
            <div class="params-section">
              <h3>Zorunlu Parametreler</h3>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>Parametre</th>
                    <th>Tür</th>
                    <th>Açıklama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>primaryLabel</code></td>
                    <td>string</td>
                    <td>Birinci panelin metni. Özel karakterleri URL kodlamasıyla gönder.</td>
                  </tr>
                  <tr>
                    <td><code>secondaryLabel</code></td>
                    <td>string</td>
                    <td>İkinci panelin metni. Özel karakterleri URL kodlamasıyla gönder.</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryLabel</code></td>
                    <td>string</td>
                    <td>Üçüncü panelin metni. <strong>Sadece şu durumda zorunlu:</strong> <code>panels=3</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="params-section">
              <h3>İsteğe Bağlı Parametreler</h3>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>Parametre</th>
                    <th>Tür</th>
                    <th>Varsayılan</th>
                    <th>Açıklama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>panels</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>Panel sayısı: 2 veya 3</td>
                  </tr>
                  <tr>
                    <td><code>lang</code></td>
                    <td>string</td>
                    <td>tr</td>
                    <td>Büyük/küçük harf kuralları: <code>tr</code> (i → İ, ı → I) veya <code>en</code> (i → I). Türkçe modda marka ve teknoloji adları (Spring Boot, GitHub, API) İngilizce kurallarla kalır.</td>
                  </tr>
                  <tr>
                    <td><code>primaryBGColor</code></td>
                    <td>hex renk</td>
                    <td>#31C4F3</td>
                    <td>Birinci panelin arka plan rengi</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextColor</code></td>
                    <td>hex renk</td>
                    <td>#FFFFFF</td>
                    <td>Birinci panelin metin rengi</td>
                  </tr>
                  <tr>
                    <td><code>secondaryBGColor</code></td>
                    <td>hex renk</td>
                    <td>#389AD5</td>
                    <td>İkinci panelin arka plan rengi</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextColor</code></td>
                    <td>hex renk</td>
                    <td>#FFFFFF</td>
                    <td>İkinci panelin metin rengi</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryBGColor</code></td>
                    <td>hex renk</td>
                    <td>#2674A4</td>
                    <td>Üçüncü panelin arka plan rengi (sadece 3 panelli rozetler)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextColor</code></td>
                    <td>hex renk</td>
                    <td>#FFFFFF</td>
                    <td>Üçüncü panelin metin rengi (sadece 3 panelli rozetler)</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontSize</code></td>
                    <td>number</td>
                    <td>12</td>
                    <td>Birinci metnin yazı boyutu (piksel)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontSize</code></td>
                    <td>number</td>
                    <td>12</td>
                    <td>İkinci metnin yazı boyutu (piksel)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontSize</code></td>
                    <td>number</td>
                    <td>12</td>
                    <td>Üçüncü metnin yazı boyutu (piksel)</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontWeight</code></td>
                    <td>number</td>
                    <td>600</td>
                    <td>Birinci metnin kalınlığı (100-900)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontWeight</code></td>
                    <td>number</td>
                    <td>900</td>
                    <td>İkinci metnin kalınlığı (100-900)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontWeight</code></td>
                    <td>number</td>
                    <td>500</td>
                    <td>Üçüncü metnin kalınlığı (100-900)</td>
                  </tr>
                  <tr>
                    <td><code>primaryLetterSpacing</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>Birinci metnin harf aralığı</td>
                  </tr>
                  <tr>
                    <td><code>secondaryLetterSpacing</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>İkinci metnin harf aralığı</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryLetterSpacing</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>Üçüncü metnin harf aralığı</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontFamily</code></td>
                    <td>string</td>
                    <td>Roboto</td>
                    <td>Birinci metnin yazı tipi</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontFamily</code></td>
                    <td>string</td>
                    <td>Montserrat</td>
                    <td>İkinci metnin yazı tipi</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontFamily</code></td>
                    <td>string</td>
                    <td>Roboto</td>
                    <td>Üçüncü metnin yazı tipi</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextTransform</code></td>
                    <td>string</td>
                    <td>uppercase</td>
                    <td>Harf dönüşümü: uppercase, lowercase, capitalize, none</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextTransform</code></td>
                    <td>string</td>
                    <td>uppercase</td>
                    <td>Harf dönüşümü: uppercase, lowercase, capitalize, none</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextTransform</code></td>
                    <td>string</td>
                    <td>uppercase</td>
                    <td>Harf dönüşümü: uppercase, lowercase, capitalize, none</td>
                  </tr>
                  <tr>
                    <td><code>scale</code></td>
                    <td>number</td>
                    <td>1</td>
                    <td>Rozet boyut çarpanı (0.5-2.0)</td>
                  </tr>
                  <tr>
                    <td><code>borderRadius</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Köşe yarıçapı, piksel (0-10)</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextDecoration</code></td>
                    <td>string</td>
                    <td>none</td>
                    <td>Metin süsü: none, underline, line-through</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontStyle</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>Yazı stili: normal, italic</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextDecoration</code></td>
                    <td>string</td>
                    <td>none</td>
                    <td>Metin süsü: none, underline, line-through</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontStyle</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>Yazı stili: normal, italic</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextDecoration</code></td>
                    <td>string</td>
                    <td>none</td>
                    <td>Metin süsü (sadece 3 panelli rozetler): none, underline, line-through</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontStyle</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>Yazı stili (sadece 3 panelli rozetler): normal, italic</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="params-section">
              <h3>İleri Düzey Metin Stili</h3>
              <p>Her paneldeki metne ileri düzey efektler uygula: gölge, döndürme, opaklık ve yazı varyantı.</p>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>Parametre</th>
                    <th>Tür</th>
                    <th>Varsayılan</th>
                    <th>Açıklama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>primaryTextShadowColor</code></td>
                    <td>hex renk</td>
                    <td>#000000</td>
                    <td>Birinci panel metninin gölge rengi</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextShadowOffsetX</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Yatay gölge kayması, piksel (-10 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextShadowOffsetY</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Dikey gölge kayması, piksel (-10 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextShadowBlur</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Gölge bulanıklığı, piksel (0 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextRotation</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Metin döndürme açısı, derece (-15 ile 15 arası)</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextOpacity</code></td>
                    <td>number</td>
                    <td>100</td>
                    <td>Metin opaklığı, yüzde (0 ile 100 arası)</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontVariant</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>Yazı varyantı: normal, small-caps</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowColor</code></td>
                    <td>hex renk</td>
                    <td>#000000</td>
                    <td>İkinci panel metninin gölge rengi</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowOffsetX</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Yatay gölge kayması, piksel (-10 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowOffsetY</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Dikey gölge kayması, piksel (-10 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowBlur</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Gölge bulanıklığı, piksel (0 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextRotation</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Metin döndürme açısı, derece (-15 ile 15 arası)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextOpacity</code></td>
                    <td>number</td>
                    <td>100</td>
                    <td>Metin opaklığı, yüzde (0 ile 100 arası)</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontVariant</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>Yazı varyantı: normal, small-caps</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowColor</code></td>
                    <td>hex renk</td>
                    <td>#000000</td>
                    <td>Üçüncü panel metninin gölge rengi (sadece 3 panelli rozetler)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowOffsetX</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Yatay gölge kayması, piksel (-10 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowOffsetY</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Dikey gölge kayması, piksel (-10 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowBlur</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Gölge bulanıklığı, piksel (0 ile 10 arası)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextRotation</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>Metin döndürme açısı, derece (-15 ile 15 arası)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextOpacity</code></td>
                    <td>number</td>
                    <td>100</td>
                    <td>Metin opaklığı, yüzde (0 ile 100 arası)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontVariant</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>Yazı varyantı: normal, small-caps</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="params-section">
              <h3>İkon Parametreleri</h3>
              <p>Herhangi bir panele Simple Icons ile ikon ekleyebilirsin. İkonlar şu kütüphaneden gelir: <a href="https://simpleicons.org" target="_blank" rel="noopener">Simple Icons</a> kütüphanesi.</p>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>Parametre</th>
                    <th>Tür</th>
                    <th>Varsayılan</th>
                    <th>Açıklama</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>primaryIcon</code></td>
                    <td>string</td>
                    <td>-</td>
                    <td>Birinci panelin ikon kısa adı (ör. "react", "github", "typescript")</td>
                  </tr>
                  <tr>
                    <td><code>primaryIconColor</code></td>
                    <td>hex renk</td>
                    <td>primaryTextColor</td>
                    <td>Birinci ikonun rengi</td>
                  </tr>
                  <tr>
                    <td><code>primaryIconSize</code></td>
                    <td>number</td>
                    <td>16</td>
                    <td>Birinci ikonun boyutu, piksel (12-24 önerilir)</td>
                  </tr>
                  <tr>
                    <td><code>primaryIconPosition</code></td>
                    <td>string</td>
                    <td>left</td>
                    <td>İkon konumu: metnin solu ("left") ya da sağı ("right")</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIcon</code></td>
                    <td>string</td>
                    <td>-</td>
                    <td>İkinci panelin ikon kısa adı</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIconColor</code></td>
                    <td>hex renk</td>
                    <td>secondaryTextColor</td>
                    <td>İkinci ikonun rengi</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIconSize</code></td>
                    <td>number</td>
                    <td>16</td>
                    <td>İkinci ikonun boyutu, piksel</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIconPosition</code></td>
                    <td>string</td>
                    <td>left</td>
                    <td>İkon konumu: metnin solu ("left") ya da sağı ("right")</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIcon</code></td>
                    <td>string</td>
                    <td>-</td>
                    <td>Üçüncü panelin ikon kısa adı (sadece 3 panelli rozetler)</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIconColor</code></td>
                    <td>hex renk</td>
                    <td>tertiaryTextColor</td>
                    <td>Üçüncü ikonun rengi</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIconSize</code></td>
                    <td>number</td>
                    <td>16</td>
                    <td>Üçüncü ikonun boyutu, piksel</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIconPosition</code></td>
                    <td>string</td>
                    <td>left</td>
                    <td>İkon konumu: metnin solu ("left") ya da sağı ("right")</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- Response -->
          <section id="response" class="doc-section">
            <h2>Yanıt</h2>
            <p>API şu özelliklerde bir SVG görsel döndürür:</p>
            <ul>
              <li><strong>Content-Type:</strong> <code>image/svg+xml; charset=utf-8</code></li>
              <li><strong>Biçim:</strong> Scalable Vector Graphics (SVG)</li>
              <li><strong>Boyutlar:</strong> Genişlik metne göre değişir, yükseklik sabit 35px</li>
              <li><strong>Önbellek:</strong> <code>Cache-Control: public, max-age=31536000, immutable</code></li>
            </ul>
            <p>SVG tamamen hazır gelir; web sayfalarında, Markdown'da ya da SVG destekleyen her yerde doğrudan kullanılabilir.</p>
          </section>

          <!-- Examples -->
          <section id="examples" class="doc-section">
            <h2>Örnekler</h2>

            <div class="example-block">
              <h3>Örnek 1: Basit 2 Panelli Rozet</h3>
              <p>Basit bir "ÇAY İLE DERLENDİ" rozeti:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=%C3%A7ay%20ile&secondaryLabel=derlendi</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.simple" :alt="'Basit rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 2: Özel Renkler</h3>
              <p>Kendi renklerinle üret:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=MADE&secondaryLabel=WITH&primaryBGColor=%23FF6B6B&primaryTextColor=%23FFFFFF&secondaryBGColor=%234ECDC4&secondaryTextColor=%23FFFFFF</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.colors" :alt="'Özel renkli rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 3: 3 Panelli Rozet</h3>
              <p>3 panelli bir rozet:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?panels=3&primaryLabel=BUILT&secondaryLabel=WITH&tertiaryLabel=LOVE&primaryBGColor=%2331C4F3&secondaryBGColor=%23389AD5&tertiaryBGColor=%232674A4</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.threePanels" :alt="'3 panelli rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 4: İkonlu Rozet</h3>
              <p>Simple Icons'tan bir ikon ekle (göz atmak için: <a href="https://simpleicons.org" target="_blank" rel="noopener">simpleicons.org</a>):</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?panels=2&primaryLabel=Build&secondaryLabel=with+nuxt&primaryBGColor=%2331C4F3&primaryTextColor=%23FFFFFF&secondaryBGColor=%23389AD5&secondaryTextColor=%23FFFFFF&primaryFontSize=12&primaryFontWeight=600&primaryLetterSpacing=2&primaryFontFamily=Roboto&primaryTextTransform=uppercase&secondaryFontSize=12&secondaryFontWeight=900&secondaryLetterSpacing=2&secondaryFontFamily=Montserrat&secondaryTextTransform=uppercase&secondaryIcon=nuxt&secondaryIconColor=%23FFFFFF&secondaryIconSize=16&secondaryIconPosition=right</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.withIcon" :alt="'Nuxt ikonlu rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 5: Metin Gölgesi</h3>
              <p>Rozetini öne çıkaran belirgin gölgeler:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=POWERED&secondaryLabel=BY+SHADOWS&primaryBGColor=%23FF6B35&secondaryBGColor=%23004E89&primaryTextShadowColor=%23000000&primaryTextShadowOffsetX=2&primaryTextShadowOffsetY=2&primaryTextShadowBlur=4&secondaryTextShadowColor=%2300F5FF&secondaryTextShadowOffsetX=0&secondaryTextShadowOffsetY=0&secondaryTextShadowBlur=8</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.textShadow" :alt="'Metin gölgeli rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 6: Döndürülmüş Metin</h3>
              <p>Dinamik bir görünüm için hafif döndürme:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=SLIGHTLY&secondaryLabel=TILTED&primaryBGColor=%23FFD23F&primaryTextColor=%23000000&secondaryBGColor=%23EE4266&primaryTextRotation=-5&secondaryTextRotation=5</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.rotated" :alt="'Döndürülmüş metinli rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 7: Opaklık ve Küçük Büyük Harf</h3>
              <p>Şık bir görünüm için opaklık ve yazı varyantını birleştir:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=Elegant&secondaryLabel=Design&primaryBGColor=%232B2D42&secondaryBGColor=%238D99AE&primaryFontVariant=small-caps&secondaryFontVariant=small-caps&primaryTextOpacity=85&secondaryTextOpacity=90&primaryTextTransform=none&secondaryTextTransform=none</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.opacity" :alt="'Opaklık ve küçük büyük harf örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 8: 3 Panelde İleri Düzey Stil</h3>
              <p>3 panelli bir rozette birkaç efekti bir arada kullan:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?panels=3&primaryLabel=ULTRA&secondaryLabel=STYLED&tertiaryLabel=BADGE&primaryBGColor=%23F72585&secondaryBGColor=%237209B7&tertiaryBGColor=%234361EE&primaryTextShadowColor=%23000000&primaryTextShadowOffsetX=1&primaryTextShadowOffsetY=1&primaryTextShadowBlur=2&secondaryFontVariant=small-caps&secondaryTextTransform=none&tertiaryTextRotation=3&tertiaryTextOpacity=95</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.advancedThreePanel" :alt="'İleri düzey stilli 3 panelli rozet'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 9: Parlama Efekti</h3>
              <p>Kaydırmadan sadece bulanıklıkla parlama efekti:</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=NEON&secondaryLabel=GLOW&primaryBGColor=%23000000&secondaryBGColor=%231A1A1A&primaryTextColor=%2300FFF5&secondaryTextColor=%23FF00FF&primaryTextShadowColor=%2300FFF5&primaryTextShadowOffsetX=0&primaryTextShadowOffsetY=0&primaryTextShadowBlur=10&secondaryTextShadowColor=%23FF00FF&secondaryTextShadowOffsetX=0&secondaryTextShadowOffsetY=0&secondaryTextShadowBlur=10</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.glow" :alt="'Parlayan metinli rozet örneği'" />
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 10: Markdown'da Kullanım</h3>
              <p>Herhangi bir rozeti README'nde Markdown ile kullan:</p>
              <div class="code-block">
                <pre><code>[![Badge](https://rozet.dev/api/badges/generate?primaryLabel=BUILT&secondaryLabel=AWESOME)](https://yourproject.com)</code></pre>
              </div>
            </div>

            <div class="example-block">
              <h3>Örnek 11: HTML'de Kullanım</h3>
              <p>Rozetleri HTML'e göm:</p>
              <div class="code-block">
                <pre><code>&lt;img src="https://rozet.dev/api/badges/generate?primaryLabel=BUILT&secondaryLabel=AMAZING" alt="Badge" /&gt;</code></pre>
              </div>
            </div>
          </section>

          <!-- Styling -->
          <section id="styling" class="doc-section">
            <h2>Stil Seçenekleri</h2>
            <p>API, markana uyacak geniş stil seçenekleri sunar:</p>
            
            <div class="styling-section">
              <h3>Renkler</h3>
              <p>Geçerli herhangi bir hex renk kodu kullanabilirsin (# ile ya da #'siz). # işaretini URL'de %23 olarak kodlamayı unutma:</p>
              <ul>
                <li><code>%23FF0000</code> → Kırmızı</li>
                <li><code>%2300FF00</code> → Yeşil</li>
                <li><code>%230000FF</code> → Mavi</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>Harf Dönüşümü</h3>
              <p>Metnin nasıl görüneceğini belirle:</p>
              <ul>
                <li><code>uppercase</code> - BÜYÜK HARFE çevir (varsayılan)</li>
                <li><code>lowercase</code> - küçük harfe çevir</li>
                <li><code>capitalize</code> - İlk harfi büyüt</li>
                <li><code>none</code> - Olduğu gibi bırak</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>Yazı Tipleri</h3>
              <p>Yaygın web güvenli yazı tipleri desteklenir. Varsayılanlar:</p>
              <ul>
                <li>Birinci: Roboto</li>
                <li>İkinci: Montserrat</li>
                <li>Üçüncü: Roboto</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>Yazı Boyutu ve Kalınlığı</h3>
              <p>Her paneli ayrı ayrı özelleştir:</p>
              <ul>
                <li>Yazı boyutu herhangi bir pozitif sayı olabilir (varsayılan: 12px)</li>
                <li>Kalınlık 100 (ince) ile 900 (çok kalın) arasındadır</li>
                <li>Harf aralığı karakterler arasındaki boşluğu belirler</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>İkonlar</h3>
              <p>Herhangi bir panele Simple Icons ile ikon ekle:</p>
              <ul>
                <li>Mevcut ikonlara göz at: <a href="https://simpleicons.org" target="_blank" rel="noopener">simpleicons.org</a></li>
                <li>İkon parametresine ikonun kısa adını yaz (ör. "react", "vue", "python")</li>
                <li>İkon metnin soluna ya da sağına konabilir</li>
                <li>İkon boyutu 12-24 piksel arasında ayarlanabilir (varsayılan 16px)</li>
                <li>İkon rengi varsayılan olarak panel metninin rengidir, değiştirilebilir</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>İleri Düzey Metin Efektleri</h3>
              <p>İleri düzey metin stilleriyle rozetlerini bir üst seviyeye taşı:</p>
              
              <h4>Metin Gölgeleri</h4>
              <ul>
                <li><strong>Gölge rengi:</strong> Gölge için herhangi bir hex renk seç (varsayılan: #000000)</li>
                <li><strong>X/Y kayması:</strong> Gölgeyi yatay ve dikey kaydır (-10 ile 10 piksel)</li>
                <li><strong>Bulanıklık:</strong> Gölgenin yumuşaklığı (0-10 piksel; 0 = keskin, 10 = yumuşak)</li>
                <li><strong>İpucu:</strong> Kaydırma vermeden yüksek bulanıklıkla parlama efekti elde edersin</li>
              </ul>
              
              <h4>Metin Döndürme</h4>
              <ul>
                <li>Eğik, dinamik rozetler için metni -15° ile +15° arasında döndür</li>
                <li>Okunabilirlik için hafif açılar (±3-5°) en iyisi</li>
                <li>Paneller farklı açılarla döndürülebilir</li>
              </ul>
              
              <h4>Metin Opaklığı</h4>
              <ul>
                <li>Metnin şeffaflığını 0 (tamamen şeffaf) ile 100 (tamamen opak) arasında ayarla</li>
                <li>Düşük opaklıkla (%60-80) filigran ya da silik metin efekti</li>
                <li>Varsayılan opaklık %100</li>
              </ul>
              
              <h4>Yazı Varyantı</h4>
              <ul>
                <li><code>normal</code> - Normal metin (varsayılan)</li>
                <li><code>small-caps</code> - Şık rozetler için küçük büyük harfler</li>
                <li>En iyi sonuç için: <code>textTransform=none</code> veya <code>capitalize</code></li>
              </ul>
            </div>
          </section>

          <!-- Error Handling -->
          <section id="errors" class="doc-section">
            <h2>Hata Yönetimi</h2>
            <p>API uygun HTTP durum kodlarını ve hata mesajlarını döndürür:</p>
            <table class="params-table">
              <thead>
                <tr>
                  <th>Durum Kodu</th>
                  <th>Açıklama</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>200 OK</code></td>
                  <td>Rozet başarıyla üretildi</td>
                </tr>
                <tr>
                  <td><code>400 Bad Request</code></td>
                  <td>Eksik ya da geçersiz parametre (ör. zorunlu etiket eksik, geçersiz panel sayısı)</td>
                </tr>
                <tr>
                  <td><code>500 Server Error</code></td>
                  <td>Rozet üretilirken sunucu hatası oluştu</td>
                </tr>
              </tbody>
            </table>
          </section>

          <!-- Footer CTA -->
          <section class="doc-footer">
            <canvas ref="particlesCanvas" class="particles-canvas"></canvas>
            <div class="footer-content">
              <NuxtLink to="/generator" class="btn btn-primary">
                <span class="btn-text">OLUŞTURUCUYU DENE</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" />
                </svg>
              </NuxtLink>
            </div>
          </section>
        </main>
      </div>
    </div>

    <Footer />
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from 'vue';
import { isMobileDevice } from '~/utils/deviceDetection';

const activeSection = ref('overview');
const particlesCanvas = ref<HTMLCanvasElement | null>(null);

// Mobile detection
const isMobile = computed(() => {
  if (import.meta.client) {
    return isMobileDevice();
  }
  return false;
});

// Example badge URLs
const exampleBadges = {
  simple: '/api/badges/generate?primaryLabel=%C3%A7ay%20ile&secondaryLabel=derlendi',
  colors: '/api/badges/generate?primaryLabel=MADE&secondaryLabel=WITH&primaryBGColor=%23FF6B6B&primaryTextColor=%23FFFFFF&secondaryBGColor=%234ECDC4&secondaryTextColor=%23FFFFFF',
  threePanels: '/api/badges/generate?panels=3&primaryLabel=BUILT&secondaryLabel=WITH&tertiaryLabel=LOVE&primaryBGColor=%2331C4F3&secondaryBGColor=%23389AD5&tertiaryBGColor=%232674A4',
  withIcon: '/api/badges/generate?panels=2&primaryLabel=Build&secondaryLabel=with+nuxt&primaryBGColor=%2331C4F3&primaryTextColor=%23FFFFFF&secondaryBGColor=%23389AD5&secondaryTextColor=%23FFFFFF&primaryFontSize=12&primaryFontWeight=600&primaryLetterSpacing=2&primaryFontFamily=Roboto&primaryTextTransform=uppercase&secondaryFontSize=12&secondaryFontWeight=900&secondaryLetterSpacing=2&secondaryFontFamily=Montserrat&secondaryTextTransform=uppercase&secondaryIcon=nuxt&secondaryIconColor=%23FFFFFF&secondaryIconSize=16&secondaryIconPosition=right',
  textShadow: '/api/badges/generate?primaryLabel=POWERED&secondaryLabel=BY+SHADOWS&primaryBGColor=%23FF6B35&secondaryBGColor=%23004E89&primaryTextShadowColor=%23000000&primaryTextShadowOffsetX=2&primaryTextShadowOffsetY=2&primaryTextShadowBlur=4&secondaryTextShadowColor=%2300F5FF&secondaryTextShadowOffsetX=0&secondaryTextShadowOffsetY=0&secondaryTextShadowBlur=8',
  rotated: '/api/badges/generate?primaryLabel=SLIGHTLY&secondaryLabel=TILTED&primaryBGColor=%23FFD23F&primaryTextColor=%23000000&secondaryBGColor=%23EE4266&primaryTextRotation=-5&secondaryTextRotation=5',
  opacity: '/api/badges/generate?primaryLabel=Elegant&secondaryLabel=Design&primaryBGColor=%232B2D42&secondaryBGColor=%238D99AE&primaryFontVariant=small-caps&secondaryFontVariant=small-caps&primaryTextOpacity=85&secondaryTextOpacity=90&primaryTextTransform=none&secondaryTextTransform=none',
  advancedThreePanel: '/api/badges/generate?panels=3&primaryLabel=ULTRA&secondaryLabel=STYLED&tertiaryLabel=BADGE&primaryBGColor=%23F72585&secondaryBGColor=%237209B7&tertiaryBGColor=%234361EE&primaryTextShadowColor=%23000000&primaryTextShadowOffsetX=1&primaryTextShadowOffsetY=1&primaryTextShadowBlur=2&secondaryFontVariant=small-caps&secondaryTextTransform=none&tertiaryTextRotation=3&tertiaryTextOpacity=95',
  glow: '/api/badges/generate?primaryLabel=NEON&secondaryLabel=GLOW&primaryBGColor=%23000000&secondaryBGColor=%231A1A1A&primaryTextColor=%2300FFF5&secondaryTextColor=%23FF00FF&primaryTextShadowColor=%2300FFF5&primaryTextShadowOffsetX=0&primaryTextShadowOffsetY=0&primaryTextShadowBlur=10&secondaryTextShadowColor=%23FF00FF&secondaryTextShadowOffsetX=0&secondaryTextShadowOffsetY=0&secondaryTextShadowBlur=10',
};

function scrollTo(sectionId: string) {
  activeSection.value = sectionId;
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
}

// Track active section on scroll
const handleScroll = () => {
  const sections = ['overview', 'quickstart', 'endpoint', 'parameters', 'response', 'examples', 'styling', 'errors'];
  
  for (const sectionId of sections) {
    const element = document.getElementById(sectionId);
    if (element) {
      const rect = element.getBoundingClientRect();
      if (rect.top < 200) {
        activeSection.value = sectionId;
      }
    }
  }
};

// Particles animation
let animationId: number;
function initParticles() {
  const canvas = particlesCanvas.value;
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = canvas.offsetWidth;
  canvas.height = canvas.offsetHeight;

  const particles: Array<{
    x: number;
    y: number;
    size: number;
    speedX: number;
    speedY: number;
    opacity: number;
    hue: number;
  }> = [];

  const particleCount = 60;
  const rainbowColors = [
    0,    // Red
    30,   // Orange
    60,   // Yellow
    120,  // Green
    180,  // Cyan
    240,  // Blue
    280,  // Purple
    320,  // Magenta
  ];

  for (let i = 0; i < particleCount; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 4 + 2,
      speedX: (Math.random() - 0.5) * 0.8,
      speedY: (Math.random() - 0.5) * 0.8,
      opacity: Math.random() * 0.4 + 0.4,
      hue: rainbowColors[Math.floor(Math.random() * rainbowColors.length)],
    });
  }

  function animate() {
    if (!canvas || !ctx) return;
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    particles.forEach((particle) => {
      ctx.fillStyle = `hsla(${particle.hue}, 70%, 60%, ${particle.opacity})`;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();

      particle.x += particle.speedX;
      particle.y += particle.speedY;

      // Slowly shift hue for color animation
      particle.hue = (particle.hue + 0.3) % 360;

      if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
      if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
    });

    animationId = requestAnimationFrame(animate);
  }

  animate();
}

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
  if (import.meta.client) {
    initParticles();
    window.addEventListener('resize', () => {
      if (particlesCanvas.value) {
        particlesCanvas.value.width = particlesCanvas.value.offsetWidth;
        particlesCanvas.value.height = particlesCanvas.value.offsetHeight;
      }
    });
  }
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
  if (animationId) {
    cancelAnimationFrame(animationId);
  }
});

definePageMeta({
  layout: false,
});
</script>

<style scoped>
.api-page {
  min-height: 100vh;
  background: #ffffff;
}


.api-wrapper {
  max-width: 1200px;
  margin: 0 auto;
  padding: 3rem 2rem;
}

.api-layout {
  display: grid;
  grid-template-columns: 220px 1fr;
  gap: 3rem;
}

/* Sidebar */
.sidebar {
  position: sticky;
  top: 100px;
  height: fit-content;
}

.sidebar-nav {
  display: flex;
  flex-direction: column;
  gap: 2rem;
}

.nav-section h3 {
  font-size: 0.85rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: #000;
  margin: 0 0 0.75rem 0;
}

.nav-section ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.nav-section a {
  font-size: 0.9rem;
  color: #666;
  text-decoration: none;
  padding: 0.5rem 1rem;
  border-left: 2px solid transparent;
  transition: all 0.2s;
  cursor: pointer;
}

.nav-section a:hover {
  color: #000;
  background: #f5f5f5;
}

.nav-section a.active {
  color: #000;
  border-left-color: #000;
  background: #f5f5f5;
  font-weight: 600;
}

/* Content */
.content {
  display: flex;
  flex-direction: column;
  gap: 3rem;
  min-width: 0;
  overflow-x: hidden;
}

.doc-section {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  overflow-x: hidden;
}

.doc-section h2 {
  font-size: 1.8rem;
  font-weight: 700;
  color: #000;
  margin: 0;
  padding-bottom: 1rem;
  border-bottom: 2px solid #e5e5e5;
}

.doc-section h3 {
  font-size: 1.2rem;
  font-weight: 600;
  color: #000;
  margin: 1rem 0 0.5rem 0;
}

.doc-section p {
  font-size: 0.95rem;
  line-height: 1.6;
  color: #555;
  margin: 0;
}

.doc-section ul {
  margin: 0;
  padding-left: 1.5rem;
  color: #555;
}

.doc-section li {
  margin: 0.5rem 0;
  line-height: 1.6;
}

code {
  background: #f5f5f5;
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  color: #d63384;
}

.code-block {
  background: #f5f5f5;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  padding: 1rem;
  overflow-x: auto;
  margin: 0.5rem 0;
  max-width: 100%;
}

.code-block pre {
  margin: 0;
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.85rem;
  line-height: 1.5;
  color: #333;
  word-wrap: break-word;
  overflow-wrap: break-word;
  white-space: pre-wrap;
  word-break: break-all;
}

.code-block code {
  background: none;
  padding: 0;
  color: #333;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.endpoint-box {
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #f5f5f5;
  padding: 1rem 1.5rem;
  border-radius: 6px;
  border-left: 4px solid #31C4F3;
}

.method {
  font-weight: 700;
  font-size: 0.85rem;
  padding: 0.4rem 0.8rem;
  border-radius: 4px;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.method.get {
  background: #E3F2FD;
  color: #1976D2;
}

.path {
  font-family: 'Monaco', 'Courier New', monospace;
  font-size: 0.9rem;
  font-weight: 600;
  color: #000;
}

.params-table {
  width: 100%;
  border-collapse: collapse;
  margin: 1rem 0;
  font-size: 0.85rem;
  table-layout: fixed;
}

.params-table thead {
  background: #f5f5f5;
  border-bottom: 2px solid #e5e5e5;
}

.params-table th {
  padding: 0.75rem 0.5rem;
  text-align: left;
  font-weight: 600;
  color: #000;
  word-wrap: break-word;
  overflow-wrap: break-word;
}

.params-table td {
  padding: 0.75rem 0.5rem;
  border-bottom: 1px solid #e5e5e5;
  color: #555;
  word-wrap: break-word;
  overflow-wrap: break-word;
  word-break: break-word;
}

.params-table tbody tr:hover {
  background: #fafafa;
}

.params-section {
  margin: 2rem 0;
}

.params-section h3 {
  margin-top: 0;
}

.badge-preview {
  display: flex;
  align-items: center;
  justify-content: center;
  background: #fafafa;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  padding: 2rem;
  margin: 1rem 0;
  min-height: 80px;
}

.badge-preview img {
  max-width: 100%;
  height: auto;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.08));
}

.example-block {
  background: #fafafa;
  border: 1px solid #e5e5e5;
  border-radius: 6px;
  padding: 1.5rem;
  margin: 1.5rem 0;
}

.example-block h3 {
  margin-top: 0;
}

.styling-section {
  margin: 1.5rem 0;
  padding: 1rem;
  background: #fafafa;
  border-left: 4px solid #31C4F3;
  border-radius: 4px;
}

.styling-section h3 {
  margin-top: 0;
  margin-bottom: 0.75rem;
}

.styling-section ul {
  margin: 0;
  padding-left: 1.5rem;
}

.doc-footer {
  position: relative;
  background: #f8f8f8;
  border: 1px solid #e5e5e5;
  border-radius: 8px;
  padding: 1.5rem;
  text-align: center;
  margin-top: 3rem;
  overflow: hidden;
}

.particles-canvas {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}

.footer-content {
  position: relative;
  z-index: 1;
}

.badge-style-heading {
  display: inline-flex;
  align-items: stretch;
  justify-content: center;
  margin: 0 0 1rem 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.12);
  border-radius: 4px;
  overflow: hidden;
}

.heading-panel {
  display: inline-flex;
  align-items: center;
  padding: 0.5rem 1rem;
  font-size: 1rem;
  font-weight: 900;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

.heading-panel.primary {
  background: #000;
  color: white;
  font-weight: 600;
}

.heading-panel.secondary {
  background: white;
  color: #000;
  font-weight: 900;
}

.btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.6rem 1.5rem;
  border: none;
  border-radius: 4px;
  font-weight: 900;
  font-size: 0.85rem;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
}

.btn-text {
  font-weight: 900;
}

.btn-primary {
  background: #000;
  color: white;
}

.btn-primary:hover {
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
  transform: translateY(-1px);
}

@media (max-width: 1024px) {
  .api-layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    position: static;
  }

  .sidebar-nav {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 1rem;
  }

  .nav-section a {
    font-size: 0.85rem;
    padding: 0.4rem 0.75rem;
  }
}

@media (max-width: 768px) {
  .page-header {
    padding: 2rem 1rem;
  }

  .header-container {
    padding: 0 1rem;
  }

  .header-content h1 {
    font-size: 1.75rem;
  }

  .subtitle {
    font-size: 0.95rem;
  }

  .api-wrapper {
    padding: 1.5rem 1rem;
  }

  .doc-section h2 {
    font-size: 1.3rem;
    padding-bottom: 0.75rem;
  }

  .doc-section h3 {
    font-size: 1rem;
  }

  .params-table {
    font-size: 0.75rem;
  }

  .params-table th,
  .params-table td {
    padding: 0.5rem 0.4rem;
    min-width: 90px;
  }

  .code-block {
    font-size: 0.7rem;
    padding: 0.75rem;
  }

  .example-block {
    padding: 1rem;
  }

  .sidebar-nav {
    grid-template-columns: repeat(2, 1fr);
  }

  .doc-section p {
    font-size: 0.9rem;
  }

  .doc-section ul {
    font-size: 0.9rem;
  }

  .doc-footer {
    padding: 1.25rem 1rem;
  }
}

@media (max-width: 480px) {
  .api-layout {
    gap: 1.5rem;
  }

  .page-header {
    padding: 1.5rem 1rem;
  }

  .header-content h1 {
    font-size: 1.5rem;
  }

  .api-wrapper {
    padding: 1rem;
  }

  .sidebar-nav {
    grid-template-columns: 1fr;
  }

  .nav-section a {
    font-size: 0.8rem;
    padding: 0.4rem 0.5rem;
  }

  .params-table {
    font-size: 0.7rem;
  }

  .params-table th,
  .params-table td {
    padding: 0.4rem 0.3rem;
    min-width: 70px;
  }

  .code-block {
    font-size: 0.65rem;
    padding: 0.5rem;
  }

  .badge-preview {
    padding: 1rem;
    min-height: 60px;
  }

  .endpoint-box {
    flex-direction: column;
    align-items: flex-start;
  }

  .doc-footer {
    padding: 1rem 0.75rem;
  }

  .btn {
    width: 100%;
    padding: 0.6rem 1rem;
    font-size: 0.8rem;
  }
}
</style>
