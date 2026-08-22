import { createFileRoute } from '@tanstack/react-router';
import { AdminPortalPage } from '@/components/pages/AdminPortalPage';

export const Route = createFileRoute('/admin/portal')({
  component: AdminPortalPage,
  head: () => ({
    meta: [
      { title: 'நிர்வாக போர்ட்டல் | தமிழ்மதி Admin Analytics' },
      { name: 'description', content: 'TamilMathi admin portal: user analytics, course progress and certificate tracking from the connected Google Sheet.' },
      { property: 'og:title', content: 'TamilMathi Admin Portal' },
      { property: 'og:description', content: 'User analytics, course progress and certificates for TamilMathi administrators.' },
      { property: 'og:type', content: 'website' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'robots', content: 'noindex' },
    ],
  }),
});
