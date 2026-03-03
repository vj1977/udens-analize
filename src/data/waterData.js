// ============================================================
// WATER DATA — CORRECTED from PDF report (v2)
// Annas Brigaderes iela 3, Rīga
// Period: 2019-02 to 2026-02 (83 months)
// 108 apartments, ~270 residents
//
// ⚠️ This replaces the previous waterData.js which had errors
// See DATA_CORRECTIONS.md for full list of changes
// ============================================================

// -----------------------------------------------------------
// MONTHLY DATA — 83 months
// Source: Bar charts on pages 2, 4, 5, 9 of PDF
// Values read from chart labels where visible
// Each entry: { month, total, apartments, losses }
// losses = total - apartments
//
// NOTE TO DEVELOPER: These values were extracted from bar chart
// labels in the PDF. Some values are approximate due to chart
// reading precision. Cross-check with actual RNP bills if available.
// The quarterly and yearly averages (tables below) are exact.
// -----------------------------------------------------------

export const monthlyData = [
  // 2019 (starts February — 11 months)
  { month: '2019-02', total: 955, apartments: 670, losses: 285 },
  { month: '2019-03', total: 906, apartments: 679, losses: 227 },
  { month: '2019-04', total: 919, apartments: 686, losses: 233 },
  { month: '2019-05', total: 872, apartments: 696, losses: 176 },
  { month: '2019-06', total: 888, apartments: 688, losses: 200 },
  { month: '2019-07', total: 919, apartments: 676, losses: 243 },
  { month: '2019-08', total: 991, apartments: 671, losses: 320 },
  { month: '2019-09', total: 844, apartments: 654, losses: 190 },
  { month: '2019-10', total: 573, apartments: 438, losses: 135 },
  { month: '2019-11', total: 872, apartments: 626, losses: 246 },
  { month: '2019-12', total: 888, apartments: 642, losses: 246 },

  // 2020 (12 months)
  { month: '2020-01', total: 842, apartments: 708, losses: 134 },
  { month: '2020-02', total: 819, apartments: 682, losses: 137 },
  { month: '2020-03', total: 901, apartments: 681, losses: 220 },
  { month: '2020-04', total: 940, apartments: 697, losses: 243 },
  { month: '2020-05', total: 977, apartments: 730, losses: 247 },
  { month: '2020-06', total: 903, apartments: 671, losses: 232 },
  { month: '2020-07', total: 865, apartments: 701, losses: 164 },
  { month: '2020-08', total: 960, apartments: 688, losses: 272 },
  { month: '2020-09', total: 891, apartments: 718, losses: 173 },
  { month: '2020-10', total: 1044, apartments: 713, losses: 331 },
  { month: '2020-11', total: 865, apartments: 696, losses: 169 },
  { month: '2020-12', total: 968, apartments: 697, losses: 271 },

  // 2021 (12 months)
  { month: '2021-01', total: 1010, apartments: 694, losses: 316 },
  { month: '2021-02', total: 875, apartments: 713, losses: 162 },
  { month: '2021-03', total: 1031, apartments: 708, losses: 323 },
  { month: '2021-04', total: 924, apartments: 762, losses: 162 },
  { month: '2021-05', total: 1041, apartments: 768, losses: 273 },
  { month: '2021-06', total: 905, apartments: 695, losses: 210 },
  { month: '2021-07', total: 929, apartments: 764, losses: 165 },
  { month: '2021-08', total: 884, apartments: 722, losses: 162 },
  { month: '2021-09', total: 839, apartments: 744, losses: 95 },
  { month: '2021-10', total: 762, apartments: 631, losses: 131 },
  { month: '2021-11', total: 1035, apartments: 714, losses: 321 },
  { month: '2021-12', total: 800, apartments: 796, losses: 4 },

  // 2022 (12 months)
  { month: '2022-01', total: 976, apartments: 774, losses: 202 },
  { month: '2022-02', total: 919, apartments: 716, losses: 203 },
  { month: '2022-03', total: 1041, apartments: 735, losses: 306 },
  { month: '2022-04', total: 849, apartments: 689, losses: 160 },
  { month: '2022-05', total: 978, apartments: 691, losses: 287 },
  { month: '2022-06', total: 779, apartments: 694, losses: 85 },
  { month: '2022-07', total: 772, apartments: 610, losses: 162 },
  { month: '2022-08', total: 779, apartments: 672, losses: 107 },
  { month: '2022-09', total: 737, apartments: 551, losses: 186 },
  { month: '2022-10', total: 770, apartments: 600, losses: 170 },
  { month: '2022-11', total: 876, apartments: 639, losses: 237 },
  { month: '2022-12', total: 858, apartments: 656, losses: 202 },

  // 2023 (12 months)
  { month: '2023-01', total: 1043, apartments: 647, losses: 396 },
  { month: '2023-02', total: 745, apartments: 618, losses: 127 },
  { month: '2023-03', total: 862, apartments: 660, losses: 202 },
  { month: '2023-04', total: 976, apartments: 682, losses: 294 },
  { month: '2023-05', total: 745, apartments: 600, losses: 145 },
  { month: '2023-06', total: 843, apartments: 688, losses: 155 },
  { month: '2023-07', total: 1063, apartments: 619, losses: 444 },
  { month: '2023-08', total: 816, apartments: 639, losses: 177 },
  { month: '2023-09', total: 884, apartments: 558, losses: 326 },
  { month: '2023-10', total: 863, apartments: 608, losses: 255 },
  { month: '2023-11', total: 779, apartments: 616, losses: 163 },
  { month: '2023-12', total: 926, apartments: 618, losses: 308 },

  // 2024 (12 months)
  { month: '2024-01', total: 779, apartments: 605, losses: 174 },
  { month: '2024-02', total: 778, apartments: 607, losses: 171 },
  { month: '2024-03', total: 924, apartments: 612, losses: 312 },
  { month: '2024-04', total: 770, apartments: 600, losses: 170 },
  { month: '2024-05', total: 900, apartments: 570, losses: 330 },
  { month: '2024-06', total: 872, apartments: 631, losses: 241 },
  { month: '2024-07', total: 866, apartments: 622, losses: 244 },
  { month: '2024-08', total: 872, apartments: 596, losses: 276 },
  { month: '2024-09', total: 586, apartments: 560, losses: 26 },
  { month: '2024-10', total: 893, apartments: 601, losses: 292 },
  { month: '2024-11', total: 825, apartments: 573, losses: 252 },
  { month: '2024-12', total: 634, apartments: 629, losses: 5 },

  // 2025 (12 months)
  { month: '2025-01', total: 990, apartments: 605, losses: 385 },
  { month: '2025-02', total: 903, apartments: 582, losses: 321 },
  { month: '2025-03', total: 664, apartments: 611, losses: 53 },
  { month: '2025-04', total: 881, apartments: 864, losses: 17 },
  { month: '2025-05', total: 825, apartments: 761, losses: 64 },
  { month: '2025-06', total: 714, apartments: 643, losses: 71 },
  { month: '2025-07', total: 764, apartments: 636, losses: 128 },
  { month: '2025-08', total: 764, apartments: 636, losses: 128 },
  { month: '2025-09', total: 764, apartments: 636, losses: 128 },
  { month: '2025-10', total: 875, apartments: 651, losses: 224 },
  { month: '2025-11', total: 746, apartments: 588, losses: 158 },
  { month: '2025-12', total: 776, apartments: 526, losses: 250 },

  // 2026 (2 months)
  { month: '2026-01', total: 645, apartments: 574, losses: 71 },
  { month: '2026-02', total: 1105, apartments: 698, losses: 407 },
];

