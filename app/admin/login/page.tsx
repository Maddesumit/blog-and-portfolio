'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase/client'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Database } from 'lucide-react'

export default function LoginPage() {
    const router = useRouter()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)
        setError('')

        console.log('Attempting login with:', { email, password: '***' }); // Log email (redacted password)

        try {
            const { error } = await supabase.auth.signInWithPassword({
                email,
                password,
            })

            if (error) throw error

            console.log('Login successful, redirecting...');
            // Use window.location for immediate redirect
            window.location.href = '/admin'
        } catch (err: any) {
            console.error('Login error:', err); // Log the full error object
            setError(err.message || 'Failed to login')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="min-h-screen flex items-center justify-center p-4">
            <div className="w-full max-w-md">
                {/* Logo */}
                <div className="flex items-center justify-center gap-2 mb-8">
                    <div className="w-12 h-12 rounded bg-gradient-to-br from-terminal-green to-etl-blue flex items-center justify-center">
                        <Database className="w-7 h-7 text-slate-900" />
                    </div>
                    <span className="font-mono font-bold text-2xl">
                        Sumit<span className="text-terminal-green">.</span>dev
                    </span>
                </div>

                <Card>
                    <CardHeader>
                        <CardTitle className="font-mono text-2xl">Admin Login</CardTitle>
                        <CardDescription>
                            Enter your credentials to access the CMS
                        </CardDescription>
                    </CardHeader>

                    <CardContent>
                        <form onSubmit={handleLogin} className="space-y-4">
                            {error && (
                                <div className="bg-red-500/10 border border-red-500/50 rounded-lg p-3 text-sm text-red-400">
                                    {error}
                                </div>
                            )}

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-mono text-slate-400">
                                    Email
                                </label>
                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="admin@example.com"
                                    required
                                    className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="password" className="text-sm font-mono text-slate-400">
                                    Password
                                </label>
                                <Input
                                    id="password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    className="bg-slate-900/50 border-slate-700 focus:border-terminal-green font-mono"
                                />
                            </div>

                            <Button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-terminal-green text-slate-900 hover:bg-terminal-green/90 font-mono font-semibold"
                            >
                                {loading ? 'Logging in...' : 'Login'}
                            </Button>
                        </form>
                    </CardContent>
                </Card>

                <p className="text-center text-sm text-slate-400 mt-4 font-mono">
                    Secure admin access only
                </p>
            </div>
        </div>
    )
}
