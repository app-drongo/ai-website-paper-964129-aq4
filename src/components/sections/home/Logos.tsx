'use client';

import { useEffect, useRef, useState } from 'react';

const DEFAULT_LOGOS = {
  label: 'Trusted by',
  logos: [
    { name: 'Linear', id: 'linear' },
    { name: 'Vercel', id: 'vercel' },
    { name: 'Stripe', id: 'stripe' },
    { name: 'Notion', id: 'notion' },
    { name: 'Figma', id: 'figma' },
    { name: 'Slack', id: 'slack' },
  ],
} as const;

type LogosProps = Partial<typeof DEFAULT_LOGOS>;

export default function Logos(props: LogosProps) {
  const config = { ...DEFAULT_LOGOS, ...props };
  const [isHovered, setIsHovered] = useState<string | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      id="logos"
      className="bg-muted/30 text-foreground py-12 sm:py-16 border-y border-border overflow-hidden"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-xs uppercase tracking-widest text-muted-foreground mb-8 font-medium">
          <span data-editable="label">{config.label}</span>
        </p>
      </div>

      <div
        ref={containerRef}
        className="relative flex overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="flex animate-marquee gap-16 sm:gap-20 lg:gap-24">
          {[...config.logos, ...config.logos].map((logo, idx) => (
            <div
              key={`${logo.id}-${idx}`}
              className="flex items-center justify-center min-w-[120px] sm:min-w-[140px]"
              onMouseEnter={() => setIsHovered(logo.id)}
              onMouseLeave={() => setIsHovered(null)}
            >
              <div
                className={`transition-all duration-300 ${
                  isHovered === logo.id ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-60'
                }`}
                data-editable={`logos[${idx % config.logos.length}]`}
              >
                <LogoSVG name={logo.id} />
              </div>
            </div>
          ))}
        </div>

        <div className="flex animate-marquee gap-16 sm:gap-20 lg:gap-24" aria-hidden="true">
          {[...config.logos, ...config.logos].map((logo, idx) => (
            <div
              key={`${logo.id}-dup-${idx}`}
              className="flex items-center justify-center min-w-[120px] sm:min-w-[140px]"
              onMouseEnter={() => setIsHovered(logo.id)}
              onMouseLeave={() => setIsHovered(null)}
            >
              <div
                className={`transition-all duration-300 ${
                  isHovered === logo.id ? 'opacity-100 scale-105' : 'opacity-40 hover:opacity-60'
                }`}
              >
                <LogoSVG name={logo.id} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
        .animate-marquee {
          animation: marquee 40s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}

function LogoSVG({ name }: { name: string }) {
  const className = 'h-6 sm:h-7 w-auto fill-foreground';

  const logos: Record<string, JSX.Element> = {
    linear: (
      <svg className={className} viewBox="0 0 100 100" aria-label="Linear">
        <path d="M1.22 61.44a48.5 48.5 0 0 1 37.34-37.34l61.44 61.44a48.5 48.5 0 0 1-37.34 37.34L1.22 61.44Z" />
        <circle cx="50" cy="50" r="48.5" fillOpacity="0.2" />
      </svg>
    ),
    vercel: (
      <svg className={className} viewBox="0 0 116 100" aria-label="Vercel">
        <path fillRule="evenodd" d="M57.5 0L115 100H0L57.5 0z" />
      </svg>
    ),
    stripe: (
      <svg className={className} viewBox="0 0 60 25" aria-label="Stripe">
        <path d="M59.64 14.28h-8.06c.19 1.93 1.6 2.55 3.2 2.55 1.64 0 2.96-.37 4.05-.95v3.32a8.33 8.33 0 0 1-4.56 1.1c-4.01 0-6.83-2.5-6.83-7.48 0-4.19 2.39-7.52 6.3-7.52 3.92 0 5.96 3.28 5.96 7.5 0 .4-.04 1.26-.06 1.48zm-5.92-5.62c-1.03 0-2.17.73-2.17 2.58h4.25c0-1.85-1.07-2.58-2.08-2.58zM40.95 20.3c-1.44 0-2.32-.6-2.9-1.04l-.02 4.63-4.12.87V5.57h3.76l.08 1.02a4.7 4.7 0 0 1 3.23-1.29c2.9 0 5.62 2.6 5.62 7.4 0 5.23-2.7 7.6-5.65 7.6zM40 9.17c-.74 0-1.42.27-1.96.72l.04 6.36c.49.37 1.17.65 1.92.65 1.51 0 2.54-1.68 2.54-3.89 0-2.16-1.01-3.84-2.54-3.84zM28.24 5.57h4.13v14.44h-4.13V5.57zm0-5.13L32.37 0v3.36l-4.13.88V.44zm-4.32 9.35v10.22H19.8V5.57h3.7l.12 1.22c1-1.77 3.07-1.41 3.62-1.22v3.79c-.52-.17-2.29-.45-3.32.43zm-8.55 4.72c0 2.43 2.6 1.68 3.12 1.46v3.36c-.55.3-1.54.54-2.89.54a4.15 4.15 0 0 1-4.27-4.24l.01-10.44-3.17.67V5.57h3.17V2.96l4.02-.85v3.46h3.12V9.1h-3.12l.01 5.41zM2.97 11.12c0-.81.68-1.14 1.8-1.14 1.06 0 2.47.32 3.53.89V7.15a9.94 9.94 0 0 0-3.53-.63c-2.9 0-4.82 1.51-4.82 4.01 0 3.92 5.4 3.29 5.4 4.98 0 .96-.83 1.27-2 1.27-1.22 0-2.79-.5-4.03-1.18v3.77c1.37.59 2.76.94 4.03.94 2.97 0 5-1.46 5-4.02 0-4.23-5.38-3.47-5.38-5.17z" />
      </svg>
    ),
    notion: (
      <svg className={className} viewBox="0 0 100 100" aria-label="Notion">
        <path d="M6.017 4.313l55.333-4.087c6.797-.583 8.543-.19 12.817 2.917l17.663 12.443c2.913 2.14 3.883 2.723 3.883 5.053v68.243c0 4.277-1.553 6.807-6.99 7.193L24.467 99.967c-4.08.193-6.023-.39-8.16-3.113L3.3 79.94c-2.333-3.113-3.3-5.443-3.3-8.167V11.113c0-3.497 1.553-6.413 6.017-6.8z" />
        <path
          fill="currentColor"
          fillOpacity="0.2"
          d="M61.35.227l-55.333 4.087C1.553 4.7 0 7.617 0 11.113v60.66c0 2.723.967 5.053 3.3 8.167l13.007 16.913c2.137 2.723 4.08 3.307 8.16 3.113l64.257-3.89c5.433-.387 6.99-2.917 6.99-7.193V20.64c0-2.21-.873-2.847-3.443-4.733L74.167 3.143c-4.273-3.107-6.02-3.5-12.817-2.917zM25.92 19.523c-5.247.353-6.437.433-9.417-1.99L8.927 11.507c-.77-.78-.383-1.753 1.557-1.947l53.193-3.887c4.467-.39 6.793 1.167 8.54 2.527l9.123 6.61c.39.197 1.36 1.36.193 1.36l-54.933 3.307-.68.047zM19.803 88.3V30.367c0-2.53.78-3.697 3.1-3.893L81 22.78c2.14-.193 3.107 1.167 3.107 3.693v57.547c0 2.53-.39 4.67-3.883 4.863l-56.533 3.313c-3.497.193-5.887-.973-5.887-3.897zm55.166-54.827c.39 1.75 0 3.5-1.75 3.7l-2.72.513v42.617c-2.333 1.26-4.473 1.947-6.23 1.947-2.913 0-3.65-.927-5.82-3.65L41.583 48.067v28.983l5.633 1.263s0 3.5-4.857 3.5l-13.39.78c-.39-.78 0-2.723 1.357-3.11l3.497-.927V40.1l-4.857-.39c-.39-1.75.58-4.277 3.3-4.473l14.357-.967 18.477 28.213V37.357l-4.663-.583c-.39-2.143 1.163-3.7 3.103-3.89l13.4-.813z"
        />
      </svg>
    ),
    figma: (
      <svg className={className} viewBox="0 0 38 57" aria-label="Figma">
        <path d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z" />
        <path fillOpacity="0.8" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z" />
        <path fillOpacity="0.6" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z" />
        <path fillOpacity="0.4" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z" />
        <path fillOpacity="0.2" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z" />
      </svg>
    ),
    slack: (
      <svg className={className} viewBox="0 0 54 54" aria-label="Slack">
        <path d="M19.712.133a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386h5.376V5.52A5.381 5.381 0 0 0 19.712.133m0 14.365H5.376A5.381 5.381 0 0 0 0 19.884a5.381 5.381 0 0 0 5.376 5.387h14.336a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386" />
        <path
          fillOpacity="0.8"
          d="M53.76 19.884a5.381 5.381 0 0 0-5.376-5.386 5.381 5.381 0 0 0-5.376 5.386v5.387h5.376a5.381 5.381 0 0 0 5.376-5.387m-14.336 0V5.52A5.381 5.381 0 0 0 34.048.133a5.381 5.381 0 0 0-5.376 5.387v14.364a5.381 5.381 0 0 0 5.376 5.387 5.381 5.381 0 0 0 5.376-5.387"
        />
        <path
          fillOpacity="0.6"
          d="M34.048 54a5.381 5.381 0 0 0 5.376-5.387 5.381 5.381 0 0 0-5.376-5.386h-5.376v5.386A5.381 5.381 0 0 0 34.048 54m0-14.365h14.336a5.381 5.381 0 0 0 5.376-5.386 5.381 5.381 0 0 0-5.376-5.387H34.048a5.381 5.381 0 0 0-5.376 5.387 5.381 5.381 0 0 0 5.376 5.386"
        />
        <path
          fillOpacity="0.4"
          d="M0 34.249a5.381 5.381 0 0 0 5.376 5.386 5.381 5.381 0 0 0 5.376-5.386v-5.387H5.376A5.381 5.381 0 0 0 0 34.25m14.336-.001v14.364A5.381 5.381 0 0 0 19.712 54a5.381 5.381 0 0 0 5.376-5.387V34.249a5.381 5.381 0 0 0-5.376-5.387 5.381 5.381 0 0 0-5.376 5.387"
        />
      </svg>
    ),
  };

  return logos[name] || <span className="text-sm font-medium">{name}</span>;
}
