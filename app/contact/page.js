import PageView from '@/components/PageView';
import { defaultPages } from '@/lib/defaultPages';
import { pageMeta } from '@/lib/seo';

export const metadata = pageMeta({
  title: 'Contact',
  description:
    'Écrivez à un conseiller Nature et Vie par e-mail ou sur WhatsApp, prenez rendez-vous en visio ou rendez-nous visite à Angré, Abidjan.',
  path: '/contact/',
});

export default function Contact() {
  return <PageView slug="contact" fallback={defaultPages.contact} />;
}