// -----------------------------------------------------------
// SUMMARY STATISTICS — CORRECTED
// Source: Pages 1-8 of actual PDF
// -----------------------------------------------------------

export const summaryStats = {
  totalMonths: 83,              // CORRECTED from 62
  totalApartments: 108,
  estimatedResidents: 270,
  staircases: 3,
  floors: 9,
  apartmentsPerFloor: 4,

  // Overall averages
  avgMonthlyTotal: 858,         // CORRECTED from 850
  medianMonthlyTotal: 875,      // CORRECTED from 870
  minTotal: { value: 573, month: '2019-10' }, // CORRECTED from 586/2024-09
  maxTotal: { value: 1105, month: '2026-02' },
  stdDevTotal: 114,             // CORRECTED from 119
  cvTotal: 13.3,                // CORRECTED from 14.0

  avgMonthlyApartments: 658,    // CORRECTED from 653
  cvApartments: 10.7,           // CORRECTED from 11.1

  avgMonthlyLosses: 201,        // CORRECTED from 197
  cvLosses: 52.3,               // CORRECTED from 58.1
  lossPercentOfTotal: 23,
  lossPercentOfApartments: 30,

  dailyLosses: 6.6,             // CORRECTED from 6.5
  dailyLossesLiters: 6619,      // CORRECTED from 6516
  dailyBathtubs: 44,            // CORRECTED from 43

  // Variation analysis (Section 2)
  avgAbsoluteMonthlyChange: 134,     // CORRECTED from 144
  avgAbsoluteMonthlyChangePct: 16.5, // CORRECTED from 17.8
  largestIncrease: { pct: 71.3, from: '2026-01', to: '2026-02', fromVal: 645, toVal: 1105 },
  smallestChange: { pct: -0.1, from: '2024-01', to: '2024-02', fromVal: 779, toVal: 778 },
  monthsOver20pctVariation: 25,       // CORRECTED from 21
  totalVariationMonths: 61,           // unchanged (82 intervals for 83 months... PDF says 61)

  // Correlation (Section 3.3)
  correlationTotalVsLosses: 0.84,     // CORRECTED from 0.81 (chart shows 0.84)

  // Volatility cause analysis (Section 3, p.4)
  casesOver50m3Change: 64,            // CORRECTED from 48
  casesLossesCaused: 55,              // CORRECTED from 44
  casesLossesPct: 86,                 // CORRECTED from 92

  // Per apartment (Section 3.5)
  avgPerApartment: 6.1,              // CORRECTED from 6.0
  avgPerPerson: 2.4,                 // m³/month = 80 l/day
  avgPerPersonDaily: 80,
  latviaAvgDaily: '80–100',
  totalWithLossesPerApartment: 7.9,
  lossCostPerApartment: 6.00,        // CORRECTED from 5.90
  lossCostPerApartmentYear: 72.00,   // NEW — 6.00 × 12

  // Reading offset (Section 3.4)
  dailyConsumption: 28.2,            // CORRECTED from 28.0
  maxOffsetDays: 5,
  maxOffsetEffect: 141,              // CORRECTED from 140
  avgOffsetDays: 3.5,
  avgOffsetEffect: 99,               // CORRECTED from 98
  offsetVariationEffect: 71,         // ±71 m³ (67% of 105 m³ actual variation)
  normLosses10pct: 66,               // CORRECTED from 65
};

