export const billingPeriods = ['annual', 'semiannual'] as const;

export type BillingPeriod = (typeof billingPeriods)[number];

export const pricingPacks = [
    {
        plans: { annual: { key: '0', amount: 1_200_000 }, semiannual: { key: '3', amount: 600_000 } },
        featuresCount: 7,
        summaryFeatures: [0, 1, 4],
        highlighted: false,
    },
    {
        plans: { annual: { key: '1', amount: 1_700_000 }, semiannual: { key: '4', amount: 850_000 } },
        featuresCount: 7,
        summaryFeatures: [0, 3, 4],
        highlighted: true,
    },
    {
        plans: { annual: { key: '2', amount: 3_000_000 }, semiannual: { key: '5', amount: 1_500_000 } },
        featuresCount: 8,
        summaryFeatures: [0, 2, 5],
        highlighted: false,
    },
] as const;

export const comparisonFeatures = [
    { essentiel: 'string', croissance: 'string', prestige: 'string' },
    { essentiel: 'string', croissance: 'string', prestige: 'string' },
    { essentiel: 'string', croissance: 'string', prestige: 'string' },
    { essentiel: 'string', croissance: 'string', prestige: 'string' },
    { essentiel: 'string', croissance: 'string', prestige: 'string' },
    { essentiel: false,    croissance: true,     prestige: true     },
    { essentiel: false,    croissance: false,    prestige: true     },
] as const;
