import type { OnboardingSlide } from '../domain/entities';

export const ONBOARDING_SLIDES: OnboardingSlide[] = [
  {
    id: '1',
    title: 'The Anti-Forgetting App',
    subtitle:
      "Welcome to our household's new memory. We're keeping track of everything so we can both relax and stay stocked.",
    illustrationType: 'welcome',
  },
  {
    id: '2',
    title: 'Just Add It To The List',
    subtitle:
      'If you think of it, put it here. It\'s the only place we check before shopping. No more "I thought you were getting that."',
    illustrationType: 'list',
  },
  {
    id: '3',
    title: 'Stop Checking the Same Shelf',
    subtitle:
      "We know what's low without opening the pantry for the tenth time. When it's low, it auto-moves to the shopping list.",
    illustrationType: 'inventory',
  },
];
