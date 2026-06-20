import Link from 'next/link';
import { ExternalLink, Github } from 'lucide-react';

const PROJECTS = [
  {
    id: 1,
    name: 'Synapse',
    description: 'Real-time WebRTC communication platform. Enables peer-to-peer video/audio calls with low latency. Built for seamless communication across the web.',
    technologies: ['WebRTC', 'React', 'Node.js', 'Socket.io', 'Express'],
    liveLink: 'https://synapse-live.example.com',
    githubLink: 'https://github.com/ty49189-byte/synapse',
    highlights: ['P2P Video Calls', 'Real-time Signaling', 'Screen Sharing']
  },
  {
    id: 2,
    name: 'Prodify',
    description: 'Comprehensive productivity and habit tracking application. Track daily habits, manage tasks, and visualize progress with intuitive analytics.',
    technologies: ['React', 'MongoDB', 'Express', 'Node.js', 'TypeScript'],
    liveLink: 'https://prodify-app.example.com',
    githubLink: 'https://prodify-roan.vercel',
    highlights: ['Habit Tracking', 'Task Management', 'Analytics Dashboard']
  },
  {
    id: 3,
    name: 'CodeSync',
    description: 'Live coding collaboration platform enabling real-time code editing and execution. Multiple users can code together with instant synchronization.',
    technologies: ['Socket.io', 'React', 'Node.js', 'Monaco Editor', 'Docker'],
    liveLink: 'https://codesync-collab.example.com',
    githubLink: 'https://github.com/ty49189-byte/code-sync',
    highlights: ['Live Collaboration', 'Code Execution', 'Real-time Sync']
  },
  {
    id: 4,
    name: 'Unbekannt',
    description: 'Anonymous opinion sharing platform where users can express themselves freely. Built with emphasis on privacy and community engagement.',
    technologies: ['Next.js', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveLink: 'https://unbekannt-app.example.com',
    githubLink: 'https://github.com/yourgithubusername/unbekannt',
    highlights: ['Anonymous Posts', 'Community Voting', 'Privacy First']
  },
  {
    id: 5,
    name: 'Cantilever',
    description: 'a platform to help civil engineers to measure the forces',
    technologies: ['Next.js', 'MongoDB', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    liveLink: 'https://cantilever-six.vercel.app',
    liveLink: 'https://cantilever-six.vercel.app',
    githubLink: 'https://github.com/eloncreates369/cantilever',
    highlights: ['efficient and faster measuring of shear force and bending moment']
  },
];

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div className="mb-16">
          <p className="text-sm uppercase tracking-widest text-primary/70 font-mono mb-2">Featured Projects</p>
          <h2 className="text-4xl sm:text-5xl font-bold">Projects I&apos;ve Built</h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group bg-background border border-border rounded-xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/10"
            >
              <div className="space-y-4">
                <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                  {project.name}
                </h3>

                <p className="text-foreground/70 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 pt-2">
                  {project.highlights.map((highlight) => (
                    <span
                      key={highlight}
                      className="inline-flex px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                    >
                      {highlight}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2 pt-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs text-foreground/50 font-mono">
                      #{tech}
                    </span>
                  ))}
                </div>

                <div className="flex gap-3 pt-6">
                  <a
                    href={project.liveLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors text-sm font-semibold"
                  >
                    <ExternalLink className="w-4 h-4" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:border-primary hover:bg-primary/10 transition-colors text-sm font-semibold"
                  >
                    <Github className="w-4 h-4" />
                    Source
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
