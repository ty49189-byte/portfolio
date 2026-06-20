export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-12">
          <p className="text-sm uppercase tracking-widest text-primary/70 font-mono mb-2">About Me</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Who I Am</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="md:col-span-2 space-y-6">
            <p className="text-lg text-foreground/80 leading-relaxed">
              I&apos;m a passionate full-stack developer with a deep love for building innovative web applications and exploring the intersection of software and hardware. My journey spans from crafting seamless user experiences with React and Next.js to architecting scalable backend systems with Node.js and Express.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              My expertise lies in the MERN stack, where I&apos;ve built complex real-time applications leveraging Socket.io and WebRTC. I&apos;m equally comfortable working with Python for machine learning and robotics projects, exploring how code can control the physical world.
            </p>

            <p className="text-lg text-foreground/80 leading-relaxed">
              Currently, I&apos;m expanding my horizons into electronics and robotics, building real-world projects that combine software and hardware. I believe in writing clean, maintainable code and creating products that provide genuine value to users.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold text-primary mb-2">4+</div>
              <p className="text-foreground/70 font-medium">Projects Shipped</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold text-primary mb-2">10+</div>
              <p className="text-foreground/70 font-medium">Technologies Mastered</p>
            </div>

            <div className="bg-background border border-border rounded-lg p-6 hover:border-primary/50 transition-colors">
              <div className="text-3xl font-bold text-primary mb-2">100%</div>
              <p className="text-foreground/70 font-medium">Passion Driven</p>
            </div>
          </div>
        </div>

        <div className="bg-background border border-border rounded-xl p-8 md:p-12">
          <h3 className="text-2xl font-bold mb-6">What I Enjoy</h3>
          <ul className="grid sm:grid-cols-2 gap-4 text-foreground/80">
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">→</span>
              <span>Building real-time collaborative applications</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">→</span>
              <span>Creating intuitive, responsive user interfaces</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">→</span>
              <span>Solving complex technical challenges</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">→</span>
              <span>Exploring robotics and embedded systems</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">→</span>
              <span>Learning new technologies and frameworks</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary font-bold mt-1">→</span>
              <span>Contributing to open-source projects</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
