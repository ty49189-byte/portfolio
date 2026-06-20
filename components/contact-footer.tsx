import Link from 'next/link';

export function ContactFooter() {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16 text-center space-y-4">
          <p className="text-sm uppercase tracking-widest text-primary/70 font-mono">Get In Touch</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Let&apos;s Work Together</h2>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            I&apos;m always interested in hearing about new projects and opportunities. Feel free to reach out!
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <a
            href="mailto:ty49189@gmail.com"
            className="group flex flex-col items-center gap-4 p-8 bg-card rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all"
          >
            <div className="text-5xl group-hover:scale-110 transition-transform">✉</div>
            <div className="text-center">
              <h3 className="font-semibold text-foreground mb-1">Email</h3>
              <p className="text-foreground/70 text-sm">ty49189@gmail.com</p>
            </div>
          </a>

          <a
            href="https://linkedin.com/in/tarun-yadav-37094337b"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 p-8 bg-card rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all"
          >
            <div className="text-5xl group-hover:scale-110 transition-transform">💼</div>
            <div className="text-center">
              <h3 className="font-semibold text-foreground mb-1">LinkedIn</h3>
              <p className="text-foreground/70 text-sm">Connect with me</p>
            </div>
          </a>

          <a
            href="https://github.com/ty49189-byte"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center gap-4 p-8 bg-card rounded-xl border border-border hover:border-primary hover:bg-primary/5 transition-all"
          >
            <div className="text-5xl group-hover:scale-110 transition-transform">{'</>'}</div>
            <div className="text-center">
              <h3 className="font-semibold text-foreground mb-1">GitHub</h3>
              <p className="text-foreground/70 text-sm">Check out my code</p>
            </div>
          </a>
        </div>

        <div className="bg-background border border-border rounded-xl p-8 md:p-12 text-center space-y-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">Open for Collaborations</h3>
            <p className="text-foreground/70">
              Whether you have a project idea, need a freelance developer, or just want to chat about tech, I&apos;m here for it.
            </p>
          </div>
          <a
            href="mailto:your.email@example.com"
            className="inline-flex px-8 py-3 bg-primary text-primary-foreground font-semibold rounded-lg hover:bg-primary/90 transition-colors"
          >
            Send Me an Email
          </a>
        </div>

        <footer className="mt-16 pt-8 border-t border-border text-center text-foreground/50 space-y-4">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm">
            <a href="https://github.com/ty49189-byte" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              GitHub
            </a>
            <span>•</span>
            <a href="https://linkedin.com/in/tarun-yadav-37094337b" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              LinkedIn
            </a>
            <span>•</span>
            <a href="https://twitter.com/ty49189" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              Twitter
            </a>
            <span>•</span>
            <a href="mailto:ty49189@gmail.com" className="hover:text-primary transition-colors">
              Email
            </a>
          </div>
          <p className="text-sm">
            © {new Date().getFullYear()} Tarun Yadav. All rights reserved. Built with Next.js and Tailwind CSS.
          </p>
        </footer>
      </div>
    </section>
  );
}
