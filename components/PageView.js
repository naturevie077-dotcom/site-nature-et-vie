'use client';

import { BlockList } from './blocks';
import { useBlocks } from './SiteProvider';

// Page du site : blocs d'origine d'abord (rendu statique), puis version publiée depuis l'administration.
export default function PageView({ slug, fallback }) {
  const blocks = useBlocks(slug, fallback);
  return (
    <main>
      <BlockList blocks={blocks} slug={slug} />
    </main>
  );
}
