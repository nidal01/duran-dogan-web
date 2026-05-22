<?php
/**
 * Duran Doğan — ortak header (Next.js Header ile aynı menü)
 *
 * Temanızda: require_once get_template_directory() . '/dd-header/dd-header.php';
 *            dd_header_register_assets();
 *            dd_render_header();
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Menü JSON yolunu döndürür (tema veya child tema içinde dd-header/nav.json)
 */
function dd_header_nav_json_path(): string
{
    $paths = [
        get_stylesheet_directory() . '/dd-header/nav.json',
        get_template_directory() . '/dd-header/nav.json',
    ];

    foreach ($paths as $path) {
        if (file_exists($path)) {
            return $path;
        }
    }

    return '';
}

/**
 * @return array<int, array{label: string, href: string, children?: array}>
 */
function dd_header_get_nav_items(): array
{
    $json_path = dd_header_nav_json_path();
    if (!$json_path) {
        return [];
    }

    $raw = file_get_contents($json_path);
    $items = json_decode($raw, true);

    return is_array($items) ? $items : [];
}

function dd_header_resolve_url(string $href): string
{
    if ($href === '#') {
        return '#';
    }
    if ($href === '/') {
        return home_url('/');
    }
    if (str_starts_with($href, 'http')) {
        return $href;
    }
    return home_url($href);
}

function dd_header_register_assets(): void
{
    $base_uri = get_stylesheet_directory_uri();
    $base_dir = get_stylesheet_directory();

    if (!file_exists($base_dir . '/dd-header/dd-header.css')) {
        $base_uri = get_template_directory_uri();
        $base_dir = get_template_directory();
    }

    $ver = file_exists($base_dir . '/dd-header/dd-header.css')
        ? (string) filemtime($base_dir . '/dd-header/dd-header.css')
        : '1.0';

    wp_enqueue_style('dd-header', $base_uri . '/dd-header/dd-header.css', [], $ver);
    wp_enqueue_script('dd-header', $base_uri . '/dd-header/dd-header.js', [], $ver, true);
}

/**
 * @param array{cta_url?: string, logo_url?: string, body_class?: string} $args
 */
function dd_render_header(array $args = []): void
{
    $nav = dd_header_get_nav_items();
    $home = home_url('/');
    $cta = $args['cta_url'] ?? home_url('/iletisim/');
    $logo = $args['logo_url'] ?? home_url('/wp-content/uploads/2022/09/whitelogo.png');
    $body_class = $args['body_class'] ?? 'dd-use-custom-header';

    if ($body_class) {
        add_filter('body_class', static function ($classes) use ($body_class) {
            $classes[] = $body_class;
            return $classes;
        });
    }

    ?>
    <header id="dd-header" class="dd-header" data-dd-header role="banner">
        <div class="dd-header__inner">
            <a class="dd-header__logo" href="<?php echo esc_url($home); ?>">
                <img src="<?php echo esc_url($logo); ?>" alt="<?php echo esc_attr(get_bloginfo('name')); ?>" width="140" height="56" loading="eager" />
            </a>

            <nav class="dd-header__nav" aria-label="<?php esc_attr_e('Ana menü', 'duran-dogan'); ?>">
                <?php foreach ($nav as $item) : ?>
                    <?php
                    $has_children = !empty($item['children']);
                    $href = dd_header_resolve_url($item['href'] ?? '#');
                    ?>
                    <div class="dd-nav__item<?php echo $has_children ? ' has-children' : ''; ?>">
                        <?php if ($has_children) : ?>
                            <div class="dd-nav__trigger">
                                <?php if ($href !== '#') : ?>
                                    <a href="<?php echo esc_url($href); ?>"><?php echo esc_html($item['label']); ?></a>
                                <?php else : ?>
                                    <span class="dd-nav__label"><?php echo esc_html($item['label']); ?></span>
                                <?php endif; ?>
                                <svg class="dd-nav__chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                            </div>
                            <div class="dd-nav__dropdown">
                                <ul>
                                    <?php foreach ($item['children'] as $child) : ?>
                                        <li>
                                            <a href="<?php echo esc_url(dd_header_resolve_url($child['href'])); ?>">
                                                <?php echo esc_html($child['label']); ?>
                                            </a>
                                        </li>
                                    <?php endforeach; ?>
                                </ul>
                            </div>
                        <?php else : ?>
                            <a href="<?php echo esc_url($href); ?>"><?php echo esc_html($item['label']); ?></a>
                        <?php endif; ?>
                    </div>
                <?php endforeach; ?>
            </nav>

            <a class="dd-header__cta" href="<?php echo esc_url($cta); ?>"><?php esc_html_e('Teklif Alın', 'duran-dogan'); ?></a>

            <button type="button" class="dd-header__toggle" aria-label="<?php esc_attr_e('Menü', 'duran-dogan'); ?>" aria-expanded="false">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M4 6h16M4 12h16M4 18h16"/>
                </svg>
            </button>
        </div>

        <div class="dd-header__mobile">
            <?php foreach ($nav as $item) : ?>
                <?php $has_children = !empty($item['children']); ?>
                <div class="dd-mobile__row">
                    <?php if ($has_children) : ?>
                        <button type="button" class="dd-mobile__toggle">
                            <span><?php echo esc_html($item['label']); ?></span>
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>
                        </button>
                        <ul class="dd-mobile__sub">
                            <?php if (($item['href'] ?? '#') !== '#') : ?>
                                <li>
                                    <a href="<?php echo esc_url(dd_header_resolve_url($item['href'])); ?>">
                                        <?php echo esc_html($item['label']); ?> — <?php esc_html_e('Genel', 'duran-dogan'); ?>
                                    </a>
                                </li>
                            <?php endif; ?>
                            <?php foreach ($item['children'] as $child) : ?>
                                <li>
                                    <a href="<?php echo esc_url(dd_header_resolve_url($child['href'])); ?>">
                                        <?php echo esc_html($child['label']); ?>
                                    </a>
                                </li>
                            <?php endforeach; ?>
                        </ul>
                    <?php else : ?>
                        <a class="dd-mobile__link" href="<?php echo esc_url(dd_header_resolve_url($item['href'] ?? '/')); ?>">
                            <?php echo esc_html($item['label']); ?>
                        </a>
                    <?php endif; ?>
                </div>
            <?php endforeach; ?>
            <a class="dd-mobile__cta" href="<?php echo esc_url($cta); ?>"><?php esc_html_e('Teklif Alın', 'duran-dogan'); ?></a>
        </div>
    </header>
    <?php
}
