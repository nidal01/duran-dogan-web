<?php
/**
 * Template Name: DD Anasayfa (Next)
 * Description: Next.js static anasayfa — üstte WP dd-header, içerik iframe ile
 */

if (!defined('ABSPATH')) {
    exit;
}

function dd_home_static_base_dir(): string
{
    $paths = [
        get_stylesheet_directory() . '/dd-homepage/static',
        get_template_directory() . '/dd-homepage/static',
    ];

    foreach ($paths as $path) {
        if (is_dir($path) && file_exists($path . '/embed.html')) {
            return $path;
        }
    }

    return '';
}

function dd_home_static_base_uri(): string
{
    $dir = dd_home_static_base_dir();
    if (!$dir) {
        return '';
    }

    if (str_starts_with($dir, get_stylesheet_directory())) {
        return get_stylesheet_directory_uri() . '/dd-homepage/static';
    }

    return get_template_directory_uri() . '/dd-homepage/static';
}

add_filter('body_class', static function ($classes) {
    $classes[] = 'dd-front-hero';
    $classes[] = 'dd-wp-next-home';
    return $classes;
});

get_header();

$base_uri = dd_home_static_base_uri();

if (!$base_uri) {
    echo '<div class="dd-home-error" style="padding:2rem;text-align:center;font-family:system-ui,sans-serif">';
    echo '<p><strong>DD Anasayfa:</strong> Static dosyalar bulunamadı.</p>';
    echo '<p>Temada <code>dd-homepage/static/embed.html</code> olmalı.</p>';
    echo '<p>Next: <code>NEXT_PUBLIC_BASE_PATH=/wp-content/themes/TEMANIZ/dd-homepage/static npm run build:wp-home</code></p>';
    echo '</div>';
    get_footer();
    return;
}

$embed_url = trailingslashit($base_uri) . 'embed.html';
?>
<div class="dd-home-iframe-wrap">
    <iframe
        id="dd-home-iframe"
        class="dd-home-iframe"
        src="<?php echo esc_url($embed_url); ?>"
        title="<?php esc_attr_e('Duran Doğan Anasayfa', 'duran-dogan'); ?>"
        loading="eager"
        referrerpolicy="same-origin"
    ></iframe>
</div>
<script>
(function () {
  var frame = document.getElementById("dd-home-iframe");
  if (!frame) return;
  function resize() {
    try {
      var doc = frame.contentDocument || frame.contentWindow.document;
      if (doc && doc.body) {
        frame.style.height = Math.max(doc.body.scrollHeight, doc.documentElement.scrollHeight) + "px";
      }
    } catch (e) {
      frame.style.minHeight = "calc(100vh - 88px)";
    }
  }
  frame.addEventListener("load", resize);
  window.addEventListener("resize", resize);
})();
</script>
<?php
get_footer();
