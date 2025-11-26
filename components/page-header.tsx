"use client"

interface PageHeaderProps {
  title: string
  subtitle: string
}

export default function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-b from-secondary/20 to-accent/10 py-16 px-4">
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-5xl md:text-6xl font-bold text-primary mb-4">{title}</h1>
        <div className="temple-divider w-20 h-1 mx-auto mb-6" />
        <p className="text-xl text-foreground/80">{subtitle}</p>
      </div>
    </div>
  )
}
