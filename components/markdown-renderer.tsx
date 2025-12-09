'use client'

import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import remarkGfm from 'remark-gfm'
import 'highlight.js/styles/atom-one-dark.css'

interface MarkdownRendererProps {
    content: string
}

export function MarkdownRenderer({ content }: MarkdownRendererProps) {
    return (
        <div className="prose prose-invert prose-slate max-w-none">
            <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                rehypePlugins={[rehypeHighlight]}
                components={{
                    // Custom styling for code blocks
                    code: ({ node, className, children, ...props }) => {
                        const match = /language-(\w+)/.exec(className || '')
                        const isInline = !match

                        if (isInline) {
                            return (
                                <code
                                    className="text-terminal-green bg-slate-800/50 px-1.5 py-0.5 rounded text-sm font-mono"
                                    {...props}
                                >
                                    {children}
                                </code>
                            )
                        }

                        return (
                            <code className={className} {...props}>
                                {children}
                            </code>
                        )
                    },
                    // Custom styling for pre blocks
                    pre: ({ children }) => {
                        return (
                            <pre className="bg-slate-900 border border-slate-700 rounded-lg p-4 overflow-x-auto">
                                {children}
                            </pre>
                        )
                    },
                    // Custom styling for headings
                    h1: ({ children }) => (
                        <h1 className="text-4xl font-bold font-mono mt-8 mb-4 text-terminal-green">
                            {children}
                        </h1>
                    ),
                    h2: ({ children }) => (
                        <h2 className="text-3xl font-bold font-mono mt-6 mb-3 text-etl-blue">
                            {children}
                        </h2>
                    ),
                    h3: ({ children }) => (
                        <h3 className="text-2xl font-semibold font-mono mt-4 mb-2 text-pipeline-accent">
                            {children}
                        </h3>
                    ),
                    // Custom styling for links
                    a: ({ children, href }) => (
                        <a
                            href={href}
                            className="text-terminal-green hover:text-terminal-green/80 underline transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            {children}
                        </a>
                    ),
                    // Custom styling for blockquotes
                    blockquote: ({ children }) => (
                        <blockquote className="border-l-4 border-terminal-green pl-4 italic text-slate-400 my-4">
                            {children}
                        </blockquote>
                    ),
                }}
            >
                {content}
            </ReactMarkdown>
        </div>
    )
}