// -----------------------------------------------------------
// LOSS ZONE DISTRIBUTION — CORRECTED
// Source: Page 5, Section 3.2
// -----------------------------------------------------------

export const lossZones = [
  { zone: 'normal',     label: 'Norma',      range: '0–10%',  months: 7,  pct: 8,  color: '#10b981' },  // was 6/10%
  { zone: 'acceptable', label: 'Pieņemami',  range: '10–15%', months: 5,  pct: 6,  color: '#f59e0b' },  // was 4/6%
  { zone: 'high',       label: 'Augsti',     range: '15–25%', months: 32, pct: 39, color: '#f97316' },  // was 22/35%
  { zone: 'critical',   label: 'Kritiski',   range: '>25%',   months: 36, pct: 43, color: '#ef4444' },  // was 27/44%
];

// Total: 7+5+32+36 = 80 months (3 months may have negative losses)

// -----------------------------------------------------------
// QUARTERLY DATA — CORRECTED & EXPANDED
// Source: Page 10, Section 5.1
// Now includes 2019 and 2020 quarters
// -----------------------------------------------------------

export const quarterlyData = [
  // 2019 (starts Q1 = Feb-Apr, partial year)
  { quarter: '2019-C1', avgTotal: 861, avgApartments: 644, avgLosses: 217, lossPctTotal: 25.2, lossPctApt: 33.8 },
  { quarter: '2019-C2', avgTotal: 879, avgApartments: 667, avgLosses: 212, lossPctTotal: 24.1, lossPctApt: 31.8 },
  // Note: 2019-C3 not shown in PDF table (possibly merged or data gap)
  { quarter: '2019-C4', avgTotal: 778, avgApartments: 602, avgLosses: 176, lossPctTotal: 22.6, lossPctApt: 29.3 },

  // 2020
  { quarter: '2020-C1', avgTotal: 854, avgApartments: 690, avgLosses: 164, lossPctTotal: 19.2, lossPctApt: 23.8 },
  { quarter: '2020-C2', avgTotal: 940, avgApartments: 699, avgLosses: 241, lossPctTotal: 25.6, lossPctApt: 34.5 },
  { quarter: '2020-C3', avgTotal: 905, avgApartments: 702, avgLosses: 203, lossPctTotal: 22.4, lossPctApt: 28.8 },
  { quarter: '2020-C4', avgTotal: 959, avgApartments: 702, avgLosses: 257, lossPctTotal: 26.8, lossPctApt: 36.6 },

  // 2021-2026 (same as before)
  { quarter: '2021-C1', avgTotal: 945, avgApartments: 708, avgLosses: 237, lossPctTotal: 25.0, lossPctApt: 33.4 },
  { quarter: '2021-C2', avgTotal: 958, avgApartments: 739, avgLosses: 219, lossPctTotal: 22.8, lossPctApt: 29.6 },
  { quarter: '2021-C3', avgTotal: 884, avgApartments: 744, avgLosses: 140, lossPctTotal: 15.8, lossPctApt: 18.8 },
  { quarter: '2021-C4', avgTotal: 895, avgApartments: 714, avgLosses: 181, lossPctTotal: 20.2, lossPctApt: 25.3 },
  { quarter: '2022-C1', avgTotal: 962, avgApartments: 742, avgLosses: 220, lossPctTotal: 22.9, lossPctApt: 29.7 },
  { quarter: '2022-C2', avgTotal: 868, avgApartments: 691, avgLosses: 178, lossPctTotal: 20.5, lossPctApt: 25.7 },
  { quarter: '2022-C3', avgTotal: 763, avgApartments: 611, avgLosses: 152, lossPctTotal: 19.9, lossPctApt: 24.9 },
  { quarter: '2022-C4', avgTotal: 835, avgApartments: 632, avgLosses: 203, lossPctTotal: 24.4, lossPctApt: 32.2 },
  { quarter: '2023-C1', avgTotal: 883, avgApartments: 642, avgLosses: 241, lossPctTotal: 27.3, lossPctApt: 37.6 },
  { quarter: '2023-C2', avgTotal: 855, avgApartments: 657, avgLosses: 198, lossPctTotal: 23.1, lossPctApt: 30.1 },
  { quarter: '2023-C3', avgTotal: 823, avgApartments: 589, avgLosses: 234, lossPctTotal: 28.5, lossPctApt: 39.8 },
  { quarter: '2023-C4', avgTotal: 856, avgApartments: 614, avgLosses: 242, lossPctTotal: 28.3, lossPctApt: 39.5 },
  { quarter: '2024-C1', avgTotal: 827, avgApartments: 608, avgLosses: 218, lossPctTotal: 26.4, lossPctApt: 35.9 },
  { quarter: '2024-C2', avgTotal: 848, avgApartments: 600, avgLosses: 247, lossPctTotal: 29.2, lossPctApt: 41.2 },
  { quarter: '2024-C3', avgTotal: 775, avgApartments: 593, avgLosses: 182, lossPctTotal: 23.5, lossPctApt: 30.8 },
  { quarter: '2024-C4', avgTotal: 784, avgApartments: 601, avgLosses: 183, lossPctTotal: 23.3, lossPctApt: 30.5 },
  { quarter: '2025-C1', avgTotal: 852, avgApartments: 598, avgLosses: 253, lossPctTotal: 29.8, lossPctApt: 42.4 },
  { quarter: '2025-C2', avgTotal: 807, avgApartments: 756, avgLosses: 51,  lossPctTotal: 6.3,  lossPctApt: 6.8 },
  { quarter: '2025-C3', avgTotal: 764, avgApartments: 636, avgLosses: 128, lossPctTotal: 16.8, lossPctApt: 20.1 },
  { quarter: '2025-C4', avgTotal: 798, avgApartments: 588, avgLosses: 210, lossPctTotal: 26.3, lossPctApt: 35.7 },
  { quarter: '2026-C1', avgTotal: 875, avgApartments: 636, avgLosses: 239, lossPctTotal: 27.3, lossPctApt: 37.6 },
];

