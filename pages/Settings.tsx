
import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

const SettingsPage: React.FC = () => {
    const { t } = useTranslation();

    const navItems = [
        {
            path: '/app/settings/profile',
            label: t('settings.profile'),
            icon: '👤',
            description: 'Personal information'
        },
        {
            path: '/app/settings/account',
            label: t('settings.account'),
            icon: '🔐',
            description: 'Account preferences'
        },
        {
            path: '/app/settings/appearance',
            label: t('settings.appearance'),
            icon: '🎨',
            description: 'Theme and display'
        }
    ];

    const getLinkClass = ({ isActive }: { isActive: boolean }) =>
        `flex items-center gap-3 rounded-2xl border p-4 transition-all duration-200 ${
            isActive
                ? 'border-[#cbdcc9] bg-[#edf4e9] text-[#456b50] shadow-sm dark:border-[#557c62] dark:bg-[#253b2d] dark:text-[#c5dfc7]'
                : 'border-transparent bg-white text-gray-600 hover:border-[#e5eee5] hover:bg-[#f7f9f5] dark:bg-gray-900 dark:text-gray-300 dark:hover:bg-gray-800'
        }`;

    return (
        <main className="w-full min-w-0 space-y-7 pb-10">

            {/* Header */}
            <section className="relative overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e4efe3] via-[#f5f4ed] to-[#f8e9ec] px-6 py-9 shadow-sm sm:px-10 sm:py-11">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />

                <div className="relative z-10">
                    <span className="inline-flex rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62]">
                        ⚙ PERSONAL PREFERENCES
                    </span>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#294b37] sm:text-4xl">
                        {t('settings.title')}
                    </h1>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-[#617766] sm:text-base">
                        {t('settings.description')}
                    </p>
                </div>

                <span className="pointer-events-none absolute bottom-2 right-8 hidden text-8xl text-[#73977c]/30 sm:block">
                    ♡
                </span>
            </section>

            {/* Settings Layout */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">

                {/* Navigation */}
                <aside className="h-fit rounded-[1.7rem] border border-[#e5eee5] bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900">
                    <div className="px-3 pb-3">
                        <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                            SETTINGS MENU
                        </p>
                    </div>

                    <nav className="flex gap-2 overflow-x-auto lg:flex-col">
                        {navItems.map(item => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                className={getLinkClass}
                            >
                                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f1f5ef] text-xl dark:bg-gray-700">
                                    {item.icon}
                                </span>

                                <span className="min-w-0">
                                    <span className="block whitespace-nowrap text-sm font-bold">
                                        {item.label}
                                    </span>
                                    <span className="mt-1 hidden text-xs opacity-70 lg:block">
                                        {item.description}
                                    </span>
                                </span>

                                <span className="ml-auto hidden text-sm lg:block">
                                    →
                                </span>
                            </NavLink>
                        ))}
                    </nav>

                    <div className="mt-5 hidden rounded-2xl bg-gradient-to-br from-[#edf4e9] to-[#f8eaf0] p-4 lg:block">
                        <span className="text-2xl">🌸</span>
                        <p className="mt-2 text-sm font-bold text-[#456b50]">
                            Make it yours
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#718574]">
                            Personalize your NeoSkin experience.
                        </p>
                    </div>
                </aside>

                {/* Selected Settings Content */}
                <div className="min-w-0 rounded-[1.7rem] border border-[#e5eee5] bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-6">
                    <Outlet />
                </div>
            </section>
        </main>
    );
};

export default SettingsPage;
