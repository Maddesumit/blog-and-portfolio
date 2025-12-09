import type { Post } from '@/lib/types/post'

interface SEOHeadProps {
    post: Post
    url: string
}

export function generatePostMetadata(post: Post, url: string) {
    const title = post.meta_title || post.title
    const description = post.meta_description || post.excerpt || `Read ${post.title} on Sumit's Data Engineering Blog`
    const ogImage = post.og_image || post.cover_image_url || '/og-default.png'

    return {
        title: `${title} | Sumit Madde`,
        description,
        keywords: post.tags?.join(', '),
        authors: [{ name: 'Sumit Madde' }],
        openGraph: {
            title,
            description,
            url,
            siteName: 'Sumit Madde - Data Engineering Blog',
            images: [
                {
                    url: ogImage,
                    width: 1200,
                    height: 630,
                    alt: title,
                },
            ],
            locale: 'en_US',
            type: 'article',
            publishedTime: post.created_at,
            modifiedTime: post.updated_at,
            authors: ['Sumit Madde'],
            tags: post.tags,
        },
        twitter: {
            card: 'summary_large_image',
            title,
            description,
            images: [ogImage],
            creator: '@sumitmadde',
        },
        alternates: {
            canonical: url,
        },
    }
}
