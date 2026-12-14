'use client';

import { useEffect, useState, useMemo, useRef } from 'react';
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

// ─── Утилиты ─────────────────────────────────────────────────────────────────

function formatDate(dateStr: string): string {
  const [, m, d] = dateStr.split('-');
  return `${d}.${m}`;
}

/** fetch с таймаутом, чтобы не висеть при плохой сети */
async function fetchWithTimeout(url: string, timeoutMs = 8000): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Загрузка курсов из @fawazahmed0/currency-api с двумя зеркалами.
 * date = 'latest' или 'YYYY-MM-DD'.
 * from = код валюты в нижнем регистре (usd, rub, ...).
 */
async function fetchRatesForDate(
  date: string,
  from: string
): Promise<Record<string, number> | null> {
  const jsdelivr = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@${date}/v1/currencies/${from}.json`;
  const pagesDev =
    date === 'latest'
      ? `https://latest.currency-api.pages.dev/v1/currencies/${from}.json`
      : `https://${date}.currency-api.pages.dev/v1/currencies/${from}.json`;

  for (const url of [jsdelivr, pagesDev]) {
    try {
      const res = await fetchWithTimeout(url);
      if (!res.ok) continue;
      const data = await res.json();
      const rates = data?.[from];
      if (rates && typeof rates === 'object') return rates;
    } catch {
      // пробуем зеркало ниже
    }
  }
  return null;
}

/** Собирает 12 дат: 11 дней назад … сегодня */
function getLastDates(days: number): string[] {
  const out: string[] = [];
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    out.push(d.toISOString().split('T')[0]);
  }
  return out;
}

// ─── Компонент ───────────────────────────────────────────────────────────────

