
import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/Button';
import { Card, CardContent } from '../components/ui/Card';

const featureIcons = {
    skinAnalysis: <ScanFaceIcon />,
    productAnalyzer: <FlaskConicalIcon />,
    routinePlanner: <CalendarDaysIcon />,
};

const featureColors = [
    'bg-[#e9f0e5] text-[#718b70]',
    'bg-[#f8e9e7] text-[#bd8580]',
    'bg-[#eee9f5] text-[#907ba9]',
    'bg-[#f7efdf] text-[#b2935e]',
    'bg-[#f6e8ef] text-[#b77d98]',
    'bg-[#e7eff2] text-[#718f9c]',
    'bg-[#edf0df] text-[#84915f]',
];

const HomePage: React.FC = () => {
    const { t } = useTranslation();

    const features = [
        'skinAnalysis',
        'productAnalyzer',
        'routinePlanner',
    ];

    const howItWorksSteps = [
        {
            icon: <CameraIcon />,
            title: t('home.howItWorks.step1Title'),
            description: t('home.howItWorks.step1Desc'),
        },
        {
            icon: <SparklesIcon />,
            title: t('home.howItWorks.step2Title'),
            description: t('home.howItWorks.step2Desc'),
        },
        {
            icon: <ClipboardListIcon />,
            title: t('home.howItWorks.step3Title'),
            description: t('home.howItWorks.step3Desc'),
        },
    ];

    return (
        <main className="overflow-hidden bg-[#faf9f6] text-[#344238] dark:bg-gray-950 dark:text-gray-100">

            {/* Hero */}
            <section className="relative flex min-h-[570px] items-center overflow-hidden bg-[#e8eee4] px-5 py-20 dark:bg-[#202d25] sm:min-h-[650px] sm:px-10">
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1611930022073-b7a4ba5fcccd?w=1800&q=85"
                        alt=""
                        className="h-full w-full object-cover opacity-30"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-[#e8eee4]/95 via-[#e8eee4]/80 to-[#e8eee4]/20 dark:from-[#202d25]/95 dark:via-[#202d25]/80 dark:to-[#202d25]/30" />
                </div>

                <div className="relative z-10 mx-auto w-full max-w-7xl">
                    <div className="max-w-2xl">
                        <span className="inline-flex items-center gap-2 rounded-full border border-[#82977e]/30 bg-white/60 px-4 py-2 text-xs font-semibold tracking-[0.18em] text-[#647b62] backdrop-blur dark:bg-black/20 dark:text-[#c6d9c2]">
                            <SparklesIcon className="h-4 w-4" />
                            YOUR PERSONAL BEAUTY COMPANION
                        </span>

                        <h1 className="mt-7 text-4xl font-bold leading-[1.15] tracking-tight text-[#344638] dark:text-white sm:text-6xl lg:text-7xl">
                            {t('home.hero.title')}
                        </h1>

                        <p className="mt-6 max-w-xl text-base leading-8 text-[#5f7060] dark:text-gray-300 sm:text-lg">
                            {t('home.hero.subtitle')}
                        </p>

                        <div className="mt-9 flex flex-wrap items-center gap-4">
                            <Link to="/login">
                                <Button className="rounded-full px-8 py-3 shadow-lg">
                                    {t('home.hero.cta')} →
                                </Button>
                            </Link>

                            <a
                                href="#features"
                                className="rounded-full border border-[#82977e]/50 bg-white/50 px-7 py-3 text-sm font-semibold text-[#526b52] transition hover:bg-white dark:bg-black/20 dark:text-gray-200 dark:hover:bg-black/40"
                            >
                                Explore features
                            </a>
                        </div>

                        <div className="mt-12 flex flex-wrap gap-8">
                            <div>
                                <p className="text-2xl font-bold text-[#526b52] dark:text-[#c6d9c2]">01</p>
                                <p className="mt-1 text-xs text-[#68796a] dark:text-gray-400">Understand yourself</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-[#526b52] dark:text-[#c6d9c2]">02</p>
                                <p className="mt-1 text-xs text-[#68796a] dark:text-gray-400">Discover your routine</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-[#526b52] dark:text-[#c6d9c2]">03</p>
                                <p className="mt-1 text-xs text-[#68796a] dark:text-gray-400">Feel confident</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="pointer-events-none absolute -bottom-20 right-5 hidden h-80 w-80 rounded-full border border-white/50 lg:block" />
                <div className="pointer-events-none absolute -bottom-10 right-16 hidden h-64 w-64 rounded-full border border-white/50 lg:block" />
            </section>

            {/* Features */}
            <section id="features" className="mx-auto max-w-7xl px-5 py-20 sm:px-10 lg:py-28">
                <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
                    <div className="max-w-2xl">
                        <span className="text-xs font-bold tracking-[0.2em] text-[#82977e]">
                            DISCOVER NEOSKIN
                        </span>
                        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                            {t('home.features.title')}
                        </h2>
                        <p className="mt-4 max-w-xl leading-7 text-[#7b847b] dark:text-gray-400">
                            {t('home.features.subtitle')}
                        </p>
                    </div>

                    <Link
                        to="/login"
                        className="text-sm font-semibold text-[#718b70] transition hover:text-[#526b52]"
                    >
                        Get started with NeoSkin →
                    </Link>
                </div>

                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {features.map((featureKey, index) => (
                        <div
                            key={featureKey}
                            className="group"
                        >
                            <Card className="h-full overflow-hidden rounded-3xl border border-[#ecece5] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-gray-700 dark:bg-gray-900">
                                <CardContent className="p-7 sm:p-8">
                                    <div className={`mb-6 flex h-14 w-14 items-center justify-center rounded-2xl ${featureColors[index]}`}>
                                        {React.cloneElement(
                                            featureIcons[featureKey as keyof typeof featureIcons],
                                            { className: 'h-7 w-7' }
                                        )}
                                    </div>

                                    <h3 className="text-lg font-bold text-[#39493c] dark:text-white">
                                        {t(`sidebar.${featureKey}`)}
                                    </h3>

                                    <p className="mt-3 min-h-[52px] text-sm leading-6 text-[#818981] dark:text-gray-400">
                                        {t(`home.features.${featureKey}`)}
                                    </p>

                                    <Link
                                        to="/login"
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#718b70] transition group-hover:gap-3"
                                    >
                                        Explore feature <span>→</span>
                                    </Link>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>
            </section>

            {/* How it works */}
            <section
                id="how-it-works"
                className="bg-[#f0f2eb] px-5 py-20 dark:bg-gray-900 sm:px-10 lg:py-24"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto mb-14 max-w-2xl text-center">
                        <span className="text-xs font-bold tracking-[0.2em] text-[#82977e]">
                            SIMPLE & PERSONAL
                        </span>
                        <h2 className="mt-3 text-3xl font-bold sm:text-4xl">
                            {t('home.howItWorks.title')}
                        </h2>
                        <p className="mt-4 leading-7 text-[#7b847b] dark:text-gray-400">
                            {t('home.howItWorks.subtitle')}
                        </p>
                    </div>

                    <div className="grid gap-10 md:grid-cols-3">
                        {howItWorksSteps.map((step, index) => (
                            <div key={index} className="relative text-center">
                                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[28px] border border-white bg-white text-[#82977e] shadow-sm dark:border-gray-700 dark:bg-gray-800">
                                    {React.cloneElement(step.icon, {
                                        className: 'h-9 w-9',
                                    })}
                                </div>

                                <span className="mt-6 inline-block text-xs font-bold tracking-widest text-[#a0ad99]">
                                    STEP 0{index + 1}
                                </span>

                                <h3 className="mt-2 text-xl font-bold">
                                    {step.title}
                                </h3>

                                <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#818981] dark:text-gray-400">
                                    {step.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Final CTA */}
            <section className="px-5 py-20 sm:px-10 lg:py-28">
                <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[32px] bg-gradient-to-br from-[#dfe9dc] via-[#eee9e5] to-[#f4e5e4] px-6 py-16 text-center dark:from-[#26372d] dark:via-[#342e31] dark:to-[#3b2b30] sm:px-12">
                    <div className="pointer-events-none absolute -left-16 -top-20 h-64 w-64 rounded-full border border-white/40" />
                    <div className="pointer-events-none absolute -bottom-24 -right-12 h-72 w-72 rounded-full border border-white/40" />

                    <div className="relative z-10 mx-auto max-w-2xl">
                        <span className="text-xs font-bold tracking-[0.2em] text-[#718b70] dark:text-[#c6d9c2]">
                            YOUR JOURNEY STARTS HERE
                        </span>

                        <h2 className="mt-5 text-3xl font-bold leading-tight text-[#354638] dark:text-white sm:text-5xl">
                            {t('home.cta.title')}
                        </h2>

                        <p className="mt-5 leading-7 text-[#68786a] dark:text-gray-300">
                            {t('home.cta.subtitle')}
                        </p>

                        <Link to="/login">
                            <Button className="mt-8 rounded-full px-9 py-3 shadow-lg">
                                {t('home.cta.button')} →
                            </Button>
                        </Link>
                    </div>
                </div>
            </section>
        </main>
    );
};

// SVG Icons
function TestTubeIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5h0c-1.4 0-2.5-1.1-2.5-2.5V2" /><path d="M8.5 2h7" /><path d="M14.5 16h-5" /></svg>;
}

function ScissorsIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="6" cy="6" r="3" /><circle cx="6" cy="18" r="3" /><line x1="20" x2="8.12" y1="4" y2="15.88" /><line x1="14.47" x2="20" y1="14.48" y2="20" /><line x1="8.12" x2="12" y1="8.12" y2="12" /></svg>;
}

function ScanFaceIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M3 7V5a2 2 0 0 1 2-2h2" /><path d="M17 3h2a2 2 0 0 1 2 2v2" /><path d="M21 17v2a2 2 0 0 1-2 2h-2" /><path d="M7 21H5a2 2 0 0 1-2-2v-2" /><path d="M8 14s1.5 2 4 2 4-2 4-2" /><path d="M9 9h.01" /><path d="M15 9h.01" /></svg>;
}

function PaletteIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="13.5" cy="6.5" r=".5" /><circle cx="17.5" cy="10.5" r=".5" /><circle cx="8.5" cy="7.5" r=".5" /><circle cx="6.5" cy="12.5" r=".5" /><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.477-1.122-.297-.287-.74-.57-1.17-.75M12 22s1.714-6.286 4-8c1.286-1 2.857-2.5 4-4 1.143-1.5 1.5-3.5 1.5-5" /></svg>;
}

function LipstickIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m20.2 4.1-1.4 1.4c-1.2 1.2-1.2 3.1 0 4.2l1.4 1.4c1.2 1.2 3.1 1.2 4.2 0l1.4-1.4c1.2-1.2 1.2-3.1 0-4.2l-1.4-1.4c-1.1-1.2-3-1.2-4.2 0Z" /><path d="m14 11.2 2-2" /><path d="M12.5 18.5 11 20s-2 2-4 0-2-4 0-4l1.5-1.5" /><path d="m18 10-1.5-1.5" /><path d="M12.5 12.5 14 11" /><path d="M11 14 9.5 15.5" /><path d="m7 18-1.5-1.5" /></svg>;
}

function FlaskConicalIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M10 2v7.31" /><path d="M14 9.31V2" /><path d="M8.5 2h7" /><path d="M14 9.31 16.5 14h-9L10 9.31" /><path d="M7 14h10" /><path d="M7 18h10v2a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" /></svg>;
}

function CalendarDaysIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect width="18" height="18" x="3" y="4" rx="2" ry="2" /><line x1="16" x2="16" y1="2" y2="6" /><line x1="8" x2="8" y1="2" y2="6" /><line x1="3" x2="21" y1="10" y2="10" /><path d="M8 14h.01" /><path d="M12 14h.01" /><path d="M16 14h.01" /><path d="M8 18h.01" /><path d="M12 18h.01" /><path d="M16 18h.01" /></svg>;
}

function CameraIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>;
}

function SparklesIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9z" /><path d="M5 3v4" /><path d="M19 17v4" /><path d="M3 5h4" /><path d="M17 19h4" /></svg>;
}

function ClipboardListIcon({ className = "h-4 w-4" }: { className?: string }) {
    return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><rect x="8" y="2" width="8" height="4" rx="1" ry="1" /><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" /><path d="M12 11h4" /><path d="M12 16h4" /><path d="M8 11h.01" /><path d="M8 16h.01" /></svg>;
}

export default HomePage;
