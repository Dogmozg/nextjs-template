import { Page } from '@/components/Page';
import Link from 'next/link';

export default function Home() {
  return (
    <Page>
      <div className="flex flex-col gap-8 pb-10">
        
        {/* ===== ГЛАВНЫЙ ЭКРАН (HERO) ===== */}
        <section className="flex flex-col items-center text-center gap-4 pt-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
            <span>✨</span> Твой ежедневный помощник
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl text-gray-900 dark:text-white">
            Экономь время и силы <br />
            <span className="text-blue-600">каждый день</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mx-auto">
            Получай проверенные лайфхаки для продуктивности, финансов и порядка в жизни. Без воды и спама.
          </p>
          
          {/* Кнопка действия (Тут может быть ссылка на вашего бота или TON Connect) */}
          <button className="mt-2 w-full max-w-xs bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-lg active:scale-95">
            Открыть Лайфхак Дня
          </button>
        </section>

        {/* ===== МЕСТО ДЛЯ РЕКЛАМЫ РСЯ (ВЕРХНИЙ БЛОК) ===== */}
        <section className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center min-h-[120px]">
          <span className="text-xs text-gray-400 mb-2">Реклама</span>
          {/* ВСТАВЬТЕ СЮДА ВАШ КОД ОТ РСЯ (div и script) */}
          {/* Например: <div id="yandex_rtb_R-A-XXXXXX-1"></div> */}
          <div className="text-gray-400 text-sm italic">
            Здесь будет ваш рекламный блок
          </div>
        </section>

        {/* ===== БЛОК "ВОЗМОЖНОСТИ" ===== */}
        <section className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Что внутри?</h2>
          <div className="grid gap-3">
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4">
              <div className="text-2xl bg-blue-50 dark:bg-blue-900/30 p-2 rounded-lg">⏱️</div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Управление временем</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Техники Pomodoro, правило 2 минут и другие методы для фокуса.</p>
              </div>
            </div>
            
            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4">
              <div className="text-2xl bg-green-50 dark:bg-green-900/30 p-2 rounded-lg">💰</div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Финансовая грамотность</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Как экономить на покупках, не отказывая себе в главном.</p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-start gap-4">
              <div className="text-2xl bg-purple-50 dark:bg-purple-900/30 p-2 rounded-lg">🧠</div>
              <div>
                <h3 className="font-semibold text-gray-900 dark:text-white">Продуктивность</h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">Как успевать больше, уставая меньше. Практические советы.</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===== БЛОК "ЛАЙФХАК ДНЯ" (Пример контента) ===== */}
        <section className="flex flex-col gap-3">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">🔥 Лайфхак дня</h2>
          <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-5 rounded-2xl text-white shadow-md">
            <h3 className="font-bold text-lg mb-2">Как быстро почистить телефон от мусора</h3>
            <p className="text-sm text-blue-100 mb-4">
              1. Зайдите в настройки хранилища. <br/>
              2. Удалите кэш мессенджеров (обычно это 2-3 ГБ). <br/>
              3. Очистите папку "Загрузки" от старых файлов.
            </p>
            <span className="text-xs font-medium bg-white/20 px-3 py-1 rounded-full">
              Экономит до 30 минут в день
            </span>
          </div>
        </section>

        {/* ===== БЛОК FAQ ===== */}
        <section className="flex flex-col gap-3 mt-2">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Частые вопросы</h2>
          <div className="space-y-2">
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer">
              <summary className="font-medium text-gray-900 dark:text-white">Это платно?</summary>
              <p className="text-sm text-gray-500 mt-2">Нет, базовые лайфхаки доступны бесплатно всем пользователям.</p>
            </details>
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer">
              <summary className="font-medium text-gray-900 dark:text-white">Как часто обновляется контент?</summary>
              <p className="text-sm text-gray-500 mt-2">Каждый день мы добавляем новый полезный совет.</p>
            </details>
          </div>
        </section>

        {/* ===== ПОДВАЛ (FOOTER) ===== */}
        <footer className="mt-6 text-center text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-6">
          <p>© 2024 DailyHack. Все права защищены.</p>
          <p className="mt-1">Сделано с любовью в Telegram Mini Apps</p>
        </footer>

      </div>
    </Page>
  );
}
