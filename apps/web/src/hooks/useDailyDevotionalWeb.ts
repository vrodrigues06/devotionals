import { localDevotionalContentReader } from "@devotional/content";
import {
  completeDevotional,
  createHistoryStorage,
  getDevotionalForDate,
  getStatusForDate,
  startDevotional,
  toDateKey,
  type Devotional,
  type DevotionalHistory,
  type DevotionalStatus
} from "@devotional/core";
import { useEffect, useMemo, useState } from "react";

import { fetchPublishedDevotionals } from "../lib/devotional-api";
import { createBrowserStorageAdapter } from "../lib/web-storage";

export type DailyDevotionalWebState = {
  devotional: Devotional | null;
  emptyMessage: string | null;
  errorMessage: string | null;
  isLoading: boolean;
  status: DevotionalStatus;
  today: Date;
  complete: () => Promise<void>;
  start: () => Promise<void>;
};

const historyStorage = createHistoryStorage(createBrowserStorageAdapter());

export const useDailyDevotionalWeb = (): DailyDevotionalWebState => {
  const today = useMemo(() => new Date(), []);
  const dateKey = useMemo(() => toDateKey(today), [today]);

  const [devotionals, setDevotionals] = useState<readonly Devotional[]>([]);
  const [history, setHistory] = useState<DevotionalHistory>({});
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    const loadState = async (): Promise<void> => {
      try {
        const [storedHistory, remoteDevotionals] = await Promise.all([
          historyStorage.read(),
          fetchPublishedDevotionals().catch(() =>
            localDevotionalContentReader.getAllDevotionals()
          )
        ]);

        if (isMounted) {
          setDevotionals(remoteDevotionals);
          setHistory(storedHistory);
          setErrorMessage(null);
        }
      } catch {
        if (isMounted) {
          setErrorMessage("Nao foi possivel carregar seu progresso neste navegador.");
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void loadState();

    return () => {
      isMounted = false;
    };
  }, []);

  const persistHistory = async (nextHistory: DevotionalHistory): Promise<void> => {
    setHistory(nextHistory);
    setErrorMessage(null);

    try {
      await historyStorage.write(nextHistory);
    } catch {
      setErrorMessage("Nao foi possivel salvar seu progresso neste navegador.");
    }
  };

  const devotionalState = useMemo(() => {
    try {
      return {
        devotional:
          devotionals.length > 0 ? getDevotionalForDate(devotionals, today) : null,
        emptyMessage:
          devotionals.length > 0 ? null : "Nenhum devocional esta disponivel no momento."
      };
    } catch {
      return {
        devotional: null,
        emptyMessage: "Nenhum devocional esta disponivel no momento."
      };
    }
  }, [devotionals, today]);

  return {
    devotional: devotionalState.devotional,
    emptyMessage: devotionalState.emptyMessage,
    errorMessage,
    isLoading,
    status: getStatusForDate(history, dateKey),
    today,
    async start() {
      await persistHistory(startDevotional(history, today));
    },
    async complete() {
      await persistHistory(completeDevotional(history, today));
    }
  };
};
