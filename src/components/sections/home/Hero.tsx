'use client';

import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';
import { useEffect, useState } from 'react';

const DEFAULT_HERO = {
  headline: 'The social infrastructure for modern teams.',
  subheadline:
    'Schedule, synchronize, and analyze across 12 platforms. Experience the calmness of Paper.',
  primaryCtaText: 'Start for free',
  primaryCtaHref: '/signup',
  secondaryCtaText: 'Talk to sales',
  secondaryCtaHref: '/contact',
  platforms: ['Twitter', 'LinkedIn', 'Instagram'],
} as const;

type HeroProps = Partial<typeof DEFAULT_HERO>;

export default function Hero(props: HeroProps) {
  const config = { ...DEFAULT_HERO, ...props };
  const navigate = useSmartNavigation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="hero"
      className="relative min-h-screen bg-background text-foreground overflow-hidden"
    >
      {/* Subtle dot grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Vignette fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background/50" />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center min-h-screen py-20 lg:py-32">
          {/* Main content */}
          <div
            className={`max-w-3xl mx-auto text-center transition-all duration-700 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
            }`}
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight text-foreground leading-[1.1]">
              <span data-editable="headline">{config.headline}</span>
            </h1>

            <p
              className={`mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed transition-all duration-700 delay-100 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <span data-editable="subheadline">{config.subheadline}</span>
            </p>

            {/* CTA Buttons */}
            <div
              className={`mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 transition-all duration-700 delay-200 ease-out ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'
              }`}
            >
              <Button
                onClick={() => navigate(config.primaryCtaHref)}
                data-editable-href="primaryCtaHref"
                data-href={config.primaryCtaHref}
                className="bg-foreground text-background hover:bg-foreground/90 px-6 py-3 h-auto text-base font-medium rounded-md"
              >
                <span data-editable="primaryCtaText">{config.primaryCtaText}</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                onClick={() => navigate(config.secondaryCtaHref)}
                data-editable-href="secondaryCtaHref"
                data-href={config.secondaryCtaHref}
                className="border-border bg-transparent text-foreground hover:bg-accent px-6 py-3 h-auto text-base font-medium rounded-md"
              >
                <span data-editable="secondaryCtaText">{config.secondaryCtaText}</span>
              </Button>
            </div>
          </div>

          {/* Floating UI Visualization */}
          <div
            className={`mt-16 lg:mt-24 w-full max-w-2xl mx-auto transition-all duration-1000 delay-300 ease-out ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}
          >
            <div className="relative">
              {/* Composer Card */}
              <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
                {/* Input area */}
                <div className="bg-muted/50 rounded-lg p-4 border border-border">
                  <p className="text-sm text-muted-foreground">
                    Launching V2 today. The future of social scheduling is here.
                  </p>
                </div>

                {/* Platform pills */}
                <div className="mt-4 flex items-center gap-2">
                  {config.platforms.map((platform, idx) => (
                    <span
                      key={idx}
                      data-editable={`platforms[${idx}]`}
                      className="inline-flex items-center px-3 py-1.5 bg-secondary text-secondary-foreground text-xs font-medium rounded-md border border-border"
                    >
                      {platform}
                    </span>
                  ))}
                </div>

                {/* Action bar */}
                <div className="mt-4 flex items-center justify-between pt-4 border-t border-border">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Play className="h-4 w-4" />
                    <span className="text-xs font-medium uppercase tracking-wide">
                      Ready to publish
                    </span>
                  </div>
                  <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-3 -right-3 h-6 w-6 border border-border rounded-md bg-background" />
              <div className="absolute -bottom-3 -left-3 h-6 w-6 border border-border rounded-md bg-background" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
