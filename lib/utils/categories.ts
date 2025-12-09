// Category configuration and utilities

export const CATEGORIES = [
    'Data Engineering',
    'Data Analytics',
    'Machine Learning',
    'Cloud & Infrastructure',
    'Career & Learning',
    'Tutorials',
] as const

export type Category = typeof CATEGORIES[number]

export const getCategoryColor = (category?: string): string => {
    switch (category) {
        case 'Data Engineering':
            return 'bg-terminal-green/20 text-terminal-green border-terminal-green/30'
        case 'Data Analytics':
            return 'bg-etl-blue/20 text-etl-blue border-etl-blue/30'
        case 'Machine Learning':
            return 'bg-purple-500/20 text-purple-400 border-purple-500/30'
        case 'Cloud & Infrastructure':
            return 'bg-pipeline-accent/20 text-pipeline-accent border-pipeline-accent/30'
        case 'Career & Learning':
            return 'bg-orange-500/20 text-orange-400 border-orange-500/30'
        case 'Tutorials':
            return 'bg-pink-500/20 text-pink-400 border-pink-500/30'
        default:
            return 'bg-slate-700/20 text-slate-400 border-slate-700/30'
    }
}
