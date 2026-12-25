interface Project {
  id: string
  title: string
  description: string
  github: string
  live?: string
  image: string
}

const projects: Project[] = [
  {
    id: 'soarin',
    title: 'Soarin',
    description: 'AI resume tool i started in college. almost landed a $30k contract with UW and got a Y Combinator interview.',
    github: 'https://github.com/v-kliu/eduresume',
    live: 'https://soarin.dev/',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/eduresume-QmOdluSZ6Fo5oUSrQa35dpbs6NzjyM.png',
  },
  {
    id: 'timesync',
    title: 'TimeSync',
    description: 'led a team of 4 to build a shared availability app. basically when2meet but it reads your Google Calendar for you.',
    github: 'https://github.com/v-kliu/time-sync',
    live: 'https://time-sync-uw.vercel.app/',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/timesync-apAgHHPQCNmDFmsVu1n2kyJ4ilxOH4.png',
  },
  {
    id: 'flowai',
    title: 'Flow AI Solver',
    description: 'reinforcement learning agent that solves Flow puzzles. built in Python with PyGame, back in high school.',
    github: 'https://github.com/v-kliu/Flow-AI',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/flowai.jpg-SBSE08MBMyo1HnJFkHmzC4alneFl0v.jpeg',
  },
  {
    id: 'ecall',
    title: 'eCall',
    description: 'emergency platform from DubHacks. uses T-Mobile location and Twilio to connect travelers with local emergency services.',
    github: 'https://github.com/v-kliu/eCall',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ecall.jpg-AagulZD67RqzoDQlAXsPfHjxYpqw2g.jpeg',
  },
  {
    id: 'gooseguard',
    title: 'GooseGuard',
    description: 'scam detection tool from Hack the North. 340M-parameter BERT model, 96% accuracy on the test set.',
    github: 'https://github.com/v-kliu/GooseGuard',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/gooseguard-PUvumnAztpeHsAlRPEdm6rRxqk9xby.png',
  },
  {
    id: 'considerthis',
    title: 'ConsiderThis AI',
    description: 'AI tool for more empathetic arguments. built with Hume AI\'s emotionally aware API.',
    github: 'https://github.com/v-kliu/consider-this',
    image: 'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/considerthis.jpg-vraFJeGqOwO8kHfOtxz6UOMTx8hC4J.jpeg',
  },
]

const monoFont = 'SFMono-Regular, Consolas, "Liberation Mono", Menlo, Courier, monospace'

function ProjectCard({ project }: { project: Project }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      <img
        src={project.image}
        alt={project.title}
        style={{
          width: '100%',
          height: '130px',
          objectFit: 'cover',
          display: 'block',
          borderRadius: '3px',
          border: '1px solid var(--border)',
          marginBottom: '0.55rem',
        }}
        onError={(e) => { e.currentTarget.style.display = 'none' }}
      />
      <h3 style={{ fontSize: '1rem', fontWeight: 600, marginBottom: '0.3rem', marginTop: 0, color: 'var(--text)' }}>
        {project.title}
      </h3>
      <p style={{ fontSize: '0.85rem', lineHeight: 1.6, color: 'var(--text-muted)', marginTop: 0, marginBottom: '0.5rem', flex: 1 }}>
        {project.description}
      </p>
      <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          style={{ fontFamily: monoFont, fontSize: '0.7rem', color: 'var(--text-faint)', textDecoration: 'none' }}
          onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-faint)' }}
        >
          github ↗
        </a>
        {project.live && (
          <a
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: monoFont, fontSize: '0.7rem', color: 'var(--text-faint)', textDecoration: 'none' }}
            onMouseEnter={e => { e.currentTarget.style.color = 'var(--accent)' }}
            onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-faint)' }}
          >
            live ↗
          </a>
        )}
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-target section-pad"
    >
      <h2
        style={{
          fontSize: '1.75rem',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          marginBottom: '1.5rem',
          marginTop: 0,
          color: 'var(--text)',
          lineHeight: 1.2,
        }}
      >
        Projects
      </h2>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: '1.5rem 2rem',
          maxWidth: '860px',
        }}
      >
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  )
}
