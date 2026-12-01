
import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { ThemeToggleSidebar } from '../ui/ThemeToggle';
import { Search } from '../Search';
import { LanguageSwitcher } from '../LanguageSwitcher';

export const Sidebar: React.FC = () => {
    const { logout } = useAuth();
    const location = useLocation();
    const { t } = useTranslation();

    const navItems = [
        { path: '/app', label: t('sidebar.dashboard'), icon: <HomeIcon /> },
        { path: '/app/skin-analysis', label: t('sidebar.skinAnalysis'), icon: <ScanFaceIcon /> },
        { path: '/app/product-analyzer', label: t('sidebar.productAnalyzer'), icon: <FlaskConicalIcon /> },
        { path: '/app/skincare-planner', label: t('sidebar.routinePlanner'), icon: <CalendarDaysIcon /> },
        { path: '/app/skin-journal', label: t('sidebar.skinJournal'), icon: <BookMarkedIcon /> },
        { path: '/app/ai-assistant', label: t('sidebar.aiAssistant'), icon: <SparklesIcon /> },
        { path: '/app/profile', label: t('sidebar.profile'), icon: <UserIcon /> },
        { path: '/app/settings/profile', label: t('sidebar.settings'), icon: <SettingsIcon /> },
    ];

    const getLinkClass = (path: string) => {
        const isActive =
            path === '/app'
                ? location.pathname === '/app'
                : path === '/app/settings/profile'
                    ? location.pathname.startsWith('/app/settings')
                    : location.pathname === path;

        return `
            group relative flex items-center gap-3
            rounded-2xl px-3 py-2.5 mb-1
            text-sm font-medium
            transition-all duration-300 ease-out
            ${
                isActive
                    ? 'bg-gradient-to-r from-[#dcebe0] via-[#f2e9ed] to-[#f8e9e3] text-[#365c43] shadow-sm dark:from-[#344d3c] dark:via-[#493c4a] dark:to-[#503e3b] dark:text-[#e5f2e8]'
                    : 'text-gray-600 hover:bg-gradient-to-r hover:from-[#f0f5ed] hover:to-[#faeff1] hover:text-[#456b50] dark:text-gray-300 dark:hover:bg-gray-700/70 dark:hover:text-white'
            }
        `;
    };

    return (
        <aside className="hidden h-screen border-r border-[#e8eee5] bg-gradient-to-b from-[#fbfcf8] via-[#f5f8f1] to-[#f9f0ed] dark:border-gray-700 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 lg:block">

            <div className="flex h-full max-h-screen flex-col gap-3 px-3 py-4">

                {/* BRAND */}
                <div className="flex h-16 items-center border-b border-[#e5ebe2] px-4 dark:border-gray-700">
                    <NavLink to="/app" className="group flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#dcebe0] to-[#f2dfe5] text-[#52765b] shadow-sm transition duration-300 group-hover:rotate-6 group-hover:scale-110">
                            <LeafIcon className="h-6 w-6" />
                        </div>

                        <div>
                            <span className="block text-xl font-extrabold tracking-[0.12em] text-[#466b50] dark:text-[#d5e8d8]">
                                NeoSkin
                                <span className="text-[#d99b9e]">.</span>
                            </span>

                            <span className="text-[9px] font-semibold tracking-[0.2em] text-[#9a9b8c]">
                                BEAUTY & WELLNESS
                            </span>
                        </div>
                    </NavLink>
                </div>

                {/* SEARCH */}
                <div className="rounded-2xl bg-white/60 p-2 shadow-sm dark:bg-gray-800/60">
                    <Search navItems={navItems} />
                </div>

                {/* NAVIGATION */}
                <div className="flex-1 overflow-y-auto py-2">
                    <p className="mb-3 px-4 text-[10px] font-bold tracking-[0.2em] text-[#a0a997]">
                        YOUR WORKSPACE
                    </p>

                    <nav className="flex flex-col gap-1">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === '/app'}
                                className={getLinkClass(item.path)}
                            >
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/70 text-[#66856b] shadow-sm transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 dark:bg-white/10 dark:text-[#c5dfca]">
                                    {item.icon}
                                </span>

                                <span className="flex-1 tracking-wide">
                                    {item.label}
                                </span>

                                <span className="text-base text-[#76977c] opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-70">
                                    →
                                </span>
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* BOTTOM SETTINGS */}
                <div className="space-y-3 border-t border-[#e5ebe2] px-2 pt-4 dark:border-gray-700">

                    <div className="rounded-2xl bg-white/60 p-2 dark:bg-gray-800/60">
                        <LanguageSwitcher variant="sidebar" />
                    </div>

                    <div className="rounded-2xl bg-white/60 p-2 dark:bg-gray-800/60">
                        <ThemeToggleSidebar />
                    </div>

                    <button
                        onClick={logout}
                        className="group flex w-full items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium text-[#a36c70] transition-all duration-300 hover:bg-[#f8e8e8] hover:text-[#a04e57] dark:text-rose-300 dark:hover:bg-rose-950/40"
                    >
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#f8e8e8] text-[#b6787b] transition group-hover:scale-110 dark:bg-rose-950/40 dark:text-rose-300">
                            <LogOutIcon />
                        </span>

                        {t('sidebar.logout')}
                    </button>
                </div>

                {/* FOOTER */}
                <p className="pb-1 text-center text-[9px] tracking-widest text-[#a7aa9e]">
                    NEOSKIN © 2026
                </p>
            </div>
        </aside>
    );
};

