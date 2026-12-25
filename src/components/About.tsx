const PARAGRAPHS = [
  "i grew up in a small city in nevada, where my parents programmed slot machines for work. that's how i first got into computers.",
  'uw was my dream school, i finished in 2.5 years, including a semester abroad, and spent most of that time meeting people and building in the startup world.',
  "now i'm a software engineer on google's security team. feel free to reach out, always happy to make a new friend!! :)",
]

export default function About() {
  return (
    <section
      id="about"
      className="section-target section-pad"
    >
      <h2
        style={{
          fontSize: '1.75rem',
          fontWeight: 700,
          letterSpacing: '-0.02em',
          marginBottom: '2rem',
          marginTop: 0,
          color: 'var(--text)',
          lineHeight: 1.2,
        }}
      >
        about
      </h2>

      {PARAGRAPHS.map((text, i) => (
        <p
          key={text}
          style={{
            fontSize: '1rem',
            lineHeight: 1.7,
            color: 'var(--text-muted)',
            maxWidth: '560px',
            marginTop: 0,
            marginBottom: i < PARAGRAPHS.length - 1 ? '0.9rem' : 0,
          }}
        >
          {text}
        </p>
      ))}
    </section>
  )
}
