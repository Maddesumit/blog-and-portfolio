import Link from 'next/link'
import { Calendar, Clock, Eye } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import type { Post } from '@/lib/types/post'
import { getCategoryColor } from '@/lib/utils/categories'

interface BlogCardProps {
    post: Post
}

export function BlogCard({ post }: BlogCardProps) {
    const formattedDate = new Date(post.created_at).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    })

    // Estimate reading time (average 200 words per minute)
    const wordCount = post.content.split(/\s+/).length
    const readingTime = Math.ceil(wordCount / 200)

    return (
        <Link href={`/blog/${post.slug}`}>
            <Card className="group hover:border-terminal-green/50 transition-all duration-300 h-full cursor-pointer">
                {post.cover_image_url && (
                    <div className="aspect-video overflow-hidden rounded-t-lg relative">
                        <img
                            src={post.cover_image_url}
                            alt={post.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        {/* Category badge overlay */}
                        {post.category && (
                            <div className="absolute top-3 left-3">
                                <Badge className={`${getCategoryColor(post.category.name)} border font-mono text-xs`}>
                                    {post.category.name}
                                </Badge>
                            </div>
                        )}
                    </div>
                )}

                <CardHeader>
                    {/* Show category if no cover image */}
                    {!post.cover_image_url && post.category && (
                        <div className="mb-2">
                            <Badge className={`${getCategoryColor(post.category.name)} border font-mono text-xs`}>
                                {post.category.name}
                            </Badge>
                        </div>
                    )}

                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-2 font-mono flex-wrap">
                        <Calendar className="w-3 h-3" />
                        <span>{formattedDate}</span>
                        <span>•</span>
                        <Clock className="w-3 h-3" />
                        <span>{readingTime} min</span>
                        {process.env.NEXT_PUBLIC_ENABLE_VIEW_TRACKING !== 'false' && (
                            <>
                                <span>•</span>
                                <Eye className="w-3 h-3" />
                                <span>{post.view_count || 0}</span>
                            </>
                        )}
                    </div>

                    <CardTitle className="font-mono group-hover:text-terminal-green transition-colors line-clamp-2">
                        {post.title}
                    </CardTitle>

                    {post.excerpt && (
                        <CardDescription className="line-clamp-3 text-slate-400">
                            {post.excerpt}
                        </CardDescription>
                    )}
                </CardHeader>

                {post.tags && post.tags.length > 0 && (
                    <CardContent>
                        <div className="flex flex-wrap gap-2">
                            {post.tags.slice(0, 3).map((tag) => (
                                <Badge
                                    key={tag}
                                    variant="secondary"
                                    className="font-mono text-xs bg-slate-800 hover:bg-slate-700"
                                >
                                    #{tag}
                                </Badge>
                            ))}
                        </div>
                    </CardContent>
                )}
            </Card>
        </Link>
    )
}
