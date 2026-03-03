import { useTranslation } from '../../i18n/LangContext';
import { summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import StatsGrid from '../ui/StatsGrid';
import StatCard from '../ui/StatCard';
import InsightCallout from '../ui/InsightCallout';
import CorrelationScatter from '../charts/CorrelationScatter';

export default function Section04_Correlation() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="correlation">
      <SectionNumber>04</SectionNumber>
      <SectionTitle gradient>{t('section4_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section4_subtitle')}
      </p>

      <CorrelationScatter />

      <StatsGrid>
        <StatCard
          label="Dienas patēriņš"
          value={summaryStats.dailyConsumption}
          unit="m³/dienā"
          color="var(--water-300)"
          delay={0}
          decimals={1}
        />
        <StatCard
          label="Nobīdes efekts"
          value={summaryStats.maxOffsetEffect}
          unit="m³"
          prefix="±"
          color="var(--warn-300)"
          delay={0.1}
        />
        <StatCard
          label="Normas zudumi (10%)"
          value={summaryStats.normLosses10pct}
          unit="m³"
          color="var(--save-300)"
          delay={0.2}
        />
      </StatsGrid>

      <InsightCallout variant="blue">
        {t('insight_4')}
      </InsightCallout>
    </SectionWrapper>
  );
}
