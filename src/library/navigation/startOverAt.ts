import type { Href, useRouter } from 'expo-router';

type AppRouter = ReturnType<typeof useRouter>;

export function startOverAt(router: AppRouter, href: Href): void {
  if (router.canDismiss()) router.dismissAll();
  router.replace(href);
}