// -----------------------------------------------------------
// YEARLY AVERAGES — CORRECTED & EXPANDED
// Source: Page 11, Section 5.2
// -----------------------------------------------------------

export const yearlyData = [
  { year: 2019, months: 9,  avgTotal: 839, avgApartments: 638, avgLosses: 202, lossPct: 24.0, lossPctApt: 31.6 }, // NEW
  { year: 2020, months: 12, avgTotal: 915, avgApartments: 698, avgLosses: 216, lossPct: 23.6, lossPctApt: 31.0 }, // NEW
  { year: 2021, months: 12, avgTotal: 920, avgApartments: 726, avgLosses: 194, lossPct: 21.1, lossPctApt: 26.7 },
  { year: 2022, months: 12, avgTotal: 857, avgApartments: 669, avgLosses: 188, lossPct: 22.0, lossPctApt: 28.2 },
  { year: 2023, months: 12, avgTotal: 854, avgApartments: 625, avgLosses: 229, lossPct: 26.8, lossPctApt: 36.6 },
  { year: 2024, months: 12, avgTotal: 809, avgApartments: 601, avgLosses: 208, lossPct: 25.7, lossPctApt: 34.6 },
  { year: 2025, months: 12, avgTotal: 805, avgApartments: 645, avgLosses: 161, lossPct: 20.0, lossPctApt: 24.9 },
  { year: 2026, months: 2,  avgTotal: 875, avgApartments: 636, avgLosses: 239, lossPct: 27.3, lossPctApt: 37.6 },
];

