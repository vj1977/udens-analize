import { useTranslation } from '../../i18n/LangContext';
import { summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import StatsGrid from '../ui/StatsGrid';
import StatCard from '../ui/StatCard';
import InsightCallout from '../ui/InsightCallout';
import MonthlyBarChart from '../charts/MonthlyBarChart';

export default function Section01_TotalConsumption() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="consumption">
      <SectionNumber>01</SectionNumber>
      <SectionTitle gradient>{t('section1_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section1_subtitle')}
      </p>

      <MonthlyBarChart />

      <StatsGrid>
        <StatCard
          label={t('stat_avg_monthly')}
          value={summaryStats.avgMonthlyTotal}
          unit="m³"
          color="var(--water-300)"
          delay={0}
        />
        <StatCard
          label={`${t('stat_min')} / ${t('stat_max')}`}
          value={summaryStats.minTotal.value}
          unit={`/${summaryStats.maxTotal.value}m³`}
          color="var(--water-300)"
          delay={0.1}
        />
        <StatCard
          label={t('stat_cv')}
          value={summaryStats.cvTotal}
          unit="%"
          color="var(--warn-500)"
          delay={0.2}
          decimals={1}
        />
      </StatsGrid>

      <InsightCallout variant="blue">
        {t('insight_1')}
      </InsightCallout>
    </SectionWrapper>
  );
}
