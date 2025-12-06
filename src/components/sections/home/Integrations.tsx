'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_INTEGRATIONS = {
  label: 'Integrations',
  title: 'The Universal API for Content.',
  description:
    "Connect your brand to the entire internet. From short-form video on TikTok to professional threads on LinkedIn. Paper handles the API handshakes so you don't have to.",
  platforms: [
    { name: 'X', icon: '𝕏' },
    { name: 'LinkedIn', icon: 'in' },
    { name: 'Meta', icon: 'f' },
    { name: 'TikTok', icon: '♪' },
    { name: 'Pinterest', icon: 'P' },
    { name: 'YouTube', icon: '▶' },
    { name: 'Threads', icon: '@' },
    { name: 'Instagram', icon: '◎' },
    { name: 'Bluesky', icon: '☁' },
    { name: 'Mastodon', icon: 'M' },
    { name: 'Slack', icon: '#' },
    { name: 'Discord', icon: '◆' },
  ],
} as const;

type IntegrationsProps = Partial<typeof DEFAULT_INTEGRATIONS>;

export default function Integrations(props: IntegrationsProps) {
  const config = { ...DEFAULT_INTEGRATIONS, ...props };
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="integrations"
      className="relative bg-background text-foreground py-24 sm:py-32 lg:py-40 overflow-hidden"
    >
      {/* Subtle grid texture */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left: Copy */}
          <div className="space-y-6">
            <span
              className="inline-block text-xs font-medium uppercase tracking-[0.05em] text-muted-foreground"
              data-editable="label"
            >
              {config.label}
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-foreground">
              <span data-editable="title">{config.title}</span>
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-lg">
              <span data-editable="description">{config.description}</span>
            </p>
          </div>

          {/* Right: Integration Mesh */}
          <div className="relative flex items-center justify-center min-h-[400px] lg:min-h-[500px]">
            {/* Center Logo */}
            <div className="absolute z-10 w-16 h-16 sm:w-20 sm:h-20 rounded-xl bg-foreground flex items-center justify-center shadow-lg">
              <span className="text-2xl sm:text-3xl font-semibold text-background">P</span>
              {/* Pulse effect */}
              <div className="absolute inset-0 rounded-xl bg-foreground animate-ping opacity-20" />
            </div>

            {/* Platform nodes in a circle */}
            {config.platforms.map((platform, idx) => {
              const angle = (idx / config.platforms.length) * 2 * Math.PI - Math.PI / 2;
              const radius = 160;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;

              return (
                <div
                  key={platform.name}
                  className="absolute transition-all duration-700"
                  style={{
                    transform: `translate(${x}px, ${y}px)`,
                    opacity: isVisible ? 1 : 0,
                    transitionDelay: `${idx * 50}ms`,
                  }}
                >
                  {/* Connection line */}
                  <svg
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none"
                    width="320"
                    height="320"
                    style={{ transform: 'translate(-50%, -50%)' }}
                  >
                    <line
                      x1="160"
                      y1="160"
                      x2={160 - x}
                      y2={160 - y}
                      className="stroke-border"
                      strokeWidth="1"
                      strokeDasharray="4 4"
                      style={{
                        opacity: isVisible ? 0.4 : 0,
                        transition: 'opacity 0.6s ease',
                        transitionDelay: `${idx * 50 + 200}ms`,
                      }}
                    />
                    {/* Animated pulse dot */}
                    {isVisible && (
                      <circle
                        r="3"
                        className="fill-muted-foreground"
                        style={{
                          animation: `pulse-along-${idx} 3s ease-in-out infinite`,
                          animationDelay: `${idx * 0.25}s`,
                        }}
                      >
                        <animateMotion
                          dur="3s"
                          repeatCount="indefinite"
                          begin={`${idx * 0.25}s`}
                          path={`M160,160 L${160 - x},${160 - y}`}
                        />
                      </circle>
                    )}
                  </svg>

                  {/* Platform node */}
                  <div
                    className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-lg border border-border bg-card flex items-center justify-center transition-all duration-300 hover:border-foreground/20 hover:bg-accent group"
                    title={platform.name}
                  >
                    <span
                      className="text-sm sm:text-base font-medium text-muted-foreground group-hover:text-foreground transition-colors"
                      data-editable={`platforms[${idx}].icon`}
                    >
                      {platform.icon}
                    </span>
                    {/* Glow on hover */}
                    <div className="absolute inset-0 rounded-lg bg-foreground/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
