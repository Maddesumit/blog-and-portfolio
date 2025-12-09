'use client'

import { useEffect, useRef } from 'react'

export function PipelineBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null)

    useEffect(() => {
        const canvas = canvasRef.current
        if (!canvas) return

        const ctx = canvas.getContext('2d')
        if (!ctx) return

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth
            canvas.height = window.innerHeight
        }
        resizeCanvas()
        window.addEventListener('resize', resizeCanvas)

        // Node positions for pipeline visualization
        const nodes: { x: number; y: number; radius: number; pulse: number }[] = []
        const connections: { from: number; to: number; progress: number }[] = []

        // Create nodes
        const nodeCount = 12
        for (let i = 0; i < nodeCount; i++) {
            nodes.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                radius: 4 + Math.random() * 4,
                pulse: Math.random() * Math.PI * 2,
            })
        }

        // Create connections
        for (let i = 0; i < nodeCount - 1; i++) {
            if (Math.random() > 0.4) {
                connections.push({
                    from: i,
                    to: i + 1,
                    progress: Math.random(),
                })
            }
        }

        // Animation loop
        let animationId: number
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height)

            // Draw connections (pipelines)
            connections.forEach((conn) => {
                const from = nodes[conn.from]
                const to = nodes[conn.to]

                // Draw line
                ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)' // Terminal green with low opacity
                ctx.lineWidth = 1
                ctx.beginPath()
                ctx.moveTo(from.x, from.y)
                ctx.lineTo(to.x, to.y)
                ctx.stroke()

                // Draw flowing particle
                const x = from.x + (to.x - from.x) * conn.progress
                const y = from.y + (to.y - from.y) * conn.progress

                ctx.fillStyle = 'rgba(16, 185, 129, 0.6)'
                ctx.beginPath()
                ctx.arc(x, y, 2, 0, Math.PI * 2)
                ctx.fill()

                // Update progress
                conn.progress += 0.005
                if (conn.progress > 1) conn.progress = 0
            })

            // Draw nodes
            nodes.forEach((node) => {
                // Pulsing effect
                const pulseSize = Math.sin(node.pulse) * 2
                node.pulse += 0.02

                // Node glow
                const gradient = ctx.createRadialGradient(
                    node.x,
                    node.y,
                    0,
                    node.x,
                    node.y,
                    node.radius + pulseSize + 8
                )
                gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)') // ETL blue
                gradient.addColorStop(1, 'rgba(59, 130, 246, 0)')
                ctx.fillStyle = gradient
                ctx.beginPath()
                ctx.arc(node.x, node.y, node.radius + pulseSize + 8, 0, Math.PI * 2)
                ctx.fill()

                // Node core
                ctx.fillStyle = 'rgba(59, 130, 246, 0.8)'
                ctx.beginPath()
                ctx.arc(node.x, node.y, node.radius + pulseSize, 0, Math.PI * 2)
                ctx.fill()

                // Node border
                ctx.strokeStyle = 'rgba(6, 182, 212, 0.6)' // Pipeline accent
                ctx.lineWidth = 1
                ctx.stroke()
            })

            animationId = requestAnimationFrame(animate)
        }

        animate()

        return () => {
            window.removeEventListener('resize', resizeCanvas)
            cancelAnimationFrame(animationId)
        }
    }, [])

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-10 opacity-40"
            aria-hidden="true"
        />
    )
}
