'use client';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Check } from 'lucide-react';
import { useState } from 'react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_PRICING = {
  label: 'Pricing',
  title: 'Transparent infrastructure pricing',
  subtitle: 'No hidden fees. No surprises. Scale as you grow.',
  billingToggleMonthly: 'Monthly',
  billingToggleYearly: 'Yearly',
  plans: [
    {
      name: 'Starter',
      description: 'For individuals',
      priceMonthly: '$0',
      priceYearly: '$0',
      period: '/month',
      ctaText: 'Start free',
      ctaHref: '/signup',
      featured: false,
      features: ['3 social accounts', 'Basic scheduling', '7-day analytics'],
    },
    {
      name: 'Growth',
      description: 'For growing teams',
      priceMonthly: '$29',
      priceYearly: '$24',
      period: '/month',
      ctaText: 'Start trial',
      ctaHref: '/signup/growth',
      featured: true,
      features: ['12 social accounts', 'Smart queues', 'Team collaboration'],
    },
    {
      name: 'Agency',
      description: 'For organizations',
      priceMonthly: '$99',
      priceYearly: '$79',
      period: '/month',
      ctaText: 'Talk to sales',
      ctaHref: '/contact',
      featured: false,
      features: ['Unlimited accounts', 'White-label reports', 'Dedicated support'],
    },
  ],
} as const;

type PricingProps = Partial<typeof DEFAULT_PRICING>;

export default function Pricing(props: PricingProps) {
  const config = { ...DEFAULT_PRICING, ...props };
  const navigate = useSmartNavigation();
  const [isYearly, setIsYearly] = useState(false);

  return (
    <section id="pricing" className="bg-background text-foreground py-24 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        <div className="text-center mb-16">
          <span
            data-editable="label"
            className="text-xs font-medium uppercase tracking-widest text-muted-foreground"
          >
            {config.label}
          </span>
          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
            <span data-editable="title">{config.title}</span>
          </h2>
          <p className="mt-4 text-muted-foreground max-w-xl mx-auto">
            <span data-editable="subtitle">{config.subtitle}</span>
          </p>

          <div className="mt-8 inline-flex items-center rounded-md border border-border p-1 bg-muted/50">
            <button
              onClick={() => setIsYearly(false)}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                !isYearly ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <span data-editable="billingToggleMonthly">{config.billingToggleMonthly}</span>
            </button>
            <button
              onClick={() => setIsYearly(true)}
              className={`px-4 py-2 text-sm font-medium rounded transition-colors ${
                isYearly ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <span data-editable="billingToggleYearly">{config.billingToggleYearly}</span>
            </button>
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {config.plans.map((plan, idx) => (
            <Card
              key={idx}
              className={`relative transition-all duration-300 ${
                plan.featured
                  ? 'border-foreground/20 shadow-lg scale-[1.02] bg-card'
                  : 'border-border bg-card hover:border-border/80'
              }`}
            >
              {plan.featured && (
                <div className="absolute -inset-px rounded-xl bg-gradient-to-b from-foreground/5 to-transparent pointer-events-none" />
              )}
              <CardHeader className="pb-4">
                <p className="text-sm text-muted-foreground">
                  <span data-editable={`plans[${idx}].description`}>{plan.description}</span>
                </p>
                <h3 className="text-lg font-medium mt-1">
                  <span data-editable={`plans[${idx}].name`}>{plan.name}</span>
                </h3>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-4xl font-semibold tracking-tight">
                    <span
                      data-editable={`plans[${idx}].${isYearly ? 'priceYearly' : 'priceMonthly'}`}
                    >
                      {isYearly ? plan.priceYearly : plan.priceMonthly}
                    </span>
                  </span>
                  <span className="text-sm text-muted-foreground">
                    <span data-editable={`plans[${idx}].period`}>{plan.period}</span>
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-0">
                <Button
                  onClick={() => navigate(plan.ctaHref)}
                  data-editable-href={`plans[${idx}].ctaHref`}
                  data-href={plan.ctaHref}
                  className={`w-full ${
                    plan.featured
                      ? 'bg-foreground text-background hover:bg-foreground/90'
                      : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                  }`}
                  variant={plan.featured ? 'default' : 'secondary'}
                >
                  <span data-editable={`plans[${idx}].ctaText`}>{plan.ctaText}</span>
                </Button>
                <ul className="mt-6 space-y-3">
                  {plan.features.map((feature, featureIdx) => (
                    <li key={featureIdx} className="flex items-center gap-3 text-sm">
                      <Check className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                      <span data-editable={`plans[${idx}].features[${featureIdx}]`}>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
