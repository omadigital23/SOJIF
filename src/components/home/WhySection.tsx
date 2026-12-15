'use client';

import { ArrowRight } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { Link } from '@/i18n/navigation';
import { COMPANY } from '@/lib/constants';

export default function WhySection() {
    const t = useTranslations();
    const initials = COMPANY.director.split(' ').map(part => part[0]).join('');

    return (
        <section className="bg-white py-14 lg:py-20">
            <div className="container-custom grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                <div>
                    <p className="text-sm font-semibold uppercase tracking-widest text-primary">{t('home.team.label')}</p>
                    <h2 className="mt-3 text-3xl font-bold text-dark sm:text-4xl">{t('home.team.title')}</h2>
                    <p className="mt-4 max-w-xl leading-relaxed text-slate-600">{t('home.team.description')}</p>
                </div>
                <div className="flex flex-wrap items-center gap-5 rounded-3xl border border-slate-200 bg-slate-50 p-6 sm:p-8">
                    <span aria-hidden="true" className="grid size-16 place-items-center rounded-full bg-dark text-lg font-bold text-white">{initials}</span>
                    <div>
                        <h3 className="text-xl font-bold text-dark">{COMPANY.director}</h3>
                        <p className="mt-1 text-sm text-slate-600">{t('about.directorTitle')}</p>
                    </div>
                    <Link href="/a-propos" className="group flex w-full items-center gap-2 border-t border-slate-200 pt-4 font-semibold text-primary">
                        {t('home.team.link')}
                        <ArrowRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
