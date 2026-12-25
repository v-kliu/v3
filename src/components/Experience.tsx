import React from 'react'

const monoStyle: React.CSSProperties = {
  fontFamily: 'SFMono-Regular, Consolas, "Liberation Mono", Menlo, Courier, monospace',
}

interface ExperienceEntry {
  id: string
  period: string
  role: string
  organization: string
  location: string
  description: string
  logo: string
}

const jobEntries: ExperienceEntry[] = [
  {
    id: 'google',
    period: 'Dec 2026 - Present',
    role: 'Software Engineer',
    organization: 'Google',
    location: 'San Francisco Bay Area',
    description: "automate scanning alphabet for security vulnerabilities.",
    logo: '/images/google.png',
  },
  {
    id: 'aws-fulltime',
    period: 'Jul 2026 - Nov 2026',
    role: 'Software Development Engineer',
    organization: 'Amazon',
    location: 'Seattle, WA',
    description: 'worked on aws identity and access management.',
    logo: '/images/AWS.jpg',
  },
  {
    id: 'harper',
    period: 'Apr 2026 - Jun 2026',
    role: 'Contracted Forward Deployed Engineer',
    organization: 'Harper',
    location: 'San Francisco, CA',
    description: 'built a data migration service for their marketing. got the full-time offer.',
    logo: '/images/harperinsure_logo.jpg',
  },
  {
    id: 'aws-intern',
    period: 'May 2025 - Aug 2025',
    role: 'Software Development Engineer Intern',
    organization: 'Amazon',
    location: 'Seattle, WA',
    description: 'built a pipeline that checks aws credentials stay consistent across every region and flags anything weird. final banana count: 138.',
    logo: '/images/AWS.jpg',
  },
  {
    id: 'soarin',
    period: 'Jan 2025 - Feb 2026',
    role: 'Founder',
    organization: 'Soarin',
    location: 'Seattle, WA',
    description: 'started an edtech platform that turns college applications into resumes and linkedin profiles. landed a y combinator interview on our first application.',
    logo: '/images/dubhacks_next_logo.png',
  },
  {
    id: 'unr',
    period: 'Feb 2023 - Sep 2023',
    role: 'Machine Learning Intern',
    organization: 'University of Nevada Reno',
    location: 'Reno, NV',
    description: 'worked with a professor on a program that solves puzzles from the flow app with reinforcement learning and pathfinding. built in python with pygame.',
    logo: '/images/unr_logo.jpg',
  },
]

const logoWrapStyle: React.CSSProperties = {
  width: '36px',
  height: '36px',
  flexShrink: 0,
  borderRadius: '6px',
  border: '1px solid var(--border)',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginTop: '3px',
}

export default function Experience() {
  return (
    <section
      id="experience"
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
        experience
      </h2>

      <div>
        {jobEntries.map((entry) => (
          <article
            key={entry.id}
            style={{ marginBottom: '2rem', display: 'flex', gap: '0.85rem', alignItems: 'flex-start' }}
            aria-label={`${entry.role} at ${entry.organization}`}
          >
            <div style={logoWrapStyle}>
              <img
                src={entry.logo}
                alt=""
                aria-hidden="true"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={(e) => {
                  const parent = e.currentTarget.parentElement
                  if (parent) parent.style.display = 'none'
                }}
              />
            </div>

            <div style={{ flex: 1 }}>
              <h3
                style={{
                  fontSize: '1.0rem',
                  fontWeight: 600,
                  marginBottom: '0.15rem',
                  marginTop: 0,
                  lineHeight: 1.3,
                  color: 'var(--text)',
                }}
              >
                {entry.role}
                <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}> at </span>
                <span style={{ color: 'var(--text-muted)', fontWeight: 500 }}>{entry.organization}</span>
              </h3>

              <p
                style={{
                  ...monoStyle,
                  fontSize: '0.75rem',
                  color: 'var(--text-faint)',
                  marginBottom: '0.4rem',
                  marginTop: 0,
                }}
              >
                {entry.period} | {entry.location}
              </p>

              <p
                style={{
                  fontSize: '0.9rem',
                  lineHeight: 1.65,
                  color: 'var(--text-muted)',
                  maxWidth: '520px',
                  marginTop: 0,
                  marginBottom: 0,
                }}
              >
                {entry.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
