import { HeroTerminal } from '@/components/hero-terminal'
import { TechStackTicker } from '@/components/tech-stack-ticker'
import { ProjectCard } from '@/components/project-card'
import { PipelineBackground } from '@/components/pipeline-bg'
import { Navbar } from '@/components/navbar'
import { Footer } from '@/components/footer'

export default function HomePage() {
  // Sample projects - replace with real data
  const projects = [
    {
      title: 'Real-time Data Pipeline',
      problem: 'Legacy batch processing system caused 24-hour delays in business intelligence reports, preventing timely decision-making.',
      solution: 'Architected a real-time streaming pipeline using Apache Kafka and Spark Streaming to process 1M+ events per minute with sub-second latency.',
      techStack: ['Apache Kafka', 'Spark Streaming', 'Python', 'AWS S3', 'Snowflake'],
      link: '#',
    },
    {
      title: 'ETL Orchestration Framework',
      problem: 'Manual data workflows were error-prone and difficult to monitor, leading to data quality issues and missed SLAs.',
      solution: 'Built an automated ETL framework using Apache Airflow with custom operators, reducing pipeline failures by 80% and enabling full lineage tracking.',
      techStack: ['Apache Airflow', 'Python', 'PostgreSQL', 'dbt', 'Docker'],
      link: '#',
    },
    {
      title: 'Data Warehouse Modernization',
      problem: 'On-premise data warehouse struggled with scalability and high maintenance costs as data volume grew exponentially.',
      solution: 'Migrated to cloud-native architecture using Snowflake and dbt, achieving 10x query performance improvement and 40% cost reduction.',
      techStack: ['Snowflake', 'dbt', 'SQL', 'Python', 'AWS'],
      link: '#',
    },
  ]

  return (
    <>
      <PipelineBackground />
      <Navbar />

      <main className="relative">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 min-h-[80vh] flex items-center">
          <div className="max-w-4xl mx-auto">
            <div className="mb-8">
              <h1 className="text-5xl md:text-7xl font-bold font-mono mb-4">
                <span className="gradient-text">Data Engineering</span>
              </h1>
              <p className="text-xl text-slate-400 font-mono">
                Building scalable data infrastructure for modern analytics
              </p>
            </div>

            <HeroTerminal />

            <div className="mt-12 flex flex-wrap gap-4">
              <a
                href="/blog"
                className="px-6 py-3 bg-terminal-green text-slate-900 font-mono font-semibold rounded-lg hover:bg-terminal-green/90 transition-colors"
              >
                Read My Blog
              </a>
              <a
                href="#projects"
                className="px-6 py-3 border border-slate-700 text-slate-300 font-mono font-semibold rounded-lg hover:border-terminal-green hover:text-terminal-green transition-colors"
              >
                View Projects
              </a>
            </div>
          </div>
        </section>

        {/* Tech Stack Ticker */}
        <section>
          <TechStackTicker />
        </section>

        {/* Projects Section */}
        <section id="projects" className="container mx-auto px-4 py-20">
          <div className="max-w-6xl mx-auto">
            <div className="mb-12">
              <h2 className="text-4xl font-bold font-mono mb-4">
                <span className="text-terminal-green">{'>'}</span> Featured Projects
              </h2>
              <p className="text-slate-400 text-lg">
                Case studies showcasing data engineering solutions
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, index) => (
                <ProjectCard key={index} {...project} />
              ))}
            </div>
          </div>
        </section>

        {/* About Section */}
        <section className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto">
            <div className="bg-slate-900/50 border border-slate-800 rounded-lg p-8 backdrop-blur-sm">
              <h2 className="text-3xl font-bold font-mono mb-6">
                <span className="text-etl-blue">{'>'}</span> About Me
              </h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  I'm an aspiring Data Engineer passionate about building robust data infrastructure
                  and pipelines that power data-driven decision making. My focus is on creating
                  scalable, maintainable systems using modern data stack technologies.
                </p>
                <p>
                  With expertise in Python, SQL, and cloud platforms, I specialize in designing
                  ETL/ELT workflows, implementing data orchestration with Apache Airflow, and
                  optimizing data warehouses for performance and cost efficiency.
                </p>
                <p className="font-mono text-terminal-green">
                  Currently exploring: Real-time streaming architectures, data mesh patterns,
                  and MLOps integration.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
