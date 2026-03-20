import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { AllWeeksData, PhaseKey, WeekData } from '../types/mood';
import { loadAllWeeks, saveAllWeeks } from '../services/moodStorage';
import {
  createEmptyWeekData,
  getWeekKeyForOffset,
  getWeekLabel,
  summarizeWeek,
} from '../utils/week';

export function useHumorApp() {
  const [allWeeks, setAllWeeks] = useState<AllWeeksData>(() => loadAllWeeks());
  const [weekOffset, setWeekOffset] = useState(0);
  const [saveVisible, setSaveVisible] = useState(false);
  const hideTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const weekKey = useMemo(() => getWeekKeyForOffset(weekOffset), [weekOffset]);
  const weekLabel = useMemo(() => getWeekLabel(weekOffset), [weekOffset]);

  const weekData: WeekData = useMemo(() => {
    return allWeeks[weekKey] ?? createEmptyWeekData();
  }, [allWeeks, weekKey]);

  const summary = useMemo(() => summarizeWeek(weekData), [weekData]);

  useEffect(() => {
    return () => {
      if (hideTimer.current) clearTimeout(hideTimer.current);
    };
  }, []);

  const updateCurrentWeek = useCallback(
    (updater: (prev: WeekData) => WeekData) => {
      setAllWeeks((prevAll) => {
        const current = prevAll[weekKey] ?? createEmptyWeekData();
        const nextWeek = updater(current);
        const nextAll = { ...prevAll, [weekKey]: nextWeek };
        saveAllWeeks(nextAll);
        return nextAll;
      });
      setSaveVisible(true);
      if (hideTimer.current) clearTimeout(hideTimer.current);
      hideTimer.current = setTimeout(() => setSaveVisible(false), 2000);
    },
    [weekKey]
  );

  const setPhase = useCallback(
    (dayIndex: number, phase: PhaseKey) => {
      updateCurrentWeek((w) => {
        const days = w.days.map((d, i) => {
          if (i !== dayIndex) return d;
          const nextPhase = d.phase === phase ? null : phase;
          const nextSleep =
            nextPhase && d.sleep === null ? 7 : d.sleep;
          return { phase: nextPhase, sleep: nextSleep };
        });
        return { ...w, days };
      });
    },
    [updateCurrentWeek]
  );

  const adjustSleep = useCallback(
    (dayIndex: number, deltaHours: number) => {
      updateCurrentWeek((w) => {
        const days = w.days.map((d, i) => {
          if (i !== dayIndex) return d;
          let v = d.sleep;
          if (v === null) v = 7;
          const next = Math.min(
            24,
            Math.max(0, Math.round((v + deltaHours) * 2) / 2)
          );
          return { ...d, sleep: next };
        });
        return { ...w, days };
      });
    },
    [updateCurrentWeek]
  );

  const setObs = useCallback(
    (obs: string) => {
      updateCurrentWeek((w) => ({ ...w, obs }));
    },
    [updateCurrentWeek]
  );

  const setSinaisAlta = useCallback(
    (s: string) => {
      updateCurrentWeek((w) => ({ ...w, sinaisAlta: s }));
    },
    [updateCurrentWeek]
  );

  const setSinaisBaixa = useCallback(
    (s: string) => {
      updateCurrentWeek((w) => ({ ...w, sinaisBaixa: s }));
    },
    [updateCurrentWeek]
  );

  const changeWeek = useCallback((delta: number) => {
    setWeekOffset((o) => o + delta);
  }, []);

  const resetWeek = useCallback(() => {
    if (!window.confirm('Limpar todos os dados desta semana?')) return;
    const empty = createEmptyWeekData();
    setAllWeeks((prev) => {
      const next = { ...prev, [weekKey]: empty };
      saveAllWeeks(next);
      return next;
    });
    setSaveVisible(true);
    if (hideTimer.current) clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(() => setSaveVisible(false), 2000);
  }, [weekKey]);

  return {
    weekLabel,
    weekData,
    summary,
    saveVisible,
    changeWeek,
    resetWeek,
    setPhase,
    adjustSleep,
    setObs,
    setSinaisAlta,
    setSinaisBaixa,
  };
}
