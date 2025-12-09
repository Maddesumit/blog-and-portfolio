// =====================================================
// POST TYPES
// =====================================================

export interface Post {
    id: string
    title: string
    slug: string
    content: string
    excerpt?: string
    cover_image_url?: string
    tags: string[]

    // Category (now uses relationship)
    category_id?: string
    category?: Category

    // SEO fields
    meta_title?: string
    meta_description?: string
    og_image?: string

    // Analytics
    view_count: number

    // Series
    series_id?: string
    series_order?: number
    series?: Series

    // Featured & ordering
    is_featured?: boolean
    display_order?: number

    // Status
    is_published: boolean
    created_at: string
    updated_at: string
}

export type CreatePostInput = Omit<Post, 'id' | 'created_at' | 'updated_at' | 'category' | 'series' | 'view_count'>
export type UpdatePostInput = Partial<CreatePostInput>

// =====================================================
// CATEGORY TYPES
// =====================================================

export interface Category {
    id: string
    name: string
    slug: string
    description?: string
    color: string
    display_order: number
    created_at: string
    updated_at: string
}

export type CreateCategoryInput = Omit<Category, 'id' | 'created_at' | 'updated_at'>
export type UpdateCategoryInput = Partial<CreateCategoryInput>

// =====================================================
// SERIES TYPES
// =====================================================

export interface Series {
    id: string
    title: string
    slug: string
    description?: string
    cover_image_url?: string
    display_order: number
    created_at: string
    updated_at: string
}

export type CreateSeriesInput = Omit<Series, 'id' | 'created_at' | 'updated_at'>
export type UpdateSeriesInput = Partial<CreateSeriesInput>

// =====================================================
// POST VIEW TYPES
// =====================================================

export interface PostView {
    id: string
    post_id: string
    viewed_at: string
    ip_hash?: string
    user_agent?: string
}

export interface PostViewStats {
    total_views: number
    unique_views: number
    views_last_7_days: number
    views_last_30_days: number
}
