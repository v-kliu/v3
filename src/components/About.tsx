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
        About
      </h2>

      <p
        style={{
          fontSize: '1rem',
          lineHeight: 1.7,
          color: 'var(--text-muted)',
          maxWidth: '560px',
          marginTop: 0,
          marginBottom: 0,
        }}
      >
        i grew up in Reno, Nevada, where my parents programmed slot machines for a living — that's literally how i got into computers. got rejected by UW, appealed, and graduated in 2.5 years anyway. i have a photo of my family standing outside the Amazon Spheres years before i ever worked there, and getting to walk them through it myself was pretty cool. always happy to make a new friend :)
      </p>
    </section>
  )
}
