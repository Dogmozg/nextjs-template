'use client';

import { type PropsWithChildren, useEffect } from 'react';
import {
  initData,
  miniApp,
  useLaunchParams,
  useSignal,
  mockTelegramEnv,
} from '@tma.js/sdk-react';
import { TonConnectUIProvider } from '@tonconnect/ui-react';
import { AppRoot } from '@telegram-apps/telegram-ui';

import { ErrorBoundary } from '@/components/ErrorBoundary';
import { ErrorPage } from '@/components/ErrorPage';
import { useDidMount } from '@/hooks/useDidMount';
import { setLocale } from '@/core/i18n/locale';

import './styles.css';

// Если мы открыты не в Telegram (например, в браузере для проверки РСЯ),
// мы принудительно включаем имитацию (mock), чтобы не было ошибки.
if (typeof window !== 'undefined') {
  const isTMA = 
    window.location.hash.includes('tgWebAppData') || 
    (window as any).TelegramWebviewProxy !== undefined || 
    (window as any).Telegram?.WebApp?.initData !== undefined;

  if (!isTMA) {
    try {
      mockTelegramEnv({
        launchParams: {
          tgWebAppPlatform: 'tdesktop',
          tgWebAppVersion: '6.0',
          tgWebAppThemeParams: {
            bg_color: '#ffffff',
            text_color: '#000000',
          },
        },
      });
    } catch (e) {
      console.warn('Mock failed', e);
    }
  }
}

function RootInner({ children }: PropsWithChildren) {
  const lp = useLaunchParams();

  const isDark = useSignal(miniApp.isDark);
  const initDataUser = useSignal(initData.user);

  // Set the user locale.
  useEffect(() => {
    initDataUser && setLocale(initDataUser.language_code);
  }, [initDataUser]);

  return (
    <TonConnectUIProvider manifestUrl="/tonconnect-manifest.json">
      <AppRoot
        appearance={isDark ? 'dark' : 'light'}
        platform={
          ['macos', 'ios'].includes(lp.tgWebAppPlatform) ? 'ios' : 'base'
        }
      >
        {children}
      </AppRoot>
    </TonConnectUIProvider>
  );
}

export function Root(props: PropsWithChildren) {
  // Unfortunately, Telegram Mini Apps does not allow us to use all features of
  // the Server Side Rendering. That's why we are showing loader on the server
  // side.
  const didMount = useDidMount();

  return didMount ? (
    <ErrorBoundary fallback={ErrorPage}>
      <RootInner {...props} />
    </ErrorBoundary>
  ) : (
    <div className="root__loading">Loading</div>
  );
}