import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { Locale, Seed, ContentRecord, Project } from "../types/portfolio";
import { seeds } from "../services/content";

interface Snapshot {
  professional_title?: string;
  records: ContentRecord[];
  projects: Project[];
  profile_photo: Seed["profile_photo"];
  additional_social_links: Seed["additional_social_links"];
}
const Context = createContext<Seed | null>(null);
export function useRemoteSeed() {
  return useContext(Context);
}
export function PortfolioProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  const [result, setResult] = useState<{
    locale: Locale;
    data?: Snapshot;
    error?: boolean;
  }>();
  useEffect(() => {
    const controller = new AbortController();
    const base = (import.meta.env.VITE_API_BASE_URL || "").replace(/\/$/, "");
    fetch(base + "/api/v1/content?locale=" + locale, {
      signal: controller.signal,
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Data service unavailable");
        const data = (await response.json()) as Snapshot;
        if (
          !Array.isArray(data.records) ||
          !Array.isArray(data.projects) ||
          !data.profile_photo ||
          !Array.isArray(data.additional_social_links)
        )
          throw new Error("Invalid content response");
        setResult({ locale, data });
      })
      .catch((error) => {
        if (error.name !== "AbortError") setResult({ locale, error: true });
      });
    return () => controller.abort();
  }, [locale]);
  const messages = {
    en: [
      "Loading portfolio…",
      "Portfolio data is unavailable. Please try again later.",
      "Retry",
    ],
    kk: [
      "Жүктелуде…",
      "Портфолио деректері қолжетімсіз. Кейін қайталап көріңіз.",
      "Қайталау",
    ],
    ru: [
      "Загрузка портфолио…",
      "Данные портфолио недоступны. Попробуйте позже.",
      "Повторить",
    ],
    nl: [
      "Portfolio laden…",
      "Portfoliogegevens zijn niet beschikbaar. Probeer het later opnieuw.",
      "Opnieuw",
    ],
  };
  if (result?.locale !== locale || !result.data)
    return (
      <main className="shell section" lang={locale}>
        <p role="status">{messages[locale][result?.error ? 1 : 0]}</p>
        {result?.error && (
          <button className="action" onClick={() => location.reload()}>
            {messages[locale][2]}
          </button>
        )}
      </main>
    );
  return (
    <Context.Provider value={{ ...seeds[locale], ...result.data }}>
      {children}
    </Context.Provider>
  );
}
