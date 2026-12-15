'use client';

import { useId, useState } from 'react';
import { useFormatter, useTranslations } from 'next-intl';
import { ArrowRight, Check, Gift } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { billingPeriods, pricingPacks, type BillingPeriod } from '@/data/pricing';

export default function PricingSection({ showHeading = true }: { showHeading?: boolean }) {
    const t = useTranslations('home');
    const tCommon = useTranslations('common');
    const format = useFormatter();
    const groupName = useId();
    const [period, setPeriod] = useState<BillingPeriod>(billingPeriods[0]);

    return (
        <section className="bg-slate-50 py-14 lg:py-20" aria-label={t('pricingLabel')}>
            <div className="container-custom">
                {showHeading && (
                    <div className="mx-auto mb-8 max-w-2xl text-center">
                        <h2 className="text-3xl font-bold text-dark sm:text-5xl">{t('pricingTitle')}</h2>
                        <p className="mt-4 text-lg text-neutral-gray">{t('pricingSubtitle')}</p>
                    </div>
                )}

                <fieldset className="mx-auto mb-10 w-full max-w-xs">
                    <legend className="sr-only">{t('billing.duration')}</legend>
                    <div className="relative isolate grid auto-cols-fr grid-flow-col rounded-full border border-slate-200 bg-slate-100 p-1">
                        <span aria-hidden="true" className="absolute inset-1 -z-10">
                            <span
                                className="block h-full rounded-full bg-dark shadow-sm motion-safe:transition-transform motion-safe:duration-200 motion-safe:ease-out"
                                style={{
                                    width: `${100 / billingPeriods.length}%`,
                                    transform: `translateX(${billingPeriods.indexOf(period) * 100}%)`,
                                }}
                            />
                        </span>
                        {billingPeriods.map(option => (
                            <label key={option} className="cursor-pointer">
                                <input
                                    type="radio"
                                    name={groupName}
                                    value={option}
                                    checked={period === option}
                                    onChange={() => setPeriod(option)}
                                    className="peer sr-only"
                                />
                                <span className="flex min-h-11 items-center justify-center rounded-full px-4 text-sm font-semibold text-slate-600 transition-colors peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-primary">
                                    {t(`billing.${option}`)}
                                </span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-3">
                    {pricingPacks.map(pack => {
                        const { key, amount } = pack.plans[period];

                        return (
                            <article
                                key={pack.plans.annual.key}
                                className={`relative flex flex-col rounded-3xl border p-5 sm:p-7 lg:p-5 xl:p-7 ${pack.highlighted
                                    ? 'border-slate-800 bg-dark text-white shadow-xl shadow-slate-900/15'
                                    : 'border-slate-200 bg-white text-dark shadow-sm'}`}
                            >
                                {pack.highlighted && (
                                    <span className="absolute -top-3 left-5 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                                        {tCommon('recommended')}
                                    </span>
                                )}
                                <h3 className="text-xl font-bold">{t(`packs.${pack.plans.annual.key}.name`)}</h3>
                                <p className={`mt-3 text-sm leading-relaxed ${pack.highlighted ? 'text-slate-300' : 'text-slate-600'}`}>
                                    {t(`packs.${key}.description`)}
                                </p>

                                <div className="my-6" aria-live="polite" aria-atomic="true">
                                    <p key={period} className="sojif-reveal text-3xl font-black tracking-tight tabular-nums xl:text-4xl">
                                        {t('billing.amount', { amount: format.number(amount) })}
                                    </p>
                                    <p className={`mt-1 text-sm ${pack.highlighted ? 'text-slate-300' : 'text-slate-600'}`}>
                                        {t(`billing.${period}`)}
                                    </p>
                                </div>

                                {period === 'annual' && (
                                    <p className={`mb-6 flex items-start gap-2 rounded-xl p-3 text-sm font-medium ${pack.highlighted ? 'bg-white/10 text-white' : 'bg-blue-50 text-primary'}`}>
                                        <Gift aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
                                        {t('billing.annualBenefits')}
                                    </p>
                                )}

                                <ul className="mb-4 space-y-3">
                                    {pack.summaryFeatures.map(index => (
                                        <li key={index} className={`flex gap-2 text-sm leading-relaxed ${pack.highlighted ? 'text-slate-200' : 'text-slate-700'}`}>
                                            <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${pack.highlighted ? 'text-blue-300' : 'text-primary'}`} />
                                            {t(`packs.${key}.features.${index}`)}
                                        </li>
                                    ))}
                                </ul>
                                <details className="mb-6 flex-1 border-t border-current/15 pt-3 text-sm">
                                    <summary className="cursor-pointer py-2 font-semibold hover:underline underline-offset-4">{t('billing.details')}</summary>
                                <ul className="mt-3 space-y-3">
                                    {Array.from({ length: pack.featuresCount }, (_, index) => index)
                                        .filter(index => !pack.summaryFeatures.some(feature => feature === index))
                                        .map(index => (
                                        <li key={index} className={`flex gap-2 text-sm leading-relaxed ${pack.highlighted ? 'text-slate-200' : 'text-slate-700'}`}>
                                            <Check aria-hidden="true" className={`mt-0.5 size-4 shrink-0 ${pack.highlighted ? 'text-blue-300' : 'text-primary'}`} />
                                            {t(`packs.${key}.features.${index}`)}
                                        </li>
                                    ))}
                                </ul>
                                </details>
                                <Link href={{ pathname: "/contact", query: { plan: key } }} className={`flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-3 text-center text-sm font-semibold transition-colors ${pack.highlighted
                                    ? 'bg-white text-dark hover:bg-blue-50'
                                    : 'bg-primary text-white hover:bg-primary-dark'}`}>
                                    {t(`packs.${key}.cta`)}
                                    <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
                                </Link>
                            </article>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
