import Link from 'next/link'
import { Database, Home, BookOpen, Settings } from 'lucide-react'

export function Navbar() {
    return (
        <nav className="sticky top-0 z-50 border-b border-slate-800 bg-background/80 backdrop-blur-lg">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded bg-gradient-to-br from-terminal-green to-etl-blue flex items-center justify-center">
                            <Database className="w-5 h-5 text-slate-900" />
                        </div>
                        <span className="font-mono font-bold text-lg group-hover:text-terminal-green transition-colors">
                            Sumit<span className="text-terminal-green">.</span>dev
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center gap-6">
                        <Link
                            href="/"
                            className="flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-terminal-green transition-colors"
                        >
                            <Home className="w-4 h-4" />
                            Home
                        </Link>
                        <Link
                            href="/blog"
                            className="flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-terminal-green transition-colors"
                        >
                            <BookOpen className="w-4 h-4" />
                            Blog
                        </Link>
                        <Link
                            href="/admin"
                            className="flex items-center gap-2 text-sm font-mono text-slate-400 hover:text-etl-blue transition-colors"
                        >
                            <Settings className="w-4 h-4" />
                            Admin
                        </Link>
                    </div>
                </div>
            </div>
        </nav>
    )
}
