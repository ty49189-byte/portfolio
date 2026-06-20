export function SkillsSection() {
  const languages = [
    'HTML',
    'CSS',
    'JavaScript',
    'TypeScript',
    'Python',
  ];

  const frameworks = [
    'React.js',
    'Next.js',
    'Express.js',
    'Node.js',
  ];

  const databases = [
    'MongoDB',
    'PostgreSQL',
  ];

  const tools = [
    'Socket.io',
    'WebRTC',
    'Redis',
    'Docker',
    'Vercel',
    'Render',
  ];

  const specializations = [
    'MERN Stack',
    'Real-time Applications',
    'Machine Learning',
    'Robotics',
    'Electronics',
  ];

  const SkillCategory = ({ title, skills }: { title: string; skills: string[] }) => (
    <div className="space-y-4">
      <h3 className="text-lg font-semibold text-primary">{title}</h3>
      <div className="flex flex-wrap gap-3">
        {skills.map((skill) => (
          <span
            key={skill}
            className="px-4 py-2 bg-primary/10 border border-primary/20 text-foreground rounded-lg font-medium hover:border-primary hover:bg-primary/20 transition-all"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-widest text-primary/70 font-mono mb-2">Skills & Technologies</p>
          <h2 className="text-4xl sm:text-5xl font-bold">What I Work With</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div className="space-y-8">
            <SkillCategory title="Languages" skills={languages} />
            <SkillCategory title="Frameworks & Libraries" skills={frameworks} />
          </div>
          <div className="space-y-8">
            <SkillCategory title="Databases" skills={databases} />
            <SkillCategory title="Tools & Platforms" skills={tools} />
          </div>
        </div>

        <div className="bg-card/50 border border-border rounded-xl p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-8">Specializations</h3>
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
            {specializations.map((spec) => (
              <div key={spec} className="flex items-start gap-3 p-4 bg-background rounded-lg border border-border/50">
                <span className="text-xl text-primary mt-1">→</span>
                <span className="text-foreground font-medium">{spec}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Tech Stack Grid */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold mb-8">Technology Stack</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-6">
            {[
              { name: 'React', icon: '⚛️' },
              { name: 'Node.js', icon: '🟢' },
              { name: 'MongoDB', icon: '🍃' },
              { name: 'TypeScript', icon: '📘' },
              { name: 'Socket.io', icon: '⚡' },
              { name: 'Docker', icon: '🐳' },
              { name: 'WebRTC', icon: '📞' },
              { name: 'Express', icon: '⚙️' },
              { name: 'Next.js', icon: '▲' },
              { name: 'Redis', icon: '🔴' },
              { name: 'Python', icon: '🐍' },
              { name: 'Vercel', icon: '▲' },
            ].map((tech) => (
              <div
                key={tech.name}
                className="flex flex-col items-center gap-3 p-4 bg-card rounded-lg border border-border hover:border-primary hover:bg-primary/5 transition-all group cursor-pointer"
              >
                <span className="text-4xl group-hover:scale-110 transition-transform">{tech.icon}</span>
                <span className="text-sm font-semibold text-center text-foreground/80 group-hover:text-foreground">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
