'use client';

import { useRouter } from 'next/navigation';
import { Button, ButtonProps } from 'primereact/button';
import { MouseEvent, PropsWithChildren, useCallback, useRef, useState } from 'react';

type NavigateOptions = NonNullable<Parameters<ReturnType<typeof useRouter>['push']>[1]>;
type PrefetchOptions = NonNullable<Parameters<ReturnType<typeof useRouter>['prefetch']>[1]>;
type NavigateMethod = 'push' | 'replace';

type Props = PropsWithChildren<
  {
    href: string;
    navigateMethod?: NavigateMethod;
    navigateOptions?: NavigateOptions;
    prefetchOptions?: PrefetchOptions;
  } & ButtonProps
>;

export function LinkButton({
  href: targetHref,
  children,
  onClick,
  onMouseEnter,
  navigateMethod = 'push',
  navigateOptions,
  prefetchOptions,
  loading: providedLoadingStatus,
  ...props
}: Props) {
  const router = useRouter();
  const prefetchCalled = useRef<boolean>(false);
  const [isNavigating, setIsNavigating] = useState(false);

  const navigateToTarget = useCallback(
    (ev: MouseEvent<HTMLButtonElement>) => {
      const navigate: (typeof router)['push'] = router[navigateMethod];
      setIsNavigating(true);
      navigate(targetHref, navigateOptions);

      if (onClick) onClick(ev);
    },
    [router],
  );

  const prefetchTarget = useCallback(
    (ev: MouseEvent<HTMLButtonElement>) => {
      if (prefetchCalled.current) return;
      router.prefetch(targetHref, prefetchOptions);
      prefetchCalled.current = true;

      if (onMouseEnter) onMouseEnter(ev);
    },
    [router],
  );

  return (
    <Button
      {...props}
      onClick={navigateToTarget}
      onMouseEnter={prefetchTarget}
      loading={providedLoadingStatus !== undefined ? providedLoadingStatus : isNavigating}
    >
      {children}
    </Button>
  );
}
