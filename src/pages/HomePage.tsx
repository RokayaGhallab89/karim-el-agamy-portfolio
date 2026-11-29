import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SixDoors } from '../components/SixDoors';
import { HomeIntro } from '../components/HomeIntro';

export function HomePage() {
  const [searchParams] = useSearchParams();
  const isIntroView = searchParams.get('view') === 'intro';

  useEffect(() => {
    document.title = isIntroView
      ? 'Home — Karim El Agamy'
      : 'Karim El Agamy — Video Editor';
  }, [isIntroView]);

  if (isIntroView) {
    return <HomeIntro />;
  }

  return <SixDoors />;
}
