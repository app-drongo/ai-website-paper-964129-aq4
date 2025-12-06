'use client';

import { Separator } from '@/components/ui/separator';
import { Twitter, Linkedin, Github } from 'lucide-react';
import { useSmartNavigation } from '@/hooks/useSmartNavigation';

const DEFAULT_FOOTER = {
  tagline: 'Designed in San Francisco',
  copyright: '© 2024 Paper. All rights reserved.',
  columns: [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '/features' },
        { label: 'Pricing', href: '/pricing' },
        { label: 'Integrations', href: '/integrations' },
        { label: 'Changelog', href: '/changelog' },
      ],
    },
    {
      title: 'Company',
      links: [
        { label: 'About', href: '/about' },
        { label: 'Blog', href: '/blog' },
        { label: 'Careers', href: '/careers' },
        { label: 'Contact', href: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'Documentation', href: '/docs' },
        { label: 'Help Center', href: '/help' },
        { label: 'API Reference', href: '/api' },
        { label: 'Status', href: '/status' },
      ],
    },
    {
      title: 'Legal',
      links: [
        { label: 'Privacy', href: '/privacy' },
        { label: 'Terms', href: '/terms' },
        { label: 'Security', href: '/security' },
      ],
    },
  ],
  social: [
    { platform: 'twitter', href: 'https://twitter.com/paper' },
    { platform: 'linkedin', href: 'https://linkedin.com/company/paper' },
    { platform: 'github', href: 'https://github.com/paper' },
  ],
} as const;

type FooterProps = Partial<typeof DEFAULT_FOOTER>;

const SocialIcon = ({ platform }: { platform: string }) => {
  const iconClass = 'h-4 w-4';
  switch (platform) {
    case 'twitter':
      return <Twitter className={iconClass} />;
    case 'linkedin':
      return <Linkedin className={iconClass} />;
    case 'github':
      return <Github className={iconClass} />;
    default:
      return null;
  }
};

export default function Footer(props: FooterProps) {
  const config = { ...DEFAULT_FOOTER, ...props };
  const navigate = useSmartNavigation();

  return (
    <footer id="footer" className="bg-foreground text-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-8 lg:mb-0">
            <div className="flex flex-col gap-4">
              <span className="text-xl font-semibold tracking-tight">Paper</span>
              <p className="text-sm text-background/60" data-editable="tagline">
                {config.tagline}
              </p>
              {/* Social Links */}
              <div className="flex gap-3 mt-2">
                {config.social.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => navigate(item.href)}
                    data-editable-href={`social[${idx}].href`}
                    data-href={item.href}
                    className="p-2 rounded-md bg-background/10 hover:bg-background/20 transition-colors"
                    aria-label={`Follow us on ${item.platform}`}
                  >
                    <SocialIcon platform={item.platform} />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Navigation Columns */}
          {config.columns.map((column, colIdx) => (
            <div key={colIdx} className="flex flex-col gap-4">
              <h3
                className="text-sm font-medium uppercase tracking-wider text-background/40"
                data-editable={`columns[${colIdx}].title`}
              >
                {column.title}
              </h3>
              <nav className="flex flex-col gap-3">
                {column.links.map((link, linkIdx) => (
                  <button
                    key={linkIdx}
                    onClick={() => navigate(link.href)}
                    data-editable-href={`columns[${colIdx}].links[${linkIdx}].href`}
                    data-href={link.href}
                    className="text-sm text-background/60 hover:text-background transition-colors text-left"
                  >
                    <span data-editable={`columns[${colIdx}].links[${linkIdx}].label`}>
                      {link.label}
                    </span>
                  </button>
                ))}
              </nav>
            </div>
          ))}
        </div>

        <Separator className="my-12 bg-background/10" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/40" data-editable="copyright">
            {config.copyright}
          </p>
          <div className="flex items-center gap-1 text-xs text-background/30">
            <span>Infrastructure for the modern web</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
