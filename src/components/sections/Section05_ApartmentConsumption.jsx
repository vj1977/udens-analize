import { useTranslation } from '../../i18n/LangContext';
import { summaryStats } from '../../data/waterData';
import SectionWrapper from '../layout/SectionWrapper';
import SectionNumber from '../ui/SectionNumber';
import SectionTitle from '../ui/SectionTitle';
import StatsGrid from '../ui/StatsGrid';
import StatCard from '../ui/StatCard';
import InsightCallout from '../ui/InsightCallout';
import DualLineChart from '../charts/DualLineChart';

export default function Section05_ApartmentConsumption() {
  const { t } = useTranslation();

  return (
    <SectionWrapper id="apartments">
      <SectionNumber>05</SectionNumber>
      <SectionTitle gradient>{t('section5_title')}</SectionTitle>
      <p
        className="text-sm md:text-base mb-8 max-w-2xl"
        style={{ color: 'var(--text-secondary)' }}
      >
        {t('section5_subtitle')}
      </p>

      <DualLineChart />

      <StatsGrid>
        <StatCard
          label={t('hero_apartments')}
          value={summaryStats.totalApartments}
          color="var(--water-300)"
          delay={0}
        />
        <StatCard
          label={t('stat_per_apartment')}
          value={summaryStats.avgPerApartment}
          unit="m³"
          color="var(--water-300)"
          delay={0.1}
          decimals={1}
        />
        <StatCard
          label={t('stat_per_person')}
          value={summaryStats.avgPerPersonDaily}
          unit="l"
          color="var(--save-300)"
          delay={0.2}
        />
        <StatCard
          label={t('stat_loss_cost')}
          value={summaryStats.lossCostPerApartment}
          unit={t('unit_eur_month')}
          color="var(--loss-300)"
          delay={0.3}
          decimals={2}
        />
      </StatsGrid>

      <InsightCallout variant="green">
        {t('insight_5')}
      </InsightCallout>
    </SectionWrapper>
  );
}
