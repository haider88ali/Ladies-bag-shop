import { Head, usePage } from '@inertiajs/react';

/**
 * Per-page SEO tags (title, description, keywords, Open Graph, canonical, JSON-LD).
 * Falls back to the store-wide defaults set in Admin > Settings when a page
 * doesn't pass its own description/keywords.
 */
export default function Seo({ title, description, keywords, image, type = 'website', noindex = false, jsonLd = null }) {
    const { settings = {} } = usePage().props;
    const storeName = settings.store_name || 'ZENUXRY';
    const fullTitle = title ? `${title} - ${storeName}` : storeName;
    const metaDescription = description || settings.meta_description || '';
    const metaKeywords = keywords
        ? `${keywords}, ${settings.meta_keywords || ''}`
        : (settings.meta_keywords || '');
    const url = typeof window !== 'undefined' ? window.location.href : undefined;

    return (
        <Head title={title}>
            <meta name="description" content={metaDescription} />
            <meta name="keywords" content={metaKeywords} />
            {noindex && <meta name="robots" content="noindex, nofollow" />}
            {url && <link rel="canonical" href={url} />}

            <meta property="og:site_name" content={storeName} />
            <meta property="og:title" content={fullTitle} />
            <meta property="og:description" content={metaDescription} />
            <meta property="og:type" content={type} />
            {url && <meta property="og:url" content={url} />}
            {image && <meta property="og:image" content={image} />}

            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:title" content={fullTitle} />
            <meta name="twitter:description" content={metaDescription} />
            {image && <meta name="twitter:image" content={image} />}

            {jsonLd && (
                <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
            )}
        </Head>
    );
}
