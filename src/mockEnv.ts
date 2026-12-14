import { mockTelegramEnv, isTMA, emitEvent } from '@tma.js/sdk-react';

// Включаем имитацию для всех окружений (включая Vercel), если мы не в Telegram
export async function mockEnv(): Promise<void> {
  return isTMA('complete').then((isTma) => {
    if (!isTma) {
      const themeParams = {
        accent_text_color: '#6ab2f2',
        bg_color: '#ffffff', // Поставил светлый фон, чтобы совпадало с твоим дизайном
        button_color: '#5288c1',
        button_text_color: '#ffffff',
        destructive_text_color: '#ec3942',
        header_bg_color: '#ffffff',
        hint_color: '#708499',
        link_color: '#6ab3f3',
        secondary_bg_color: '#f5f5f5',
        section_bg_color: '#ffffff',
        section_header_text_color: '#6ab3f3',
        subtitle_text_color: '#708499',
        text_color: '#000000', // Черный текст для светлой темы
      } as const;
      const noInsets = { left: 0, top: 0, bottom: 0, right: 0 } as const;
  
      mockTelegramEnv({
        onEvent(e, next) {
          if (e.name === 'web_app_request_theme') {
            return emitEvent('theme_changed', { theme_params: themeParams as any });
          }
          if (e.name === 'web_app_request_viewport') {
            return emitEvent('viewport_changed', {
              height: window.innerHeight,
              width: window.innerWidth,
              is_expanded: true,
              is_state_stable: true,
            });
          }
          if (e.name === 'web_app_request_content_safe_area') {
            return emitEvent('content_safe_area_changed', noInsets);
          }
          if (e.name === 'web_app_request_safe_area') {
            return emitEvent('safe_area_changed', noInsets);
          }
          next();
        },
        launchParams: new URLSearchParams([
          ['tgWebAppThemeParams', JSON.stringify(themeParams)],
          ['tgWebAppData', new URLSearchParams([
            ['auth_date', (new Date().getTime() / 1000 | 0).toString()],
            ['hash', 'some-hash'],
            ['signature', 'some-signature'],
            ['user', JSON.stringify({ id: 1, first_name: 'Vladislav' })],
          ]).toString()],
          ['tgWebAppVersion', '8.4'],
          ['tgWebAppPlatform', 'tdesktop'],
        ]),
      });
  
      console.info(
        '⚠️ Сайт открыт вне Telegram. Включена имитация для корректной работы.',
      );
    }
  });
}