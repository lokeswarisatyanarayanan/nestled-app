import { useRouter, type Href } from 'expo-router';

interface DevelopmentPanelRow {
  key: string;
  title: string;
  subtitle: string;
  onPress: () => void;
}

const START_ROUTE = '/' as Href;
const GALLERY_ROUTE = '/gallery' as Href;

export function useDevelopmentPanelScreen() {
  const router = useRouter();

  const rows: DevelopmentPanelRow[] = [
    {
      key: 'gallery',
      title: 'Component gallery',
      subtitle: 'Every component on paper and ink',
      onPress: () => router.push(GALLERY_ROUTE),
    },
  ];

  return {
    rows,
    goBack: () => (router.canGoBack() ? router.back() : router.replace(START_ROUTE)),
  };
}