export default function Home() {
  const [amount, setAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState<CurrencyCode>('USD');
  const [toCurrency, setToCurrency] = useState<CurrencyCode>('RUB');

  const [rate, setRate] = useState<number | null>(null);
  const [history, setHistory] = useState<HistoryPoint[]>([]);
  const [rateLoading, setRateLoading] = useState<boolean>(true);
  const [historyLoading, setHistoryLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Защита от гонки запросов и кэш
  const requestIdRef = useRef(0);
  const historyCache = useRef(new Map<string, HistoryPoint[]>());
  const rateCache = useRef(new Map<string, number>());

  const sameCurrency = fromCurrency === toCurrency;

  useEffect(() => {
    const requestId = ++requestIdRef.current;
    let cancelled = false;

    const from = fromCurrency.toLowerCase();
    const to = toCurrency.toLowerCase();
    const pairKey = `${from}_${to}`;

    // Одна и та же валюта — курс 1, история не нужна
    if (sameCurrency) {
      setRate(1);
      setHistory([]);
      setRateLoading(false);
      setHistoryLoading(false);
      setError(null);
      return;
    }

    setError(null);

    // ─── Текущий курс ─────────────────────────────────────────────
    setRateLoading(true);
    setRate(null);

    const cachedRate = rateCache.current.get(pairKey);
    if (cachedRate !== undefined) {
      setRate(cachedRate);
      setRateLoading(false);
    } else {
      fetchRatesForDate('latest', from)
        .then((rates) => {
          if (cancelled || requestId !== requestIdRef.current) return;
          const val = rates?.[to];
          if (typeof val !== 'number') throw new Error('rate-not-found');
          setRate(val);
          rateCache.current.set(pairKey, val);
        })
        .catch(() => {
          if (cancelled || requestId !== requestIdRef.current) return;
          // Отложенный фоллбэк: если история уже загружена — возьмём её последнюю точку
          const hist = historyCache.current.get(pairKey);
          if (hist && hist.length > 0) {
            const lastRate = hist[hist.length - 1].rate;
            setRate(lastRate);
            rateCache.current.set(pairKey, lastRate);
          } else {
            setError('Не удалось загрузить курс. Проверьте соединение.');
          }
        })
        .finally(() => {
          if (!cancelled && requestId === requestIdRef.current) {
            setRateLoading(false);
          }
        });
    }

    // ─── История ──────────────────────────────────────────────────
    setHistoryLoading(true);

    const cachedHistory = historyCache.current.get(pairKey);
    if (cachedHistory) {
      setHistory(cachedHistory);
      setHistoryLoading(false);
      return () => {
        cancelled = true;
      };
    }

    setHistory([]);

    (async () => {
      const dates = getLastDates(12);
      const points: HistoryPoint[] = [];
      const CHUNK = 4; // ограничиваем параллелизм

      for (let i = 0; i < dates.length; i += CHUNK) {
        if (cancelled || requestId !== requestIdRef.current) return;
        const chunk = dates.slice(i, i + CHUNK);
        const results = await Promise.all(
          chunk.map(async (dateStr) => {
            const rates = await fetchRatesForDate(dateStr, from);
            const val = rates?.[to];
            return typeof val === 'number'
              ? ({ date: dateStr, rate: val } as HistoryPoint)
              : null;
          })
        );
        for (const r of results) if (r) points.push(r);
      }

      if (cancelled || requestId !== requestIdRef.current) return;

      points.sort((a, b) => a.date.localeCompare(b.date));
      setHistory(points);
      historyCache.current.set(pairKey, points);
      setHistoryLoading(false);

      // Если курс так и не пришёл — восстановим из истории
      if (rateCache.current.get(pairKey) === undefined && points.length > 0) {
        const lastRate = points[points.length - 1].rate;
        setRate(lastRate);
        rateCache.current.set(pairKey, lastRate);
        setRateLoading(false);
        setError(null);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [fromCurrency, toCurrency, sameCurrency]);

  // ─── Пересчёт суммы ─────────────────────────────────────────────
  const convertedAmount = useMemo(() => {
    const num = amount === '' ? 0 : parseFloat(amount.replace(',', '.'));
    if (isNaN(num) || rate === null) return '—';
    return (num * rate).toLocaleString('ru-RU', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
  }, [amount, rate]);

  // ─── Статистика ─────────────────────────────────────────────────
  const stats = useMemo(() => {
    const rates = history.map((p) => p.rate).filter((r) => isFinite(r));
    if (rates.length === 0) return null;
    const min = Math.min(...rates);
    const max = Math.max(...rates);
    const first = rates[0];
    const last = rates[rates.length - 1];
    const diffPercent = first !== 0 ? ((last - first) / first) * 100 : 0;
    return { min, max, diffPercent };
  }, [history]);

  // ─── Обработчики ────────────────────────────────────────────────
  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const shareApp = () => {
    const text = encodeURIComponent(
      'Удобный конвертер валют с графиком истории курсов. Попробуй!'
    );
    const url = encodeURIComponent(window.location.href);
    window.open(`https://t.me/share/url?url=${url}&text=${text}`, '_blank');
  };

  // ─── График ─────────────────────────────────────────────────────
  const chart = useMemo(() => {
    if (history.length < 2) return null;

    const width = 320;
    const height = 140;
    const padX = 8;
    const padY = 16;

    const rates = history.map((p) => p.rate);
    const minRate = Math.min(...rates);
    const maxRate = Math.max(...rates);
    const range = maxRate - minRate || (maxRate || 1) * 0.01;

    const points = history.map((p, idx) => {
      const x = padX + (idx / (history.length - 1)) * (width - padX * 2);
      const y = height - padY - ((p.rate - minRate) / range) * (height - padY * 2);
      return { x, y, ...p };
    });

    const polyline = points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
    const area = `${polyline} ${points[points.length - 1].x.toFixed(1)},${height - padY} ${points[0].x.toFixed(1)},${height - padY}`;

    return { width, height, points, polyline, area, minRate, maxRate };
  }, [history]);

  const fromInfo = CURRENCIES.find((c) => c.code === fromCurrency)!;
  const toInfo = CURRENCIES.find((c) => c.code === toCurrency)!;

  // ─── Рендер ─────────────────────────────────────────────────────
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
            Узнай текущий курс и посмотри динамику за последние 12 дней.
          </p>
        </section>

        {/* ===== КОНВЕРТЕР ===== */}
        <section className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1">Сумма</label>
            <input
              type="text"
              inputMode="decimal"
              value={amount}
              onChange={(e) => {
                const v = e.target.value.replace(',', '.');
                // разрешаем: пусто, число, число с одной точкой/запятой
                if (v === '' || /^\d*([.,]\d*)?$/.test(v)) {
                  setAmount(e.target.value);
                }
              }}
              className="w-full text-2xl font-bold bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-2 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Введите сумму"
            />
          </div>

          <div className="flex items-end gap-2">
            <div className="flex-1 min-w-0">
              <label className="block text-xs font-medium text-gray-500 mb-1">Из валюты</label>
              <select
                value={fromCurrency}
                onChange={(e) => setFromCurrency(e.target.value as CurrencyCode)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-white outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
            </div>

            <button
              onClick={swapCurrencies}
              type="button"
              className="p-2.5 rounded-xl bg-blue-50 text-blue-600 hover:bg-blue-100 transition-all active:scale-95 text-lg shrink-0"
              title="Поменять местами"
              aria-label="Поменять валюты местами"
            >
              ⇄
            </button>

            <div className="flex-1 min-w-0">
              <label className="block text-xs font-medium text-gray-500 mb-1">В валюту</label>
              <select
                value={toCurrency}
                onChange={(e) => setToCurrency(e.target.value as CurrencyCode)}
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl px-3 py-2.5 text-sm font-semibold text-gray-900 dark:text-white outline-none"
              >
                {CURRENCIES.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.flag} {c.code}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Результат */}
          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 text-white rounded-2xl p-4">
            <div className="text-xs text-blue-100 mb-1">Результат конвертации</div>

            {sameCurrency ? (
              <>
                <div className="text-2xl font-extrabold">
                  {(amount === '' ? 0 : parseFloat(amount.replace(',', '.')) || 0).toLocaleString(
                    'ru-RU',
                    { minimumFractionDigits: 2, maximumFractionDigits: 2 }
                  )}{' '}
                  {toInfo.flag} {toCurrency}
                </div>
                <div className="text-xs text-blue-100 mt-2">Выбрана одна и та же валюта</div>
              </>
            ) : rateLoading ? (
              <div className="text-lg font-medium opacity-80 animate-pulse">
                Загрузка курса...
              </div>
            ) : error ? (
              <div className="text-sm text-red-200">{error}</div>
            ) : rate !== null ? (
              <>
                <div className="text-2xl font-extrabold">
                  {convertedAmount} {toInfo.flag} {toCurrency}
                </div>
                <div className="text-xs text-blue-100 mt-2">
                  1 {fromInfo.flag} {fromCurrency} = {rate.toFixed(4)} {toCurrency}
                </div>
              </>
            ) : (
              <div className="text-sm text-red-200">Нет данных о курсе</div>
            )}
          </div>
        </section>

        {/* ===== ГРАФИК ИСТОРИИ ===== */}
        {!sameCurrency && (
          <section className="bg-white dark:bg-gray-800 p-4 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex flex-col gap-3">
            <div className="flex justify-between items-center">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                История за 12 дней
              </h2>
              {stats && history.length >= 2 && (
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

            {historyLoading ? (
              <div className="text-center py-8 text-sm text-gray-400 animate-pulse">
                Строим график...
              </div>
            ) : chart ? (
              <div className="flex flex-col gap-2">
                <svg
                  viewBox={`0 0 ${chart.width} ${chart.height}`}
                  className="w-full max-h-48 overflow-visible"
                >
                  <defs>
                    <linearGradient id="areaGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#2563eb" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#2563eb" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <polygon points={chart.area} fill="url(#areaGradient)" />
                  <polyline
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    points={chart.polyline}
                  />
                  {chart.points.map((p, i) => (
                    <circle key={i} cx={p.x} cy={p.y} r="3" fill="#2563eb" />
                  ))}
                </svg>

                <div className="flex justify-between text-[11px] text-gray-400">
                  <span>{formatDate(history[0].date)}</span>
                  <span>{formatDate(history[history.length - 1].date)}</span>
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
            ) : history.length === 1 ? (
              <div className="text-center py-6 text-xs text-gray-400">
                Доступна одна точка: {formatDate(history[0].date)} —{' '}
                {history[0].rate.toFixed(4)} {toCurrency}
              </div>
            ) : (
              <div className="text-center py-6 text-xs text-gray-400">
                Недостаточно данных для графика. Попробуйте другую пару валют.
              </div>
            )}
          </section>
        )}

        {/* ===== ПОДЕЛИТЬСЯ ===== */}
        <button
          onClick={shareApp}
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 px-6 rounded-xl transition-all shadow-md active:scale-95 text-sm"
        >
          📤 Поделиться с друзьями в Telegram
        </button>

        {/* ===== FAQ ===== */}
        <section className="flex flex-col gap-3">
          <h2 className="text-base font-bold text-gray-900 dark:text-white">
            О сервисе и частые вопросы
          </h2>

          <div className="bg-white dark:bg-gray-800 p-4 rounded-xl border border-gray-100 dark:border-gray-700 text-xs text-gray-600 dark:text-gray-300 space-y-2">
            <p>
              <strong>Конвертер валют с историей</strong> — бесплатный инструмент для быстрого
              пересчета стоимости в популярных мировых валютах. Данные о курсах загружаются из
              открытых финансовых источников в режиме реального времени.
            </p>
            <p>
              Сервис не требует регистрации, не хранит личные данные и работает прямо внутри
              Telegram.
            </p>
          </div>

          <div className="space-y-2">
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer border border-gray-100 dark:border-gray-700">
              <summary className="font-medium text-sm text-gray-900 dark:text-white">
                Насколько точны курсы валют?
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                Курсы обновляются ежедневно и основаны на биржевых данных. Итоговая стоимость в
                банке или обменнике может немного отличаться из-за комиссии.
              </p>
            </details>
            <details className="bg-white dark:bg-gray-800 p-4 rounded-xl cursor-pointer border border-gray-100 dark:border-gray-700">
              <summary className="font-medium text-sm text-gray-900 dark:text-white">
                За какой период строится график?
              </summary>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-2">
                График показывает динамику выбранной валютной пары за последние 12 календарных
                дней.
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