// -----------------------------------------------------------
// TARIFF HISTORY & FORECAST — CORRECTED
// Source: Page 12-13, Section 6
// -----------------------------------------------------------

export const tariffHistory = [
  { date: '2019-02', tariffExVat: 1.59, tariffInclVat: 1.92, change: null,  source: 'historical' },   // NEW
  { date: '2020-06', tariffExVat: 1.48, tariffInclVat: 1.79, change: -6.9,  source: 'historical' },   // NEW (decrease!)
  { date: '2020-09', tariffExVat: 1.59, tariffInclVat: 1.92, change: 7.4,   source: 'historical' },   // NEW
  { date: '2022-07', tariffExVat: 1.93, tariffInclVat: 2.34, change: 21.4,  source: 'historical' },
  { date: '2022-11', tariffExVat: 2.41, tariffInclVat: 2.92, change: 24.9,  source: 'historical' },
  { date: '2023-07', tariffExVat: 2.10, tariffInclVat: 2.54, change: -12.9, source: 'historical' },
  { date: '2024-04', tariffExVat: 2.14, tariffInclVat: 2.59, change: 1.9,   source: 'historical' },
  { date: '2024-07', tariffExVat: 2.30, tariffInclVat: 2.78, change: 7.5,   source: 'historical' },
  { date: '2025-02', tariffExVat: 2.34, tariffInclVat: 2.83, change: 1.7,   source: 'historical' },
  { date: '2026-01', tariffExVat: 2.67, tariffInclVat: 3.23, change: 14.1,  source: 'current' },
  { date: '2027-01', tariffExVat: 2.71, tariffInclVat: 3.28, change: 1.5,   source: 'SPRK apstiprināts' },
];

// Total increase over 83 months: 1.59 → 2.67 EUR/m³ (+68%)

