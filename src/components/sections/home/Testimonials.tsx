'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useState, useRef } from 'react';

const DEFAULT_TESTIMONIALS = {
  label: 'Testimonials',
  title: 'Trusted by modern teams',
  testimonials: [
    {
      quote:
        'Paper has completely silenced the chaos of our Monday mornings. The workflow is invisible—exactly how infrastructure should feel.',
      name: 'Sarah Chen',
      role: 'Head of Growth',
      company: 'Vercel',
      avatarUrl:
        'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face',
      avatarAlt: 'Sarah Chen portrait',
    },
    {
      quote:
        'We moved from three different tools to Paper. The omnichannel composer alone saved us 12 hours per week.',
      name: 'Marcus Webb',
      role: 'Content Director',
      company: 'Linear',
      avatarUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      avatarAlt: 'Marcus Webb portrait',
    },
    {
      quote:
        'Finally, a social tool that feels like it was built by engineers, for engineers. Clean, precise, reliable.',
      name: 'Elena Rodriguez',
      role: 'VP Marketing',
      company: 'Stripe',
      avatarUrl:
        'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
      avatarAlt: 'Elena Rodriguez portrait',
    },
  ],
} as const;

type TestimonialsProps = Partial<typeof DEFAULT_TESTIMONIALS>;

export default function Testimonials(props: TestimonialsProps) {
  const config = { ...DEFAULT_TESTIMONIALS, ...props };
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = () => {
    if (scrollRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
      setCanScrollLeft(scrollLeft > 0);
      setCanScrollRight(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const scrollAmount = 400;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth',
      });
      setTimeout(updateScrollState, 300);
    }
  };

  return (
    <section id="testimonials" className="bg-muted/30 text-foreground py-24 md:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12">
          <div>
            <span
              className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-3 block"
              data-editable="label"
            >
              {config.label}
            </span>
            <h2 className="text-3xl sm:text-4xl font-medium tracking-tight text-foreground">
              <span data-editable="title">{config.title}</span>
            </h2>
          </div>

          <div className="flex gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('left')}
              disabled={!canScrollLeft}
              className="h-10 w-10 rounded-full border-border bg-background hover:bg-accent disabled:opacity-30"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={() => scroll('right')}
              disabled={!canScrollRight}
              className="h-10 w-10 rounded-full border-border bg-background hover:bg-accent disabled:opacity-30"
              aria-label="Next testimonial"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        <div
          ref={scrollRef}
          onScroll={updateScrollState}
          className="flex gap-6 overflow-x-auto scrollbar-hide snap-x snap-mandatory pb-4 -mx-4 px-4"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {config.testimonials.map((testimonial, idx) => (
            <Card
              key={idx}
              className="flex-shrink-0 w-[340px] sm:w-[400px] snap-start bg-card border-border/50 rounded-xl"
            >
              <CardContent className="p-8">
                <blockquote className="mb-8">
                  <p
                    className="text-lg leading-relaxed text-foreground font-serif italic"
                    data-editable={`testimonials[${idx}].quote`}
                  >
                    "{testimonial.quote}"
                  </p>
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="relative h-12 w-12 rounded-full overflow-hidden bg-muted ring-1 ring-border">
                    <Image
                      src={testimonial.avatarUrl}
                      alt={testimonial.avatarAlt}
                      fill
                      className="object-cover grayscale"
                      data-editable-src={`testimonials[${idx}].avatarUrl`}
                    />
                  </div>
                  <div>
                    <p
                      className="font-medium text-foreground"
                      data-editable={`testimonials[${idx}].name`}
                    >
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      <span data-editable={`testimonials[${idx}].role`}>{testimonial.role}</span>
                      <span className="mx-1">·</span>
                      <span data-editable={`testimonials[${idx}].company`}>
                        {testimonial.company}
                      </span>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
