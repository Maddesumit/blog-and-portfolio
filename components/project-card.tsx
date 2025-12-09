import { ArrowRight } from 'lucide-react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface ProjectCardProps {
    title: string
    problem: string
    solution: string
    techStack: string[]
    link?: string
}

export function ProjectCard({ title, problem, solution, techStack, link }: ProjectCardProps) {
    return (
        <Card className="group hover:border-terminal-green/50 transition-all duration-300 relative overflow-hidden">
            {/* Pipeline connector line */}
            <div className="absolute top-0 left-0 w-1 h-0 bg-gradient-to-b from-terminal-green to-etl-blue group-hover:h-full transition-all duration-500" />

            <CardHeader>
                <CardTitle className="font-mono text-xl group-hover:text-terminal-green transition-colors">
                    {title}
                </CardTitle>
            </CardHeader>

            <CardContent className="space-y-4">
                {/* Problem */}
                <div>
                    <h4 className="text-sm font-semibold text-slate-400 mb-2 font-mono">
                        {'>'} Problem
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{problem}</p>
                </div>

                {/* Solution */}
                <div>
                    <h4 className="text-sm font-semibold text-etl-blue mb-2 font-mono">
                        {'>'} Solution
                    </h4>
                    <p className="text-slate-300 text-sm leading-relaxed">{solution}</p>
                </div>

                {/* Tech Stack */}
                <div>
                    <h4 className="text-sm font-semibold text-pipeline-accent mb-2 font-mono">
                        {'>'} Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                        {techStack.map((tech) => (
                            <Badge
                                key={tech}
                                variant="secondary"
                                className="font-mono text-xs bg-slate-800 hover:bg-slate-700"
                            >
                                {tech}
                            </Badge>
                        ))}
                    </div>
                </div>

                {/* Link */}
                {link && (
                    <a
                        href={link}
                        className="inline-flex items-center gap-2 text-sm text-terminal-green hover:text-terminal-green/80 transition-colors font-mono mt-2"
                    >
                        View Details <ArrowRight className="w-4 h-4" />
                    </a>
                )}
            </CardContent>
        </Card>
    )
}