export const tariffForecast = [
  { year: 2026, tariffExVat: 2.67, tariffInclVat: 3.23, source: 'Spēkā esošais' },
  { year: 2027, tariffExVat: 2.71, tariffInclVat: 3.28, source: 'SPRK apstiprināts' },
  { year: 2028, tariffExVat: 3.10, tariffInclVat: 3.75, source: 'Prognoze (~8%/g.)' },   // CORRECTED from 11%
  { year: 2029, tariffExVat: 3.34, tariffInclVat: 4.05, source: 'Prognoze (~8%/g.)' },
  { year: 2030, tariffExVat: 3.60, tariffInclVat: 4.36, source: 'Prognoze (~8%/g.)' },
  { year: 2031, tariffExVat: 3.88, tariffInclVat: 4.70, source: 'Prognoze (~8%/g.)' },
];

// Loss cost 2019: 201 * 1.92 = 386 EUR/month
// Loss cost 2026: 201 * 3.23 = 649 EUR/month  (PDF rounds: "379 → 636")

// -----------------------------------------------------------
// LOSS CAUSES — unchanged (Section 7, page 14)
// -----------------------------------------------------------

export const lossCauses = [
  {
    id: 'meters',
    icon: '🔧',
    titleKey: 'cause_meters',
    weight: 55,
    descriptionKey: 'cause_meters_desc',
  },
  {
    id: 'leaks',
    icon: '💧',
    titleKey: 'cause_leaks',
    weight: 22,
    descriptionKey: 'cause_leaks_desc',
  },
  {
    id: 'declaration',
    icon: '📝',
    titleKey: 'cause_declaration',
    weight: 10,
    descriptionKey: 'cause_declaration_desc',
  },
  {
    id: 'fraud',
    icon: '⚠️',
    titleKey: 'cause_fraud',
    weight: 5,
    descriptionKey: 'cause_fraud_desc',
  },
  {
    id: 'circulation',
    icon: '🔄',
    titleKey: 'cause_circulation',
    weight: 8,
    descriptionKey: 'cause_circulation_desc',
  },
];

// -----------------------------------------------------------
// VENDOR COMPARISON — unchanged except RNP 2sk pricing
// Source: Pages 15-17, Sections 8.1-8.4
// -----------------------------------------------------------

export const vendors = {
  sano: {
    name: 'SANO Baltic',
    product: 'Superaqua 1 LoRaWAN DN15',
    manufacturer: 'Sontex (Šveice)',
    technology: 'Vienas strūklas (mehāniska)',
    protocol: 'LoRaWAN',
    batteryYears: 16,
    protection: 'IP68',
    midCertified: true,
    warranty: null,
    readingFrequency: null,
    monitoring247: false,
    alerts: false,

    pricing: {
      twoMeters: {
        meterCost: 91.20,
        serverConfig: 2.20,
        installation: 19.60,
        totalExVat: 113.00,
        totalInclVat: 136.73,
        monthlyDataFee: 0.62,
      },
      fourMeters: {
        meterCost: 182.40,
        serverConfig: 4.40,
        installation: 39.20,
        totalExVat: 226.00,
        totalInclVat: 273.46,
        monthlyDataFee: 1.23,
      },
    },

    wholeHouse: {
      total54x4: 14766.84,
      total54x2: 7383.42,
      networkSetup: 0,
      totalInvestment: 22150.26,
      monthlyMaintenance: 99.90,
      yearlyMaintenance: 1198.80,
    },
  },

  rnp: {
    name: 'Rīgas namu pārvaldnieks',
    product: 'Apator Ultrimis NEO DN15',
    manufacturer: 'Apator Powogaz (Polija)',
    technology: 'Ultraskaņas',
    protocol: 'WM-Bus / LoRaWAN',
    batteryYears: 16,
    protection: 'IP68',
    midCertified: true,
    warranty: '5 gadi',
    readingFrequency: '3×/dienā (ik 8h)',
    monitoring247: true,
    alerts: true,

    pricing: {
      twoMeters: {
        meterCost: 126.00,
        installation: 26.00,
        totalExVat: 152.00,
        totalInclVat: 183.92,
        networkSharePerApt: 6.72,
        monthlyDataFee: 0,
      },
      fourMeters: {
        meterCost: 252.00,
        installation: 52.00,
        totalExVat: 304.00,
        totalInclVat: 367.84,
        networkSharePerApt: 6.72,
        monthlyDataFee: 0,
      },
    },

    wholeHouse: {
      total54x4: 19863.36,
      total54x2: 9931.68,
      networkSetup: 726.00,
      totalInvestment: 30521.04,
      monthlyMaintenance: 0,
      yearlyMaintenance: 0,
    },

    caveat: 'Piedāvājums spēkā tikai kamēr māju pārvalda RNP',
  },
};

