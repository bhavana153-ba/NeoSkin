
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

const DashboardPage: React.FC = () => {
    const { t } = useTranslation();
    const { user } = useAuth();

    if (!user) return null;

    const features = [
        {
            title: t('sidebar.skinAnalysis'),
            description: t('dashboard.features.skinAnalysisDesc'),
            path: '/app/skin-analysis',
            icon: '✦',
            color: 'from-rose-100 to-pink-50',
            accent: 'text-rose-600',
            label: 'SKIN CARE',
        },
        
    
        {
            title: t('sidebar.productAnalyzer'),
            description: t('dashboard.features.productAnalyzerDesc'),
            path: '/app/product-analyzer',
            icon: '◇',
            color: 'from-violet-100 to-purple-50',
            accent: 'text-violet-700',
            label: 'PRODUCTS',
        },
        {
            title: t('sidebar.routinePlanner'),
            description: t('dashboard.features.routinePlannerDesc'),
            path: '/app/skincare-planner',
            icon: '◷',
            color: 'from-emerald-100 to-green-50',
            accent: 'text-emerald-700',
            label: 'DAILY CARE',
        },
        {
            title: t('sidebar.skinJournal'),
            description: t('dashboard.features.skinJournalDesc'),
            path: '/app/skin-journal',
            icon: '♡',
            color: 'from-pink-100 to-rose-50',
            accent: 'text-pink-700',
            label: 'TRACK PROGRESS',
        },
    
    ];

    return (
        <main className="w-full min-w-0 space-y-8 pb-10">

            {/* Welcome Hero */}
            <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#dcebe0] via-[#edf4e9] to-[#f9e9e6] px-6 py-9 shadow-sm sm:px-10 sm:py-12 lg:px-14">

                <div className="pointer-events-none absolute -right-16 -top-20 h-72 w-72 rounded-full bg-white/40 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-24 right-1/4 h-64 w-64 rounded-full bg-rose-200/30 blur-3xl" />

                <div className="relative z-10 max-w-3xl">

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62] sm:text-xs">
                        <span>✦</span>
                        YOUR PERSONAL BEAUTY SPACE
                    </div>

                    <h1 className="mt-6 text-3xl font-bold leading-tight tracking-tight text-[#294b37] sm:text-4xl lg:text-5xl">
                        Welcome back,
                        <br />
                        <span className="break-words">{user.name}!</span>
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#617766] sm:text-base">
                        Your journey to healthier skin starts here.
                        Explore your personalized care tools and track your progress.
                    </p>

                    <div className="mt-7 flex flex-wrap gap-3">
                        <Link
                            to="/app/skin-analysis"
                            className="inline-flex items-center justify-center rounded-full bg-[#557c62] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-green-900/10 transition duration-300 hover:-translate-y-1 hover:bg-[#3f684d] hover:shadow-xl"
                        >
                            Start Skin Analysis <span className="ml-2">→</span>
                        </Link>

                        <Link
                            to="/app/skincare-planner"
                            className="inline-flex items-center justify-center rounded-full border border-[#9bb6a0] bg-white/70 px-6 py-3 text-sm font-semibold text-[#42664c] transition duration-300 hover:-translate-y-1 hover:bg-white"
                        >
                            View My Routine
                        </Link>
                    </div>
                </div>

                <div className="pointer-events-none absolute bottom-5 right-8 hidden text-8xl text-[#73977c]/30 lg:block xl:text-9xl">
                    ❀
                </div>

                <div className="pointer-events-none absolute right-40 top-10 hidden text-3xl text-white/60 lg:block">
                    ✧
                </div>
            </section>


            {/* Dashboard Heading */}
            <section>
                <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.22em] text-[#78927d] sm:text-xs">
                            EXPLORE NEOSKIN
                        </p>

                        <h2 className="mt-2 text-xl font-bold tracking-tight text-gray-800 dark:text-gray-100 sm:text-2xl">
                            Your Care Dashboard
                        </h2>

                        
                    </div>

                    <Link
                        to="/app/profile"
                        className="text-sm font-semibold text-[#557c62] transition hover:text-[#365b40] hover:underline"
                    >
                        My Profile →
                    </Link>
                </div>


                {/* Feature Cards */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                    {features.map((feature) => (
                        <Link
                            key={feature.path}
                            to={feature.path}
                            className="group relative flex min-h-[220px] flex-col overflow-hidden rounded-[1.7rem] border border-gray-100 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-[#dcebe0] hover:shadow-xl dark:border-gray-700 dark:bg-gray-800"
                        >
                            <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${feature.color} opacity-80 transition duration-500 group-hover:scale-125`} />

                            <div className="relative z-10 flex h-full flex-col">

                                <div className="flex items-center justify-between">
                                    <div className={`flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${feature.color} text-3xl ${feature.accent} shadow-sm`}>
                                        {feature.icon}
                                    </div>

                                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-50 text-sm text-gray-400 transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:bg-[#edf4e9] group-hover:text-[#557c62] dark:bg-gray-700">
                                        ↗
                                    </span>
                                </div>

                                <p className={`mt-6 text-[10px] font-bold tracking-[0.18em] ${feature.accent}`}>
                                    {feature.label}
                                </p>

                                <h3 className="mt-2 text-lg font-bold text-gray-800 transition group-hover:text-[#557c62] dark:text-gray-100">
                                    {feature.title}
                                </h3>

                                <p className="mt-2 flex-grow text-sm leading-6 text-gray-500 dark:text-gray-400">
                                    {feature.description}
                                </p>

                                <div className="mt-5 flex items-center gap-2 text-sm font-semibold text-[#557c62]">
                                    Explore feature
                                    <span className="transition duration-300 group-hover:translate-x-2">→</span>
                                </div>
                            </div>
                        </Link>
                    ))}

                </div>
            </section>


            {/* Personal Sections */}
            <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">

                {/* Skin Profile */}
                <div className="relative overflow-hidden rounded-[1.7rem] border border-[#e5eee5] bg-gradient-to-br from-[#f0f6ef] to-[#f8faf5] p-6 sm:p-7 dark:border-gray-700 dark:from-gray-800 dark:to-gray-800">

                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/50 blur-2xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl text-rose-500 shadow-sm dark:bg-gray-700">
                                ♡
                            </span>

                            <div>
                                <h3 className="font-bold text-[#365b40] dark:text-gray-100">
                                    Your Skin Profile
                                </h3>

                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    Your personal skin assessment
                                </p>
                            </div>
                        </div>

                        <div className="mt-6">
                            {user.skinProfile ? (
                                <>
                                    <p className="text-sm font-medium leading-6 text-gray-700 dark:text-gray-200">
                                        {user.skinProfile.overallAssessment}
                                    </p>

                                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                                        {user.skinProfile.conditions.length} recorded skin conditions
                                    </p>

                                    <Link
                                        to="/app/skin-analysis"
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#557c62] hover:underline"
                                    >
                                        View assessment →
                                    </Link>
                                </>
                            ) : (
                                <>
                                    <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                                        Your skin profile is waiting to be created.
                                        Complete your first skin analysis to get started.
                                    </p>

                                    <Link
                                        to="/app/skin-analysis"
                                        className="mt-5 inline-flex items-center rounded-full bg-[#557c62] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3f684d]"
                                    >
                                        Create Skin Profile →
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>


                {/* AI Assistant */}
                <div className="relative overflow-hidden rounded-[1.7rem] border border-[#eee5f3] bg-gradient-to-br from-[#f5eff9] to-[#fdf1ee] p-6 sm:p-7 dark:border-gray-700 dark:from-gray-800 dark:to-gray-800">

                    <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-white/50 blur-2xl" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl text-violet-600 shadow-sm dark:bg-gray-700">
                                ✧
                            </span>

                            <div>
                                <h3 className="font-bold text-gray-800 dark:text-gray-100">
                                    Meet Your AI Assistant
                                </h3>

                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    Your personal skincare companion
                                </p>
                            </div>
                        </div>

                        

                        <Link
                            to="/app/ai-assistant"
                            className="mt-5 inline-flex items-center rounded-full bg-[#79628d] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#604c73]"
                        >
                            Chat with AI →
                        </Link>
                    </div>
                </div>

            </section>


            {/* Footer */}
            <footer className="border-t border-gray-100 pt-6 text-center dark:border-gray-700">
                <p className="text-[10px] font-semibold tracking-[0.2em] text-gray-400">
                    NEOSKIN · AI-POWERED SKIN CARE
                </p>

                <p className="mt-2 text-xs text-gray-400">
                    Your care journey, thoughtfully personalized.
                </p>
            </footer>

        </main>
    );
};

export default DashboardPage;
