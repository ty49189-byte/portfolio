'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const HERO_IMAGES = [
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20May%2027%2C%202026%2C%2005_44_13%20PM-wc68C5U8848wh3xYha32gDz93SAqkz.png',
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20May%2027%2C%202026%2C%2005_44_02%20PM-tHj55u4Z5XhekUnRNSXnNleKK5r3hV.png',
  'https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ChatGPT%20Image%20May%2027%2C%202026%2C%2005_43_47%20PM-S8hTdnvLqgJquqwSVeI3a7CiDegMAz.png',
];

export function HeroSection() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen pt-20 pb-12 px-4 sm:px-6 lg:px-8 flex items-center">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div>
              <p className="text-sm uppercase tracking-widest text-primary/70 mb-4 font-mono">
                Available for opportunities
              </p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold font-mono leading-tight">
                <span className="text-primary">{'<'}</span>
                <br />
                Tarun
                <br />
                Yadav
                <br />
                <span className="text-primary">{'/>'}</span>
              </h1>
            </div>

            <p className="text-lg text-foreground/80 max-w-xl leading-relaxed">
              Full-stack developer crafting powerful web applications, real-time collaboration tools, and diving into robotics & electronics. Specializing in MERN stack, WebRTC, and building projects that matter.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link
                href="#projects"
                className="inline-flex items-center justify-center px-6 py-3 bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors rounded-lg"
              >
                View My Projects
              </Link>
              <a
                href="https://github.com/yourgithubusername"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary hover:bg-primary/10 transition-colors rounded-lg font-semibold"
              >
                GitHub Profile
              </a>
            </div>

            <div className="pt-8 flex gap-6">
              <a
                href="https://linkedin.com/in/yourlinkedinprofile"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all"
                aria-label="LinkedIn"
              >
                <span className="text-xl">in</span>
              </a>
              <a
                href="mailto:your.email@example.com"
                className="w-12 h-12 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all"
                aria-label="Email"
              >
                <span className="text-xl">✉</span>
              </a>
              <a
                href="https://twitter.com/yourTwitterHandle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-lg border border-border flex items-center justify-center hover:bg-primary/10 hover:border-primary transition-all"
                aria-label="Twitter"
              >
                <span className="text-xl">𝕏</span>
              </a>
            </div>
          </div>

          {/* Right Image - Rotating */}
          <div className="relative h-96 md:h-screen -mx-4 md:mx-0 flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              {HERO_IMAGES.map((image, index) => (
                <div
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-1000 flex items-center justify-center ${
                    index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="w-64 h-64 md:w-80 md:h-80 relative rounded-full overflow-hidden border-4 border-primary/30 shadow-2xl">
                    <Image
                      src={image}
                      alt="Tarun Yadav"
                      fill
                      className="object-cover"
                      priority={index === 0}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