// SVG ICONS

function HomeIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
            <path d="M9 22V12h6v10" />
        </svg>
    );
}

function ScanFaceIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M3 7V5a2 2 0 0 1 2-2h2M17 3h2a2 2 0 0 1 2 2v2M21 17v2a2 2 0 0 1-2 2h-2M7 21H5a2 2 0 0 1-2-2v-2" />
            <path d="M8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01" />
        </svg>
    );
}

function FlaskConicalIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M10 2v7.31M14 9.31V2M8.5 2h7M14 9.31 16.5 14h-9L10 9.31M7 14h10" />
            <path d="M7 18h10v2a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2Z" />
        </svg>
    );
}

function CalendarDaysIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <rect x="3" y="4" width="18" height="18" rx="2" />
            <path d="M16 2v4M8 2v4M3 10h18M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01" />
        </svg>
    );
}

function BookMarkedIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M4 22h14a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16l-2 2Z" />
            <path d="M14 2v20M8 7h4M8 12h4M8 17h2" />
        </svg>
    );
}

function SparklesIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="m12 3-1.9 5.8-5.8 1.9 5.8 1.9 1.9 5.8 1.9-5.8 5.8-1.9-5.8-1.9z" />
            <path d="M5 3v4M19 17v4M3 5h4M17 19h4" />
        </svg>
    );
}

function UserIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
        </svg>
    );
}

function SettingsIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <circle cx="12" cy="12" r="3" />
            <path d="m19.4 15 .1.1a2 2 0 0 1-2.8 2.8l-.1-.1a2 2 0 0 0-3.4 1.4v.3a2 2 0 0 1-4 0v-.2a2 2 0 0 0-3.4-1.4l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a2 2 0 0 0-1.4-3.4h-.3a2 2 0 0 1 0-4h.2a2 2 0 0 0 1.4-3.4l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a2 2 0 0 0 3.4-1.4v-.3a2 2 0 0 1 4 0v.2a2 2 0 0 0 3.4 1.4l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a2 2 0 0 0 1.4 3.4h.3a2 2 0 0 1 0 4h-.2a2 2 0 0 0-1.4 3.4Z" />
        </svg>
    );
}

function LeafIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M11 20A7 7 0 0 1 4 13q0-3.5 2.5-6.5A10 10 0 0 1 20 4a7 7 0 0 1-7 7q-3.5 0-6.5 2.5Z" />
            <path d="M12 21a7 7 0 0 0 7-7q0-3.5-2.5-6.5A10 10 0 0 0 4 4" />
        </svg>
    );
}

function LogOutIcon({ className = "h-5 w-5" }: { className?: string }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="m16 17 5-5-5-5M21 12H9" />
        </svg>
    );
}
