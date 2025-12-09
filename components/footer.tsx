import { Github, Linkedin, Mail, Twitter } from 'lucide-react'

export function Footer() {
    const currentYear = new Date().getFullYear()

    return (
        <footer className="border-t border-slate-800 mt-20">
            <div className="container mx-auto px-4 py-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Brand */}
                    <div>
                        <h3 className="font-mono font-bold text-lg mb-2">
                            Sumit<span className="text-terminal-green">.</span>dev
                        </h3>
                        <p className="text-sm text-slate-400">
                            Building data pipelines and infrastructure for the modern data stack.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-mono font-semibold text-sm mb-3 text-slate-300">Quick Links</h4>
                        <ul className="space-y-2 text-sm">
                            <li>
                                <a href="/" className="text-slate-400 hover:text-terminal-green transition-colors">
                                    Home
                                </a>
                            </li>
                            <li>
                                <a href="/blog" className="text-slate-400 hover:text-terminal-green transition-colors">
                                    Blog
                                </a>
                            </li>
                            <li>
                                <a href="/admin" className="text-slate-400 hover:text-terminal-green transition-colors">
                                    Admin
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Social Links */}
                    <div>
                        <h4 className="font-mono font-semibold text-sm mb-3 text-slate-300">Connect</h4>
                        <div className="flex gap-4">
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors group"
                            >
                                <Github className="w-5 h-5 text-slate-400 group-hover:text-terminal-green transition-colors" />
                            </a>
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors group"
                            >
                                <Linkedin className="w-5 h-5 text-slate-400 group-hover:text-etl-blue transition-colors" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors group"
                            >
                                <Twitter className="w-5 h-5 text-slate-400 group-hover:text-pipeline-accent transition-colors" />
                            </a>
                            <a
                                href="mailto:sumit@example.com"
                                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors group"
                            >
                                <Mail className="w-5 h-5 text-slate-400 group-hover:text-terminal-green transition-colors" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Copyright */}
                <div className="mt-8 pt-8 border-t border-slate-800 text-center">
                    <p className="text-sm text-slate-400 font-mono">
                        © {currentYear} Sumit Madde. Built with Next.js & Supabase.
                    </p>
                </div>
            </div>
        </footer>
    )
}