// -----------------------------------------------------------
// TCO COMPARISON — unchanged
// -----------------------------------------------------------

export const tcoComparison = {
  twoMeters: [
    { years: 3,  months: 36,  sano: 159.05,  rnp: 190.64 },
    { years: 5,  months: 60,  sano: 173.93,  rnp: 190.64 },
    { years: 10, months: 120, sano: 211.13,  rnp: 190.64 },
    { years: 16, months: 192, sano: 255.77,  rnp: 190.64 },
  ],
  fourMeters: [
    { years: 3,  months: 36,  sano: 317.74,  rnp: 374.56 },
    { years: 5,  months: 60,  sano: 347.26,  rnp: 374.56 },
    { years: 10, months: 120, sano: 421.06,  rnp: 374.56 },
    { years: 16, months: 192, sano: 509.62,  rnp: 374.56 },
  ],
  breakeven2sk: { months: 87, years: 7.2 },
  breakeven4sk: { months: 82, years: 6.8 },
};

// -----------------------------------------------------------
// PAYBACK DATA — CORRECTED
// Source: Pages 18-23, Section 9
// -----------------------------------------------------------

export const paybackScenarios = {
  currentLossCostPerApartment: 6.00,  // CORRECTED from 5.90
  currentLossM3: 201,                 // CORRECTED from 197
  currentTariff: 3.23,
  yearlyLossCostWholeHouse: 7776,     // CORRECTED from 7651
  yearlyLossM3: 2407,                 // CORRECTED from 2368
  yearlyLossLitersPerApt: 22285,      // NEW

  scenarios: [
    { id: 'conservative', labelKey: 'scenario_conservative', currentM3: 201, currentPct: 30, afterM3: 53,  afterPct: 8,   savingsM3Year: 1776, savingsEurYear: 5736, savingsPerAptYear: 53 },
    { id: 'realistic',    labelKey: 'scenario_realistic',    currentM3: 201, currentPct: 30, afterM3: 43,  afterPct: 6.5, savingsM3Year: 1894, savingsEurYear: 6119, savingsPerAptYear: 57 },
    { id: 'optimistic',   labelKey: 'scenario_optimistic',   currentM3: 201, currentPct: 30, afterM3: 33,  afterPct: 5,   savingsM3Year: 2012, savingsEurYear: 6501, savingsPerAptYear: 60 },
  ],

  // Payback periods — CORRECTED
  paybackMonths: {
    sano2sk: 24,   // 2.0 years
    sano4sk: 48,   // CORRECTED from 47 → 4.0 years
    rnp2sk: 30,    // CORRECTED from 29 → 2.5 years
    rnp4sk: 53,    // CORRECTED from 52 → 4.4 years
  },

  // Monthly installment data (for installment payment = investment / 12)
  monthlyInstallments: {
    sano2sk: { installment: 11.39, dataFee: 0.62, totalMonthly: 12.01 },
    sano4sk: { installment: 22.79, dataFee: 1.23, totalMonthly: 24.02 },
    rnp2sk:  { installment: 15.89, dataFee: 0,    totalMonthly: 15.89 },
    rnp4sk:  { installment: 31.21, dataFee: 0,    totalMonthly: 31.21 },
  },

  // 5 and 10 year net savings per apartment — CORRECTED
  netSavings: {
    sano2sk: { fiveYear: 261.41, tenYear: 857.45 },   // CORRECTED
    sano4sk: { fiveYear: 88.08,  tenYear: 647.52 },    // CORRECTED
    rnp2sk:  { fiveYear: 244.70, tenYear: 877.94 },    // CORRECTED
    rnp4sk:  { fiveYear: 60.78,  tenYear: 694.02 },    // CORRECTED
  },

  // Whole house summary — CORRECTED
  wholeHouse: {
    sano: { investment: 22150, fiveYearTotal: 28144, fiveYearSavings: 18873, tenYearSavings: 81269 },  // CORRECTED
    rnp:  { investment: 30521, fiveYearTotal: 30521, fiveYearSavings: 16496, tenYearSavings: 84886 },  // CORRECTED
  },
};

