
import React from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '../../contexts/ThemeContext';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { LanguageSwitcher } from '../../components/LanguageSwitcher';

const AppearanceSettingsPage: React.FC = () => {
    const { t } = useTranslation();
    const { theme, toggleTheme } = useTheme();

    const isDark = theme === 'dark';

    return (
        <div className="space-y-6">

            {/* Appearance Header */}
            <div className="rounded-[1.7rem] border border-[#e5eee5] bg-gradient-to-br from-[#e4efe3] via-[#f5f4ed] to-[#f8e9ec] p-5 sm:p-6">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-3xl shadow-sm">
                        🎨
                    </div>

                    <div>
                        <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                            PERSONALIZE YOUR SPACE
                        </p>
                        <h2 className="mt-1 text-lg font-bold text-[#294b37]">
                            {t('settings.appearance')}
                        </h2>
                        <p className="mt-1 text-xs leading-5 text-[#617766]">
                            Customize how NeoSkin looks and feels.
                        </p>
                    </div>
                </div>
            </div>

            {/* Theme Settings */}
            <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                <CardHeader className="border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                        DISPLAY PREFERENCES
                    </p>

                    <CardTitle className="mt-1 text-lg">
                        {t('settings.appearancePage.themeTitle')}
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5 p-5 sm:p-6">
                    <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                        {t('settings.appearancePage.themeDescription')}
                    </p>

                    {/* Theme Options */}
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

                        {/* Light Mode */}
                        <button
                            type="button"
                            onClick={() => {
                                if (isDark) toggleTheme();
                            }}
                            aria-pressed={!isDark}
                            className={`rounded-2xl border p-4 text-left transition-all ${
                                !isDark
                                    ? 'border-[#8eaf91] bg-[#edf4e9] ring-2 ring-[#8eaf91]/20 dark:border-[#8eaf91]'
                                    : 'border-[#e5eee5] bg-white hover:bg-[#f7f9f5] dark:border-gray-700 dark:bg-gray-800'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-2xl shadow-sm">
                                    ☀️
                                </span>

                                {!isDark && (
                                    <span className="text-xs font-bold text-[#557c62]">
                                        ✓ SELECTED
                                    </span>
                                )}
                            </div>

                            <p className="mt-4 text-sm font-bold text-gray-800 dark:text-gray-100">
                                {t('settings.appearancePage.lightMode')}
                            </p>

                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Clean and bright appearance.
                            </p>

                            <div className="mt-4 flex h-9 gap-1 overflow-hidden rounded-lg border border-gray-200 bg-[#faf9f5] p-1">
                                <div className="w-1/3 rounded bg-white" />
                                <div className="w-1/3 rounded bg-[#e5eee5]" />
                                <div className="w-1/3 rounded bg-[#f8e9ec]" />
                            </div>
                        </button>

                        {/* Dark Mode */}
                        <button
                            type="button"
                            onClick={() => {
                                if (!isDark) toggleTheme();
                            }}
                            aria-pressed={isDark}
                            className={`rounded-2xl border p-4 text-left transition-all ${
                                isDark
                                    ? 'border-[#8eaf91] bg-[#253b2d] ring-2 ring-[#8eaf91]/20'
                                    : 'border-[#e5eee5] bg-white hover:bg-[#f7f9f5] dark:border-gray-700 dark:bg-gray-800'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gray-800 text-2xl shadow-sm">
                                    🌙
                                </span>

                                {isDark && (
                                    <span className="text-xs font-bold text-[#c5dfc7]">
                                        ✓ SELECTED
                                    </span>
                                )}
                            </div>

                            <p className={`mt-4 text-sm font-bold ${
                                isDark ? 'text-white' : 'text-gray-800 dark:text-gray-100'
                            }`}>
                                {t('settings.appearancePage.darkMode')}
                            </p>

                            <p className={`mt-1 text-xs ${
                                isDark ? 'text-gray-300' : 'text-gray-500 dark:text-gray-400'
                            }`}>
                                Comfortable low-light appearance.
                            </p>

                            <div className="mt-4 flex h-9 gap-1 overflow-hidden rounded-lg border border-gray-600 bg-gray-900 p-1">
                                <div className="w-1/3 rounded bg-gray-800" />
                                <div className="w-1/3 rounded bg-[#253b2d]" />
                                <div className="w-1/3 rounded bg-[#493542]" />
                            </div>
                        </button>
                    </div>

                    {/* Theme Toggle */}
                    <div className="flex items-center justify-between gap-4 rounded-2xl border border-[#e5eee5] p-4 dark:border-gray-700">
                        <div className="flex items-center gap-3">
                            <span className="text-2xl">
                                {isDark ? '🌙' : '☀️'}
                            </span>

                            <div>
                                <p className="text-sm font-bold text-gray-800 dark:text-gray-100">
                                    {isDark
                                        ? t('settings.appearancePage.darkMode')
                                        : t('settings.appearancePage.lightMode')}
                                </p>

                                <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                    {isDark ? 'Dark theme is active' : 'Light theme is active'}
                                </p>
                            </div>
                        </div>

                        <button
                            type="button"
                            role="switch"
                            aria-checked={isDark}
                            aria-label="Toggle dark mode"
                            onClick={toggleTheme}
                            className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-[#789b7d] focus:ring-offset-2 ${
                                isDark ? 'bg-[#557c62]' : 'bg-gray-300'
                            }`}
                        >
                            <span
                                className={`inline-block h-5 w-5 rounded-full bg-white shadow-md transition-transform ${
                                    isDark ? 'translate-x-6' : 'translate-x-1'
                                }`}
                            />
                        </button>
                    </div>
                </CardContent>
            </Card>

            {/* Language Settings */}
            <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                <CardHeader className="border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                        LANGUAGE PREFERENCES
                    </p>

                    <CardTitle className="mt-1 text-lg">
                        {t('settings.appearancePage.languageTitle')}
                    </CardTitle>
                </CardHeader>

                <CardContent className="space-y-5 p-5 sm:p-6">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf4e9] text-2xl">
                            🌐
                        </div>

                        <p className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                            {t('settings.appearancePage.languageDescription')}
                        </p>
                    </div>

                    <div className="rounded-2xl border border-[#e5eee5] bg-[#fafbf9] p-4 dark:border-gray-700 dark:bg-gray-800">
                        <LanguageSwitcher variant="settings" />
                    </div>
                </CardContent>
            </Card>

            <div className="rounded-2xl bg-[#f7f9f5] p-4 text-center dark:bg-gray-800">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                    ✨ Your NeoSkin experience, your way.
                </p>
            </div>
        </div>
    );
};

export default AppearanceSettingsPage;
