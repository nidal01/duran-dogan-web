<?php
/**
 * Temanızın functions.php dosyasına ekleyin:
 * require_once get_template_directory() . '/dd-homepage/functions-snippet.php';
 */

if (!defined('ABSPATH')) {
    exit;
}

add_action('wp_enqueue_scripts', static function () {
    if (!is_page_template('dd-homepage.php')) {
        return;
    }

    $base_uri = get_stylesheet_directory_uri();
    $base_dir = get_stylesheet_directory();
    $css = $base_dir . '/dd-homepage/dd-homepage.css';

    if (!file_exists($css)) {
        $base_uri = get_template_directory_uri();
        $base_dir = get_template_directory();
        $css = $base_dir . '/dd-homepage/dd-homepage.css';
    }

    if (file_exists($css)) {
        wp_enqueue_style(
            'dd-homepage',
            $base_uri . '/dd-homepage/dd-homepage.css',
            [],
            (string) filemtime($css)
        );
    }
});
