import Header from '@/components/Header';
import EditorialHome from '@/components/EditorialHome';
import { getReleases, getSettings, getPages } from '@/lib/data';

export const revalidate = 0;

export default async function Home() {
  const [settings, releases, pages] = await Promise.all([getSettings(), getReleases(), getPages()]);
  const navPages = pages.map((page: any) => ({ id: String(page.id), title: String(page.title), slug: String(page.slug) }));
  return (
    <>
      <Header pages={navPages} />
      <EditorialHome settings={settings} releases={releases} pages={pages.map((page: any) => ({ id: String(page.id), title: String(page.title), slug: String(page.slug), hero_image: page.hero_image || null }))} />
    </>
  );
}
