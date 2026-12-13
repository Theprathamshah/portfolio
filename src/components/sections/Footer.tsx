import { GitHubIcon, LinkedInIcon, LeetCodeIcon } from '../ui/Icons';
import { contactInfo, socialLinks } from '@/data/portfolio';

const iconMap = {
  github: GitHubIcon,
  linkedin: LinkedInIcon,
  leetcode: LeetCodeIcon,
};

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-6 mt-6 border-t border-retro-black/5 dark:border-white/5">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-retro-gray dark:text-retro-paper/60">
            © {currentYear} Pratham Shah
          </p>

          <div className="flex items-center gap-4">
            <a
              href={`mailto:${contactInfo.email}`}
              className="text-retro-gray dark:text-retro-paper/60 hover:text-retro-orange transition-colors"
              aria-label="Email"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
            {socialLinks.map((link) => {
              const Icon = iconMap[link.icon as keyof typeof iconMap];
              return (
                <a
                  key={link.name}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-retro-gray dark:text-retro-paper/60 hover:text-retro-orange transition-colors"
                  aria-label={link.name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
};
