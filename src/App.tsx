import { useHumorApp } from './hooks/useHumorApp';
import { AppFooter } from './components/AppFooter';
import { AppHeader } from './components/AppHeader';
import { Legend } from './components/Legend';
import { ObservationsSection } from './components/ObservationsSection';
import { SaveIndicator } from './components/SaveIndicator';
import { SummaryBar } from './components/SummaryBar';
import { WarningSignsSection } from './components/WarningSignsSection';
import { WeekGrid } from './components/WeekGrid';
import { WeekNavigation } from './components/WeekNavigation';

export default function App() {
  const {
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
  } = useHumorApp();

  return (
    <div className="app">
      <AppHeader onResetWeek={resetWeek} />
      <Legend />
      <WeekNavigation
        label={weekLabel}
        onPrev={() => changeWeek(-1)}
        onNext={() => changeWeek(1)}
      />
      <WeekGrid
        days={weekData.days}
        onSelectPhase={setPhase}
        onAdjustSleep={adjustSleep}
      />
      <SummaryBar summary={summary} />
      <ObservationsSection value={weekData.obs} onChange={setObs} />
      <WarningSignsSection
        sinaisAlta={weekData.sinaisAlta}
        sinaisBaixa={weekData.sinaisBaixa}
        onChangeAlta={setSinaisAlta}
        onChangeBaixa={setSinaisBaixa}
      />
      <SaveIndicator visible={saveVisible} />
      <AppFooter />
    </div>
  );
}