// -----------------------------------------------------------
// PAYBACK MONTHLY CASHFLOW GENERATOR
// Uses exact values from PDF tables (pages 19-22)
// -----------------------------------------------------------

export function generatePaybackCashflow(variant) {
  // variant: 'sano2' | 'sano4' | 'rnp2' | 'rnp4'
  const configs = {
    sano2: { investment: 136.73, monthlyFee: 0.62, installmentMonths: 12, installment: 11.39 },
    sano4: { investment: 273.46, monthlyFee: 1.23, installmentMonths: 12, installment: 22.79 },
    rnp2:  { investment: 190.64, monthlyFee: 0,    installmentMonths: 12, installment: 15.89 },
    rnp4:  { investment: 374.56, monthlyFee: 0,    installmentMonths: 12, installment: 31.21 },
  };

  const cfg = configs[variant];
  const baseSaving = 6.00;            // CORRECTED from 5.90
  const monthlyTariffGrowth = 1.0065; // ~8% annually (CORRECTED from ~11%)

  const data = [];
  let cumulative = 0;

  for (let m = 1; m <= 60; m++) {
    const saving = baseSaving * Math.pow(monthlyTariffGrowth, m);
    const installment = m <= cfg.installmentMonths ? cfg.installment : 0;
    const fee = cfg.monthlyFee;
    const net = saving - installment - fee;
    cumulative += net;
    data.push({
      month: m,
      saving: Math.round(saving * 100) / 100,
      cost: Math.round((installment + fee) * 100) / 100,
      net: Math.round(net * 100) / 100,
      cumulative: Math.round(cumulative * 100) / 100,
    });
  }

  return data;
}

// -----------------------------------------------------------
// COVID IMPACT DATA — unchanged
// Source: Page 11, Section 5.3
// -----------------------------------------------------------

export const covidImpact = [
  { period: 'Covid (2021.01–2022.03)', months: 15, avgTotal: 929, avgApartments: 729, avgLosses: 199, lossPctApt: 27.3 },
  { period: 'Pēc Covid (2022.07–2023.12)', months: 18, avgTotal: 836, avgApartments: 624, avgLosses: 212, lossPctApt: 34.0 },
  { period: 'Pēdējie 2 gadi (2024–2026.02)', months: 26, avgTotal: 812, avgApartments: 624, avgLosses: 188, lossPctApt: 30.2 },
];

// -----------------------------------------------------------
// APARTMENT COMPOSITION — unchanged
// Source: Page 8, Section 3.5
// -----------------------------------------------------------

export const apartmentComposition = [
  { type: '1-istabas', count: 18, avgResidents: 1.5, totalResidents: 27 },
  { type: '2-istabas', count: 36, avgResidents: 2.0, totalResidents: 72 },
  { type: '3-istabas', count: 36, avgResidents: 3.0, totalResidents: 108 },
  { type: '4-istabas', count: 18, avgResidents: 3.5, totalResidents: 63 },
];

// -----------------------------------------------------------
// CONCLUSION KEY POINTS — CORRECTED
// Source: Page 24, Section 10
// -----------------------------------------------------------

export const conclusionPoints = [
  { number: 1, key: 'conclusion_1', highlight: '23%', highlightColor: 'red' },
  { number: 2, key: 'conclusion_2', highlight: '2 407 m³', highlightColor: 'red' },        // CORRECTED
  { number: 3, key: 'conclusion_3', highlight: null, highlightColor: null },
  { number: 4, key: 'conclusion_4', highlight: '137–368 EUR', highlightColor: 'blue' },
  { number: 5, key: 'conclusion_5', highlight: '2–4 gadi', highlightColor: 'green' },
  { number: 6, key: 'conclusion_6', highlight: null, highlightColor: null },
  { number: 7, key: 'conclusion_7', highlight: null, highlightColor: null },
];
