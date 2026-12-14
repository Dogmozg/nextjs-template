'use client';

import { useEffect, useState, useMemo } from 'react';
import { Page } from '@/components/Page';

type CurrencyCode = 'USD' | 'EUR' | 'RUB' | 'GBP' | 'CNY' | 'KZT' | 'TRY' | 'UAH' | 'JPY';

const CURRENCIES: { code: CurrencyCode; name: string; flag: string }[] = [
  { code: 'USD', name: 'Доллар США', flag: '🇺🇸' },
  { code: 'EUR', name: 'Евро', flag: '🇪🇺' },
  { code: 'RUB', name: 'Российский рубль', flag: '🇷🇺' },
  { code: 'GBP', name: 'Фунт стерлингов', flag: '🇬🇧' },
  { code: 'CNY', name: 'Китайский юань', flag: '🇨🇳' },
  { code: 'KZT', name: 'Казахстанский тенге', flag: '🇰🇿' },
  { code: 'TRY', name: 'Турецкая лира', flag: '🇹🇷' },
  { code: 'UAH', name: 'Украинская гривна', flag: '🇺🇦' },
  { code: 'JPY', name: 'Японская иена', flag: '🇯🇵' },
];

interface HistoryPoint {
  date: string;
  rate: number;
}

export default function Home() {
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('USD');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('RUB');
  const [rate, setRate] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Загрузка текущего курса и истории
  useEffect(() => {
    let cancelled = false;

    async function loadData() {
      setLoading(true);
      setError(null);

      try {
        // 1. Получаем актуальный курс (поддерживает RUB, без ключа)
        const res = await fetch(`https://open.er-api.com/v6/latest/${fromCurrency}`);
        if (!res.ok) throw new Error('Ошибка сети');
        const data = await res.json();

        const currentRate = data?.rates?.[toCurrency];
        if (!currentRate) throw new Error('Курс не найден');

        if (!cancelled) {
          setRate(currentRate);
        }

        // 2. Получаем историю за последние 12 дней через открытый CDN-API
        const fromLower = fromCurrency.toLowerCase();
        const toLower = toCurrency.toLowerCase();
        const dates: string[] = [];

        for (let i = 11; i >= 0; i--) {
          const d = new Date();
          d.setDate(d.getDate() - i);
          dates.push(d.toISOString().split('T')[0]);
        }

        const requests = dates.map(async (dateStr) => {
          try {
            const histRes = await fetch(
              `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${dateStr}/v1/currencies/${fromLower}.json`
            );
            if (!histRes.ok) return null;
            const histData = await histRes.json();
            const val = histData?.[fromLower]?.[toLower];
            if (typeof val === 'number') {
              return { date: dateStr, rate: val };
            }
            return null;
          } catch {
            return null;
          }
        });

        const results = await Promise.all(requests);
        const validPoints = results.filter((p): p is HistoryPoint => p !== null);

        if (!cancelled && validPoints.length >= 2) {
          setHistory(validPoints);
        } else if (!cancelled) {
          // Если исторический API не ответил, показываем текущий курс как единственную точку
          setHistory([{ date: dates[dates.length - 1], rate: currentRate }]);
        }
      } catch (e) {
        if (!cancelled) {
          setError('Не удалось загрузить курс. Проверьте соединение.');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadData();
    return () => {
      cancelled = true;
    };
  }, [fromCurrency, toCurrency]);

  // Пересчет итоговой суммы
  const convertedAmount = useMemo(() => {
    const num = parseFloat(amount.replace(',', '.'));
    if (isNaN(num) || !rate) return '0.00';
    return (num * rate).toLocaleString('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [amount, rate]);

  // Статистика по истории
  const stats = useMemo(() => {
    if (!history.length) return null;
    const rates = history.map((p) => p.rate);
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    const first = rates[0];
    const last = rates[rates.length - 1];
    const diffPercent = ((last - first) / first) * 100;
    return { min, max, diffPercent };
  }, [history]);

  // Смена валют местами
  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  // Поделиться приложением в Telegram
  const shareApp = () => {
    const text = encodeURIComponent(
      'Удобный конвертер валют с графиком истории курсов. Попробуй!'
    );
    const url = encodeURIComponent(window.location.href);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
  };

  // Построение SVG-графика
  const chartSvg = useMemo(() => {
    if (history.length < 2) return null;

    const width = 320;
    const height = 120;
    const padX = 10;
    const padY = 15;

    const rates = history.map((p) => p.rate);
    const minRate = Math.min(...rates);
    const maxRate = Math.max(...rates);
    const range = maxRate - minRate || 1;

    const points = history.map((p, idx) => {
      const x = padX + (idx / (history.length - 1)) * (width - padX * 2);
      const y = height - padY - ((p.rate - minRate) / range) * (height - padY * 2);
      return { x, y, ...p };
    });

    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

    return { width, height, points, polyline, minRate, maxRate };
  }, [history]);

  const fromInfo = CURRENCIES.find((c) => c.code === fromCurrency)!;
  const toInfo = CURRENCIES.find((c) => c.code === toCurrency)!;

  return (
    <Page back={false}>
      <div className="flex flex-col gap-6 pb-10 px-4 pt-2">
        
        {/* ===== ЗАГОЛОВОК ===== */}
        <section className="flex flex-col items-center text-center gap-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold">
            <span>💱</span> Актуальные курсы и история
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            Конвертер валют <br />
            <span className="text-blue-600">с графиком истории</span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-xs max-w-xs">
            Узнай текущий курс и посмотри динамику за последние 12 дней. Быстро, бесплатно и без рекламы в расчетах.
          </p>
        </section>

        {/* ===== КОНВЕРТЕР ===== */}
        <section className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Сумма</label>
            <input
              type="number"
              inputMode="decimal"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full text-2xl font-bold bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Введите сумму"
            />
          </div>

          <div className="flex items-center gap-2">
            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1">Из валюты</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-white outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={swapCurrencies}
              type="button"
              className="mt-5 p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all active:scale-95 text-lg"
              title="Поменять местами"
            >
              ⇄
            </button>

            <div className="flex-1">
              <label className="block text-xs font-medium text-gray-500 mb-1">В валюту</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value as CurrencyCode)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-white outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code} — {c.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Результат */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl p-4">
            <div className="text-xs text-blue-100 mb-1">Результат конвертации</div>
            {loading ? (
              <div className="text-lg font-medium opacity-80">Загрузка курса...</div>
            ) : error ? (
              <div className="text-sm text-red-200">{error}</div>
            ) : (
              <>
                <div className="text-2xl font-extrabold">
                  {convertedAmount} {toInfo.flag} {toCurrency}
                </div>
                <div className="text-xs text-blue-100 mt-2">
                  1 {fromInfo.flag} {fromCurrency} = {rate?.toFixed(4)} {toCurrency}
                </div>
              </>
            )}
          </div>
        </section>

        {/* ===== ГРАФИК ИСТОРИИ ===== */}
        <section className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3">
          <div className="flex justify-between items-center">
            <h2 className="text-base font-bold text-gray-900 dark:text-white">
              История за 12 дней
            </h2>
            {stats && (
              <span
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                  stats.diffPercent >= 0
                    ? 'bg-green-100 text-green-700'
                    : 'bg-red-100 text-red-700'
                }`}
              >
                {stats.diffPercent >= 0 ? '+' : ''}
                {stats.diffPercent.toFixed(2)}%
              </span>
            )}
          </div>

          {loading ? (
            <div className="text-center py-8 text-sm text-gray-400">Строим график...</div>
          ) : chartSvg ? (
            <div className="flex flex-col gap-2">
              <svg
                viewBox={`0 0 ${chartSvg.width} ${chartSvg.height}`}
                className="w-full h-32 overflow-visible"
              >
                {/* Линия графика */}
                <polyline
                  fill="none"
                  stroke="#2563eb"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  points={chartSvg.polyline}
                />
                {/* Точки */}
                {chartSvg.points.map((p, i) => (
                  <circle key={i} cx={p.x} cy={p.y} r="3" fill="#2563eb" />
                ))}
              </svg>
              <div className="flex justify-between text-[11px] text-gray-400">
                <span>{history[0]?.date}</span>
                <span>{history[history.length - 1]?.date}</span>
              </div>

              {stats && (
                <div className="grid grid-cols-2 gap-2 pt-2 border-t border-gray-100 dark:border-gray-700 text-xs">
                  <div>
                    <span className="text-gray-400">Минимум: </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {stats.min.toFixed(4)} {toCurrency}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-gray-400">Максимум: </span>
                    <span className="font-semibold text-gray-900 dark:text-white">
                      {stats.max.toFixed(4)} {toCurrency}
                    </span>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 text-xs text-gray-400">
              Недостаточно данных для построения графика. Попробуйте выбрать другую пару валют.
            </div>
          )}
        </section>

        {/* Кнопка "Поделиться" для привлечения пользователей */}
        <button
          onClick={shareApp}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md active:scale-95 text-sm"
        >
          📤 Поделиться с друзьями в Telegram
        </button>

        {/* ===== МЕСТО ДЛЯ РЕКЛАМЫ РСЯ (Пока закомментировано до одобрения) ===== */}
        {/* 
        <section className="w-full bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-4 border border-gray-100 dark:border-gray-800 flex flex-col items-center justify-center min-h-[120px]">
          <span className="text-xs text-gray-400 mb-2">Реклама</span>
          <div dangerouslySetInnerHTML={{ __html: `ВСТАВИТЬ_КОД_РСЯ_СЮДА` }} />
        </section> 
        */}

        {/* ===== ИНФОРМАЦИЯ / FAQ ДЛЯ МОДЕРАЦИИ ===== */}
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-gray-900 dark:text-white">
            О сервисе и частые вопросы
          </h2>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-300 space-y-2">
            <p>
              <strong>Конвертер валют с историей</strong> — бесплатный инструмент для быстрого пересчета стоимости в популярных мировых валютах. Данные о курсах загружаются из открытых финансовых источников в режиме реального времени.
            </p>
            <p>
              Сервис не требует регистрации, не хранит личные данные и работает прямо внутри Telegram.
            </p>
          </div>

          <div className="space-y-2">
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer border border-gray-100 dark:border-gray-700">
              <summary className="font-medium text-sm text-gray-900 dark:text-white">
                Насколько точны курсы валют?
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Курсы обновляются ежедневно и основаны на биржевых данных. Итоговая стоимость в банке или обменнике может немного отличаться из-за комиссии.
              </p>
            </details>
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer border border-gray-100 dark:border-gray-700">
              <summary className="font-medium text-sm text-gray-900 dark:text-white">
                За какой период строится график?
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                График показывает динамику выбранной валютной пары за последние 12 календарных дней.
              </p>
            </details>
          </div>
        </section>

        {/* ===== ПОДВАЛ ===== */}
        <footer className="mt-4 text-center text-xs text-gray-400 border-t border-gray-100 dark:border-gray-800 pt-4">
          <p>© {new Date().getFullYear()} Currency History App. Все права защищены.</p>
        </footer>
      </div>
    </Page>
  );
}