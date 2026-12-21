<template>
  <div class="api-page">
    <!-- Desktop Navigation -->
    <NavBar v-if="!isMobile" />
    
    <!-- Mobile Navigation -->
    <MobileNavBar v-if="isMobile" />

    <!-- Hero Section -->
    <SubPageHeader
      :title="$t('public_api')"
      :subtitle="$t('generate_custom_badges_programmatically')"
    />

    <!-- Main Content -->
    <div class="api-wrapper">
      <div class="api-layout">
        <!-- Sidebar Navigation -->
        <aside class="sidebar">
          <nav class="sidebar-nav">
            <div class="nav-section">
              <h3>{{ $t('getting_started') }}</h3>
              <ul>
                <li><a href="#overview" @click.prevent="scrollTo('overview')" :class="{ active: activeSection === 'overview' }">{{ $t('overview') }}</a></li>
                <li><a href="#quickstart" @click.prevent="scrollTo('quickstart')" :class="{ active: activeSection === 'quickstart' }">{{ $t('quick_start') }}</a></li>
                <li><a href="#short-urls" @click.prevent="scrollTo('short-urls')" :class="{ active: activeSection === 'short-urls' }">{{ $t('short_urls') }}</a></li>
                <li><a href="#dynamic-badges" @click.prevent="scrollTo('dynamic-badges')" :class="{ active: activeSection === 'dynamic-badges' }">{{ $t('dynamic_badges') }}</a></li>
              </ul>
            </div>
            <div class="nav-section">
              <h3>{{ $t('reference') }}</h3>
              <ul>
                <li><a href="#endpoint" @click.prevent="scrollTo('endpoint')" :class="{ active: activeSection === 'endpoint' }">{{ $t('endpoint') }}</a></li>
                <li><a href="#parameters" @click.prevent="scrollTo('parameters')" :class="{ active: activeSection === 'parameters' }">{{ $t('parameters') }}</a></li>
                <li><a href="#response" @click.prevent="scrollTo('response')" :class="{ active: activeSection === 'response' }">{{ $t('response') }}</a></li>
                <li><a href="#examples" @click.prevent="scrollTo('examples')" :class="{ active: activeSection === 'examples' }">{{ $t('examples') }}</a></li>
              </ul>
            </div>
            <div class="nav-section">
              <h3>{{ $t('advanced') }}</h3>
              <ul>
                <li><a href="#styling" @click.prevent="scrollTo('styling')" :class="{ active: activeSection === 'styling' }">{{ $t('styling_options') }}</a></li>
                <li><a href="#errors" @click.prevent="scrollTo('errors')" :class="{ active: activeSection === 'errors' }">{{ $t('error_handling') }}</a></li>
              </ul>
            </div>
          </nav>
        </aside>

        <!-- Main Content -->
        <main class="content">
          <!-- Overview -->
          <section id="overview" class="doc-section">
            <h2>{{ $t('overview') }}</h2>
            <p>{{ $t('the_for_the_badge_api_allows_you_to') }}</p>
            <p>{{ $t('this_is_perfect_for') }}</p>
            <ul>
              <li>{{ $t('dynamically_generating_badges_in_your_ci') }}</li>
              <li>{{ $t('creating_badges_on_the_fly_in_your') }}</li>
              <li>{{ $t('building_badge_galleries_with_custom') }}</li>
              <li>{{ $t('integrating_badges_into_static_site') }}</li>
            </ul>
          </section>

          <!-- Quick Start -->
          <section id="quickstart" class="doc-section">
            <h2>{{ $t('quick_start') }}</h2>
            <p>{{ $t('here_s_a_simple_example_to_get_started') }}</p>
            <div class="code-block">
              <pre><code>https://rozet.dev/b/çay_ile/derlendi?c=e30a17,1f2937</code></pre>
            </div>
            <p>{{ $t('open_this_url_in_your_browser_to_see_a') }}</p>
            <p>{{ $t('use_it_in_markdown') }}</p>
            <div class="code-block">
              <pre><code>![Rozet](https://rozet.dev/b/%C3%A7ay_ile/derlendi)</code></pre>
            </div>
          </section>

          <!-- Short URLs -->
          <section id="short-urls" class="doc-section">
            <h2>{{ $t('short_urls') }}</h2>
            <p>{{ $t('short_urls_intro') }}</p>
            <div class="code-block">
              <pre><code>https://rozet.dev/b/çay_ile/derlendi
https://rozet.dev/b/mesai/dışında/yazıldı?c=e30a17,1f2937,2674a4
https://rozet.dev/b/spring_boot/ile?i=spring&amp;lang=en</code></pre>
            </div>
            <ul>
              <li>{{ $t('short_urls_segments') }}</li>
              <li>{{ $t('short_urls_underscore') }}</li>
              <li><code>c</code> {{ $t('short_urls_c') }}</li>
              <li><code>t</code> {{ $t('short_urls_t') }}</li>
              <li><code>i</code> {{ $t('short_urls_i') }}</li>
              <li>{{ $t('short_urls_long_params') }}</li>
            </ul>
            <p><img :src="exampleBadges.short" :alt="$t('example_alt_short')" /></p>
          </section>

          <!-- Dynamic badges -->
          <section id="dynamic-badges" class="doc-section">
            <h2>{{ $t('dynamic_badges') }}</h2>
            <p>{{ $t('dynamic_badges_intro') }}</p>

            <h3>{{ $t('dynamic_maven_title') }}</h3>
            <div class="code-block">
              <pre><code>https://rozet.dev/d/maven/org.springframework.boot/spring-boot</code></pre>
            </div>
            <p>{{ $t('dynamic_maven_desc') }}</p>

            <h3>{{ $t('dynamic_ci_title') }}</h3>
            <div class="code-block">
              <pre><code>https://rozet.dev/d/ci/Ozkan-Gunduz/rozet
https://rozet.dev/d/ci/Ozkan-Gunduz/rozet?workflow=ci.yml&amp;branch=master&amp;lang=en</code></pre>
            </div>
            <ul>
              <li><code>workflow</code> {{ $t('dynamic_ci_workflow') }}</li>
              <li><code>branch</code> {{ $t('dynamic_ci_branch') }}</li>
              <li>{{ $t('dynamic_ci_states') }}</li>
            </ul>

            <ul>
              <li><code>label</code> {{ $t('dynamic_label') }}</li>
              <li>{{ $t('dynamic_params') }}</li>
              <li>{{ $t('dynamic_cache') }}</li>
            </ul>
          </section>

          <!-- Endpoint -->
          <section id="endpoint" class="doc-section">
            <h2>{{ $t('endpoint') }}</h2>
            <div class="endpoint-box">
              <div class="method get">GET</div>
              <div class="path">/api/badges/generate</div>
            </div>
            <p><strong>{{ $t('base_url') }}</strong> <code>https://rozet.dev</code></p>
            <p><strong>{{ $t('response_type') }}</strong> <code>image/svg+xml</code></p>
            <p><strong>{{ $t('cache') }}</strong> {{ $t('responses_are_cached_for_one_year_with') }}</p>
          </section>

          <!-- Parameters -->
          <section id="parameters" class="doc-section">
            <h2>{{ $t('query_parameters') }}</h2>
            
            <div class="params-section">
              <h3>{{ $t('required_parameters') }}</h3>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>{{ $t('parameter') }}</th>
                    <th>{{ $t('type') }}</th>
                    <th>{{ $t('description') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>primaryLabel</code></td>
                    <td>string</td>
                    <td>{{ $t('text_for_the_first_primary_panel_url') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryLabel</code></td>
                    <td>string</td>
                    <td>{{ $t('text_for_the_second_secondary_panel_url') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryLabel</code></td>
                    <td>string</td>
                    <td>{{ $t('text_for_the_third_panel') }} <strong>{{ $t('required_only_when') }}</strong> <code>panels=3</code></td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="params-section">
              <h3>{{ $t('optional_parameters') }}</h3>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>{{ $t('parameter') }}</th>
                    <th>{{ $t('type') }}</th>
                    <th>{{ $t('default') }}</th>
                    <th>{{ $t('description') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>panels</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>{{ $t('number_of_panels_2_or_3') }}</td>
                  </tr>
                  <tr>
                    <td><code>lang</code></td>
                    <td>string</td>
                    <td>tr</td>
                    <td>{{ $t('casing_rules_for_text_transforms') }} <code>tr</code> {{ $t('i_i_i_or') }} <code>en</code> {{ $t('i_i_in_turkish_mode_brand_and_tech_names') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryBGColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#31C4F3</td>
                    <td>{{ $t('primary_panel_background_color') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#FFFFFF</td>
                    <td>{{ $t('primary_panel_text_color') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryBGColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#389AD5</td>
                    <td>{{ $t('secondary_panel_background_color') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#FFFFFF</td>
                    <td>{{ $t('secondary_panel_text_color') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryBGColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#2674A4</td>
                    <td>{{ $t('tertiary_panel_background_color_3_panel') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#FFFFFF</td>
                    <td>{{ $t('tertiary_panel_text_color_3_panel_badges') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontSize</code></td>
                    <td>number</td>
                    <td>12</td>
                    <td>{{ $t('font_size_for_primary_text_pixels') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontSize</code></td>
                    <td>number</td>
                    <td>12</td>
                    <td>{{ $t('font_size_for_secondary_text_pixels') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontSize</code></td>
                    <td>number</td>
                    <td>12</td>
                    <td>{{ $t('font_size_for_tertiary_text_pixels') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontWeight</code></td>
                    <td>number</td>
                    <td>600</td>
                    <td>{{ $t('font_weight_for_primary_text_100_900') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontWeight</code></td>
                    <td>number</td>
                    <td>900</td>
                    <td>{{ $t('font_weight_for_secondary_text_100_900') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontWeight</code></td>
                    <td>number</td>
                    <td>500</td>
                    <td>{{ $t('font_weight_for_tertiary_text_100_900') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryLetterSpacing</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>{{ $t('letter_spacing_for_primary_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryLetterSpacing</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>{{ $t('letter_spacing_for_secondary_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryLetterSpacing</code></td>
                    <td>number</td>
                    <td>2</td>
                    <td>{{ $t('letter_spacing_for_tertiary_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontFamily</code></td>
                    <td>string</td>
                    <td>Roboto</td>
                    <td>{{ $t('font_family_for_primary_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontFamily</code></td>
                    <td>string</td>
                    <td>Montserrat</td>
                    <td>{{ $t('font_family_for_secondary_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontFamily</code></td>
                    <td>string</td>
                    <td>Roboto</td>
                    <td>{{ $t('font_family_for_tertiary_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextTransform</code></td>
                    <td>string</td>
                    <td>uppercase</td>
                    <td>{{ $t('text_transform_uppercase_lowercase') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextTransform</code></td>
                    <td>string</td>
                    <td>uppercase</td>
                    <td>{{ $t('text_transform_uppercase_lowercase') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextTransform</code></td>
                    <td>string</td>
                    <td>uppercase</td>
                    <td>{{ $t('text_transform_uppercase_lowercase') }}</td>
                  </tr>
                  <tr>
                    <td><code>scale</code></td>
                    <td>number</td>
                    <td>1</td>
                    <td>{{ $t('badge_size_multiplier_0_5_2_0') }}</td>
                  </tr>
                  <tr>
                    <td><code>borderRadius</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('corner_radius_in_pixels_0_10') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextDecoration</code></td>
                    <td>string</td>
                    <td>none</td>
                    <td>{{ $t('text_decoration_none_underline_line') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontStyle</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>{{ $t('font_style_normal_italic') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextDecoration</code></td>
                    <td>string</td>
                    <td>none</td>
                    <td>{{ $t('text_decoration_none_underline_line') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontStyle</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>{{ $t('font_style_normal_italic') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextDecoration</code></td>
                    <td>string</td>
                    <td>none</td>
                    <td>{{ $t('text_decoration_3_panel_badges_only_none') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontStyle</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>{{ $t('font_style_3_panel_badges_only_normal') }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="params-section">
              <h3>{{ $t('advanced_text_styling') }}</h3>
              <p>{{ $t('apply_advanced_styling_effects_to_text') }}</p>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>{{ $t('parameter') }}</th>
                    <th>{{ $t('type') }}</th>
                    <th>{{ $t('default') }}</th>
                    <th>{{ $t('description') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>primaryTextShadowColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#000000</td>
                    <td>{{ $t('shadow_color_for_primary_panel_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextShadowOffsetX</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('horizontal_shadow_offset_in_pixels_10_to') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextShadowOffsetY</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('vertical_shadow_offset_in_pixels_10_to') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextShadowBlur</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('shadow_blur_radius_in_pixels_0_to_10') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextRotation</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('text_rotation_angle_in_degrees_15_to_15') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryTextOpacity</code></td>
                    <td>number</td>
                    <td>100</td>
                    <td>{{ $t('text_opacity_percentage_0_to_100') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryFontVariant</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>{{ $t('font_variant_normal_small_caps') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#000000</td>
                    <td>{{ $t('shadow_color_for_secondary_panel_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowOffsetX</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('horizontal_shadow_offset_in_pixels_10_to') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowOffsetY</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('vertical_shadow_offset_in_pixels_10_to') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextShadowBlur</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('shadow_blur_radius_in_pixels_0_to_10') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextRotation</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('text_rotation_angle_in_degrees_15_to_15') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryTextOpacity</code></td>
                    <td>number</td>
                    <td>100</td>
                    <td>{{ $t('text_opacity_percentage_0_to_100') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryFontVariant</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>{{ $t('font_variant_normal_small_caps') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>#000000</td>
                    <td>{{ $t('shadow_color_for_tertiary_panel_text_3') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowOffsetX</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('horizontal_shadow_offset_in_pixels_10_to') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowOffsetY</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('vertical_shadow_offset_in_pixels_10_to') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextShadowBlur</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('shadow_blur_radius_in_pixels_0_to_10') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextRotation</code></td>
                    <td>number</td>
                    <td>0</td>
                    <td>{{ $t('text_rotation_angle_in_degrees_15_to_15') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryTextOpacity</code></td>
                    <td>number</td>
                    <td>100</td>
                    <td>{{ $t('text_opacity_percentage_0_to_100') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryFontVariant</code></td>
                    <td>string</td>
                    <td>normal</td>
                    <td>{{ $t('font_variant_normal_small_caps') }}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div class="params-section">
              <h3>{{ $t('icon_parameters') }}</h3>
              <p>{{ $t('add_icons_to_any_panel_using_simple') }} <a href="https://simpleicons.org" target="_blank" rel="noopener">Simple Icons</a> {{ $t('library') }}</p>
              <table class="params-table">
                <thead>
                  <tr>
                    <th>{{ $t('parameter') }}</th>
                    <th>{{ $t('type') }}</th>
                    <th>{{ $t('default') }}</th>
                    <th>{{ $t('description') }}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><code>primaryIcon</code></td>
                    <td>string</td>
                    <td>-</td>
                    <td>{{ $t('icon_slug_for_primary_panel_e_g_react') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryIconColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>primaryTextColor</td>
                    <td>{{ $t('color_for_primary_icon') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryIconSize</code></td>
                    <td>number</td>
                    <td>16</td>
                    <td>{{ $t('size_of_primary_icon_in_pixels_12_24') }}</td>
                  </tr>
                  <tr>
                    <td><code>primaryIconPosition</code></td>
                    <td>string</td>
                    <td>left</td>
                    <td>{{ $t('icon_position_left_or_right_of_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIcon</code></td>
                    <td>string</td>
                    <td>-</td>
                    <td>{{ $t('icon_slug_for_secondary_panel') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIconColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>secondaryTextColor</td>
                    <td>{{ $t('color_for_secondary_icon') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIconSize</code></td>
                    <td>number</td>
                    <td>16</td>
                    <td>{{ $t('size_of_secondary_icon_in_pixels') }}</td>
                  </tr>
                  <tr>
                    <td><code>secondaryIconPosition</code></td>
                    <td>string</td>
                    <td>left</td>
                    <td>{{ $t('icon_position_left_or_right_of_text') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIcon</code></td>
                    <td>string</td>
                    <td>-</td>
                    <td>{{ $t('icon_slug_for_tertiary_panel_3_panel') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIconColor</code></td>
                    <td>{{ $t('hex_color') }}</td>
                    <td>tertiaryTextColor</td>
                    <td>{{ $t('color_for_tertiary_icon') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIconSize</code></td>
                    <td>number</td>
                    <td>16</td>
                    <td>{{ $t('size_of_tertiary_icon_in_pixels') }}</td>
                  </tr>
                  <tr>
                    <td><code>tertiaryIconPosition</code></td>
                    <td>string</td>
                    <td>left</td>
                    <td>{{ $t('icon_position_left_or_right_of_text') }}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          <!-- Response -->
          <section id="response" class="doc-section">
            <h2>{{ $t('response') }}</h2>
            <p>{{ $t('the_api_returns_an_svg_image_with_the') }}</p>
            <ul>
              <li><strong>Content-Type:</strong> <code>image/svg+xml; charset=utf-8</code></li>
              <li><strong>{{ $t('format') }}</strong> Scalable Vector Graphics (SVG)</li>
              <li><strong>{{ $t('dimensions') }}</strong> {{ $t('dynamic_width_based_on_text_content') }}</li>
              <li><strong>{{ $t('cache') }}</strong> <code>Cache-Control: public, max-age=31536000, immutable</code></li>
            </ul>
            <p>{{ $t('the_svg_is_fully_rendered_and_can_be') }}</p>
          </section>

          <!-- Examples -->
          <section id="examples" class="doc-section">
            <h2>{{ $t('examples') }}</h2>

            <div class="example-block">
              <h3>{{ $t('example_1_simple_2_panel_badge') }}</h3>
              <p>{{ $t('create_a_basic_ay_i_le_derlendi_badge') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=%C3%A7ay%20ile&secondaryLabel=derlendi</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.simple" :alt="$t('example_alt_simple')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_2_custom_colors') }}</h3>
              <p>{{ $t('generate_with_custom_colors') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=MADE&secondaryLabel=WITH&primaryBGColor=%23FF6B6B&primaryTextColor=%23FFFFFF&secondaryBGColor=%234ECDC4&secondaryTextColor=%23FFFFFF</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.colors" :alt="$t('example_alt_colors')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_3_3_panel_badge') }}</h3>
              <p>{{ $t('create_a_3_panel_badge') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?panels=3&primaryLabel=BUILT&secondaryLabel=WITH&tertiaryLabel=LOVE&primaryBGColor=%2331C4F3&secondaryBGColor=%23389AD5&tertiaryBGColor=%232674A4</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.threePanels" :alt="$t('example_alt_three_panels')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_4_badge_with_icon') }}</h3>
              <p>{{ $t('add_an_icon_from_simple_icons_browse_at') }} <a href="https://simpleicons.org" target="_blank" rel="noopener">simpleicons.org</a>):</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?panels=2&primaryLabel=Build&secondaryLabel=with+nuxt&primaryBGColor=%2331C4F3&primaryTextColor=%23FFFFFF&secondaryBGColor=%23389AD5&secondaryTextColor=%23FFFFFF&primaryFontSize=12&primaryFontWeight=600&primaryLetterSpacing=2&primaryFontFamily=Roboto&primaryTextTransform=uppercase&secondaryFontSize=12&secondaryFontWeight=900&secondaryLetterSpacing=2&secondaryFontFamily=Montserrat&secondaryTextTransform=uppercase&secondaryIcon=nuxt&secondaryIconColor=%23FFFFFF&secondaryIconSize=16&secondaryIconPosition=right</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.withIcon" :alt="$t('example_alt_icon')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_5_text_shadow_effect') }}</h3>
              <p>{{ $t('add_dramatic_text_shadows_to_make_your') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=POWERED&secondaryLabel=BY+SHADOWS&primaryBGColor=%23FF6B35&secondaryBGColor=%23004E89&primaryTextShadowColor=%23000000&primaryTextShadowOffsetX=2&primaryTextShadowOffsetY=2&primaryTextShadowBlur=4&secondaryTextShadowColor=%2300F5FF&secondaryTextShadowOffsetX=0&secondaryTextShadowOffsetY=0&secondaryTextShadowBlur=8</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.textShadow" :alt="$t('example_alt_shadow')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_6_rotated_text') }}</h3>
              <p>{{ $t('apply_subtle_rotation_for_a_dynamic_look') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=SLIGHTLY&secondaryLabel=TILTED&primaryBGColor=%23FFD23F&primaryTextColor=%23000000&secondaryBGColor=%23EE4266&primaryTextRotation=-5&secondaryTextRotation=5</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.rotated" :alt="$t('example_alt_rotated')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_7_opacity_and_small_caps') }}</h3>
              <p>{{ $t('combine_opacity_and_font_variant_for') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=Elegant&secondaryLabel=Design&primaryBGColor=%232B2D42&secondaryBGColor=%238D99AE&primaryFontVariant=small-caps&secondaryFontVariant=small-caps&primaryTextOpacity=85&secondaryTextOpacity=90&primaryTextTransform=none&secondaryTextTransform=none</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.opacity" :alt="$t('example_alt_opacity')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_8_3_panel_advanced_styling') }}</h3>
              <p>{{ $t('combine_multiple_advanced_effects_on_a_3') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?panels=3&primaryLabel=ULTRA&secondaryLabel=STYLED&tertiaryLabel=BADGE&primaryBGColor=%23F72585&secondaryBGColor=%237209B7&tertiaryBGColor=%234361EE&primaryTextShadowColor=%23000000&primaryTextShadowOffsetX=1&primaryTextShadowOffsetY=1&primaryTextShadowBlur=2&secondaryFontVariant=small-caps&secondaryTextTransform=none&tertiaryTextRotation=3&tertiaryTextOpacity=95</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.advancedThreePanel" :alt="$t('example_alt_advanced')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_9_glowing_effect') }}</h3>
              <p>{{ $t('create_a_glowing_effect_using_blur') }}</p>
              <div class="code-block">
                <pre><code>https://rozet.dev/api/badges/generate?primaryLabel=NEON&secondaryLabel=GLOW&primaryBGColor=%23000000&secondaryBGColor=%231A1A1A&primaryTextColor=%2300FFF5&secondaryTextColor=%23FF00FF&primaryTextShadowColor=%2300FFF5&primaryTextShadowOffsetX=0&primaryTextShadowOffsetY=0&primaryTextShadowBlur=10&secondaryTextShadowColor=%23FF00FF&secondaryTextShadowOffsetX=0&secondaryTextShadowOffsetY=0&secondaryTextShadowBlur=10</code></pre>
              </div>
              <div class="badge-preview">
                <img :src="exampleBadges.glow" :alt="$t('example_alt_glow')" />
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_10_markdown_usage') }}</h3>
              <p>{{ $t('use_any_badge_in_your_readme_with') }}</p>
              <div class="code-block">
                <pre><code>[![Badge](https://rozet.dev/api/badges/generate?primaryLabel=BUILT&secondaryLabel=AWESOME)](https://yourproject.com)</code></pre>
              </div>
            </div>

            <div class="example-block">
              <h3>{{ $t('example_11_html_usage') }}</h3>
              <p>{{ $t('embed_badges_in_html') }}</p>
              <div class="code-block">
                <pre><code>&lt;img src="https://rozet.dev/api/badges/generate?primaryLabel=BUILT&secondaryLabel=AMAZING" alt="Badge" /&gt;</code></pre>
              </div>
            </div>
          </section>

          <!-- Styling -->
          <section id="styling" class="doc-section">
            <h2>{{ $t('styling_options') }}</h2>
            <p>{{ $t('the_api_provides_comprehensive_styling') }}</p>
            
            <div class="styling-section">
              <h3>{{ $t('colors') }}</h3>
              <p>{{ $t('use_any_valid_hex_color_code_with_or') }}</p>
              <ul>
                <li><code>%23FF0000</code> {{ $t('red') }}</li>
                <li><code>%2300FF00</code> {{ $t('green') }}</li>
                <li><code>%230000FF</code> {{ $t('blue') }}</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>{{ $t('text_transform') }}</h3>
              <p>{{ $t('control_how_text_is_displayed') }}</p>
              <ul>
                <li><code>uppercase</code> {{ $t('convert_to_uppercase_default') }}</li>
                <li><code>lowercase</code> {{ $t('convert_to_lowercase') }}</li>
                <li><code>capitalize</code> {{ $t('capitalize_first_letter') }}</li>
                <li><code>none</code> {{ $t('keep_original_casing') }}</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>{{ $t('font_families') }}</h3>
              <p>{{ $t('supported_font_families_include_common') }}</p>
              <ul>
                <li>{{ $t('primary_roboto') }}</li>
                <li>{{ $t('secondary_montserrat') }}</li>
                <li>{{ $t('tertiary_roboto') }}</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>{{ $t('font_sizes_and_weights') }}</h3>
              <p>{{ $t('customize_individual_panel_styling') }}</p>
              <ul>
                <li>{{ $t('font_sizes_can_be_any_positive_number') }}</li>
                <li>{{ $t('font_weights_range_from_100_thin_to_900') }}</li>
                <li>{{ $t('letter_spacing_controls_the_space') }}</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>{{ $t('icons') }}</h3>
              <p>{{ $t('add_icons_to_any_panel_using_simple_2') }}</p>
              <ul>
                <li>{{ $t('browse_available_icons_at') }} <a href="https://simpleicons.org" target="_blank" rel="noopener">simpleicons.org</a></li>
                <li>{{ $t('use_the_icon_slug_e_g_react_vue_python') }}</li>
                <li>{{ $t('icons_can_be_positioned_left_or_right_of') }}</li>
                <li>{{ $t('icon_size_can_be_adjusted_from_12_24') }}</li>
                <li>{{ $t('icon_colors_default_to_the_panel_text') }}</li>
              </ul>
            </div>

            <div class="styling-section">
              <h3>{{ $t('advanced_text_effects') }}</h3>
              <p>{{ $t('take_your_badges_to_the_next_level_with') }}</p>
              
              <h4>{{ $t('text_shadows') }}</h4>
              <ul>
                <li><strong>{{ $t('shadow_color') }}</strong> {{ $t('choose_any_hex_color_for_the_shadow') }}</li>
                <li><strong>{{ $t('offset_x_y') }}</strong> {{ $t('move_the_shadow_horizontally_and') }}</li>
                <li><strong>{{ $t('blur') }}</strong> {{ $t('control_shadow_softness_0_10_pixels_0') }}</li>
                <li><strong>{{ $t('tip') }}</strong> {{ $t('use_no_offset_with_high_blur_to_create') }}</li>
              </ul>
              
              <h4>{{ $t('text_rotation') }}</h4>
              <ul>
                <li>{{ $t('rotate_text_from_15_to_plus_15_for') }}</li>
                <li>{{ $t('subtle_rotations_3_5_work_best_for') }}</li>
                <li>{{ $t('different_panels_can_have_different') }}</li>
              </ul>
              
              <h4>{{ $t('text_opacity') }}</h4>
              <ul>
                <li>{{ $t('control_text_transparency_from_0_fully') }}</li>
                <li>{{ $t('create_watermark_effects_or_subtle_text') }}</li>
                <li>{{ $t('default_is_100_opacity') }}</li>
              </ul>
              
              <h4>{{ $t('font_variant') }}</h4>
              <ul>
                <li><code>normal</code> {{ $t('regular_text_rendering_default') }}</li>
                <li><code>small-caps</code> {{ $t('elegant_small_capital_letters_for') }}</li>
                <li>{{ $t('works_best_with') }} <code>textTransform=none</code> {{ $t('or') }} <code>capitalize</code></li>
              </ul>
            </div>
          </section>

          <!-- Error Handling -->
          <section id="errors" class="doc-section">
            <h2>{{ $t('error_handling') }}</h2>
            <p>{{ $t('the_api_returns_appropriate_http_status') }}</p>
            <table class="params-table">
              <thead>
                <tr>
                  <th>{{ $t('status_code') }}</th>
                  <th>{{ $t('description') }}</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><code>200 OK</code></td>
                  <td>{{ $t('badge_generated_successfully') }}</td>
                </tr>
                <tr>
                  <td><code>400 Bad Request</code></td>
                  <td>{{ $t('missing_or_invalid_parameters_e_g') }}</td>
                </tr>
                <tr>
                  <td><code>500 Server Error</code></td>
                  <td>{{ $t('internal_server_error_while_generating') }}</td>
                </tr>
              </tbody>
            </table>
          </section>

          <!-- Footer CTA -->
          <section class="doc-footer">
            <canvas ref="particlesCanvas" class="particles-canvas"></canvas>
            <div class="footer-content">
              <NuxtLinkLocale to="/generator" class="btn btn-primary">
                <span class="btn-text">{{ $t('try_the_generator') }}</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M4,11V13H16L10.5,18.5L11.92,19.92L19.84,12L11.92,4.08L10.5,5.5L16,11H4Z" />
                </svg>
              </NuxtLinkLocale>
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
  short: '/b/%C3%A7ay_ile/derlendi?c=e30a17,1f2937',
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
  const sections = ['overview', 'quickstart', 'short-urls', 'dynamic-badges', 'endpoint', 'parameters', 'response', 'examples', 'styling', 'errors'];
  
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
