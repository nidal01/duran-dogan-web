<?php
/**
 * Bu kodu temanızın functions.php dosyasına ekleyin
 * veya: require_once get_template_directory() . '/dd-header/functions-snippet.php';
 */

require_once get_template_directory() . '/dd-header/dd-header.php';

add_action('wp_enqueue_scripts', 'dd_header_register_assets');

/**
 * Varsayılan header yerine DD header kullan
 * header.php içinde get_header() sonrası veya tema yapınıza göre:
 */
function dd_output_custom_header(): void
{
    dd_render_header([
        'cta_url' => home_url('/iletisim/'),
        'body_class' => 'dd-use-custom-header',
    ]);
}

// Örnek: tüm sitede eski top_panel yerine (temanıza göre hook adını ayarlayın)
// add_action('wp_body_open', 'dd_output_custom_header', 5);
