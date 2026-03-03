import { useTranslation } from '../../i18n/LangContext';
import { summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import StatsGrid from '../ui/StatsGrid';
import StatCard from '../ui/StatCard';
import InsightCallout from '../ui/InsightCallout';
import VariationBarChart from '../charts/VariationBarChart';

export default function Section02_Variations() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="variations">
      <SectionNumber>02</SectionNumber>
      <SectionTitle gradient>{t('section2_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section2_subtitle')}
      </p>

      <VariationBarChart />

      <StatsGrid>
        <StatCard
          label={t('stat_avg_change')}
          value={summaryStats.avgAbsoluteMonthlyChange}
          unit={`m³ (${summaryStats.avgAbsoluteMonthlyChangePct}%)`}
          color="var(--warn-300)"
          delay={0}
        />
        <StatCard
          label={t('stat_months_over_20')}
          value={summaryStats.monthsOver20pctVariation}
          unit={`/${summaryStats.totalVariationMonths}`}
          color="var(--loss-300)"
          delay={0.1}
        />
      </StatsGrid>

      <InsightCallout variant="blue">
        {t('insight_2')}
      </InsightCallout>
    </SectionWrapper>
  );
}
