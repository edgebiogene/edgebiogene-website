import PageView from '@/components/PageView';
import { getPage } from '@/lib/pages';
import { buildMetadata } from '@/lib/meta';

export const metadata = buildMetadata(getPage(''));

export default function Home() {
  return <PageView page={getPage('')} />;
}
