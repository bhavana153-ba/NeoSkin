
import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import QRCode from '../components/QRCode';

const ProfilePage: React.FC = () => {
    const { user } = useAuth();
    const { t } = useTranslation();

    const profileUrl = `${window.location.origin}/#/app/profile`;

    const calculateAge = (dob: string | undefined) => {
        if (!dob) return null;

        const birthDate = new Date(dob);
        const today = new Date();

        let age = today.getFullYear() - birthDate.getFullYear();
        const monthDifference = today.getMonth() - birthDate.getMonth();

        if (
            monthDifference < 0 ||
            (monthDifference === 0 && today.getDate() < birthDate.getDate())
        ) {
            age--;
        }

        return age;
    };

    if (!user) return null;

    const age = calculateAge(user.dob);

    return (
        <main className="w-full min-w-0 space-y-7 pb-10">

            {/* Profile Hero */}
            <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e4efe3] via-[#f5f4ed] to-[#f8e9ec] px-6 py-9 shadow-sm sm:px-10 sm:py-11">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-1/3 h-52 w-52 rounded-full bg-rose-200/30 blur-3xl" />

                <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-center">
                    <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-[1.7rem] border-4 border-white/70 bg-[#d6e6d5] text-4xl shadow-sm">
                        👩🏻
                    </div>

                    <div className="min-w-0">
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#557c62]">
                            YOUR PERSONAL SPACE
                        </p>

                        <h1 className="mt-2 break-words text-3xl font-bold tracking-tight text-[#294b37] sm:text-4xl">
                            {user.name}
                        </h1>

                        <p className="mt-2 break-all text-sm text-[#617766]">
                            {user.email}
                        </p>
                    </div>

                    <div className="sm:ml-auto">
                        <Link to="/app/settings/profile">
                            <Button className="rounded-full">
                                ✎ {t('dashboard.editProfile')}
                            </Button>
                        </Link>
                    </div>
                </div>

                <div className="pointer-events-none absolute bottom-2 right-8 hidden text-8xl text-[#73977c]/30 sm:block">
                    ♡
                </div>
            </section>

            {/* Quick Information */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Card className="rounded-2xl border border-[#e5eee5] shadow-sm dark:border-gray-700">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf4e9] text-2xl">
                            🎂
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-500">
                                {t('profile.age')}
                            </p>
                            <p className="mt-1 text-xl font-bold text-gray-800 dark:text-gray-100">
                                {age !== null ? `${age} ${t('profile.yearsOld')}` : 'Not added'}
                            </p>
                        </div>
                    </CardContent>
                </Card>

                <Card className="rounded-2xl border border-[#eee5ed] shadow-sm dark:border-gray-700">
                    <CardContent className="flex items-center gap-4 p-5">
                        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f8eaf0] text-2xl">
                            ✨
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-500">
                                {t('dashboard.skinProfileTitle')}
                            </p>
                            <p className="mt-1 text-xl font-bold text-gray-800 dark:text-gray-100">
                                {user.skinProfile ? 'Analysis available' : 'Not analysed yet'}
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </section>

            {/* Main Profile Content */}
            <section className="grid grid-cols-1 gap-6 lg:grid-cols-3">

                {/* Personal Information */}
                <div className="space-y-6 lg:col-span-2">

                    <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                        <CardHeader className="flex flex-row items-center justify-between gap-3 border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                            <div>
                                <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                                    ACCOUNT DETAILS
                                </p>
                                <CardTitle className="mt-1 text-lg">
                                    {t('profile.personalInfo')}
                                </CardTitle>
                            </div>

                            <Link to="/app/settings/profile">
                                <Button variant="ghost" size="sm">
                                    {t('dashboard.editProfile')}
                                </Button>
                            </Link>
                        </CardHeader>

                        <CardContent className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
                            <div className="rounded-2xl bg-[#f7f9f5] p-4 dark:bg-gray-800">
                                <p className="text-xs font-medium text-gray-500">
                                    {t('profile.name')}
                                </p>
                                <p className="mt-2 break-words font-semibold text-gray-800 dark:text-gray-100">
                                    {user.name}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-[#f7f9f5] p-4 dark:bg-gray-800">
                                <p className="text-xs font-medium text-gray-500">
                                    {t('profile.email')}
                                </p>
                                <p className="mt-2 break-all font-semibold text-gray-800 dark:text-gray-100">
                                    {user.email}
                                </p>
                            </div>

                            {user.dob && (
                                <div className="rounded-2xl bg-[#f7f9f5] p-4 dark:bg-gray-800">
                                    <p className="text-xs font-medium text-gray-500">
                                        {t('profile.dob')}
                                    </p>
                                    <p className="mt-2 font-semibold text-gray-800 dark:text-gray-100">
                                        {new Date(user.dob).toLocaleDateString()}
                                    </p>
                                </div>
                            )}

                            {age !== null && (
                                <div className="rounded-2xl bg-[#f7f9f5] p-4 dark:bg-gray-800">
                                    <p className="text-xs font-medium text-gray-500">
                                        {t('profile.age')}
                                    </p>
                                    <p className="mt-2 font-semibold text-gray-800 dark:text-gray-100">
                                        {age} {t('profile.yearsOld')}
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Skin Profile */}
                    <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                        <CardHeader className="border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                            <div>
                                <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                                    YOUR SKINCARE
                                </p>
                                <CardTitle className="mt-1 text-lg">
                                    {t('dashboard.skinProfileTitle')}
                                </CardTitle>
                            </div>
                        </CardHeader>

                        <CardContent className="p-5 sm:p-6">
                            {user.skinProfile ? (
                                <div className="space-y-5">
                                    <div className="rounded-2xl bg-[#f7f9f5] p-5 dark:bg-gray-800">
                                        <h4 className="text-xs font-bold tracking-wider text-[#78927d]">
                                            {t('profile.assessment')}
                                        </h4>
                                        <p className="mt-3 text-sm leading-7 text-gray-700 dark:text-gray-200">
                                            {user.skinProfile.overallAssessment}
                                        </p>
                                    </div>

                                    <div>
                                        <h4 className="text-xs font-bold tracking-wider text-[#78927d]">
                                            {t('profile.conditions')}
                                        </h4>

                                        {user.skinProfile.conditions.length > 0 ? (
                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {user.skinProfile.conditions.map(condition => (
                                                    <span
                                                        key={condition.condition}
                                                        className="rounded-full border border-[#dce8da] bg-[#edf4e9] px-4 py-2 text-xs font-semibold text-[#557c62]"
                                                    >
                                                        {condition.condition}
                                                    </span>
                                                ))}
                                            </div>
                                        ) : (
                                            <p className="mt-3 text-sm text-gray-500">
                                                {t('profile.noConditions')}
                                            </p>
                                        )}
                                    </div>

                                    <Link to="/app/skin-analysis" className="block">
                                        <Button variant="secondary" className="w-full rounded-full">
                                            {t('dashboard.viewDetails')} →
                                        </Button>
                                    </Link>
                                </div>
                            ) : (
                                <div className="rounded-2xl bg-[#f7f9f5] px-5 py-9 text-center dark:bg-gray-800">
                                    <div className="text-4xl">🌿</div>
                                    <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
                                        {t('dashboard.noAnalysisText')}
                                    </p>

                                    <Link to="/app/skin-analysis">
                                        <Button className="mt-5 rounded-full">
                                            {t('dashboard.getStarted')} →
                                        </Button>
                                    </Link>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Share Profile */}
                <div className="space-y-6">
                    <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                        <CardHeader className="px-5 pt-5">
                            <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                                CONNECT & SHARE
                            </p>
                            <CardTitle className="mt-1 text-lg">
                                {t('profile.shareableProfile')}
                            </CardTitle>
                        </CardHeader>

                        <CardContent className="flex flex-col items-center px-5 pb-7 text-center">
                            <div className="mt-3 rounded-[1.5rem] border border-[#e5eee5] bg-white p-4 shadow-sm">
                                <QRCode value={profileUrl} size={160} />
                            </div>

                            <p className="mt-5 text-sm leading-6 text-gray-500 dark:text-gray-400">
                                {t('profile.scanToShare')}
                            </p>

                            <div className="mt-5 w-full rounded-2xl bg-[#edf4e9] p-4 text-left dark:bg-gray-800">
                                <p className="text-xs font-semibold text-[#557c62]">
                                    ✦ Your NeoSkin profile
                                </p>
                                <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                    Scan the QR code to open your profile page.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    <div className="rounded-[1.7rem] border border-[#eee5ed] bg-gradient-to-br from-[#f8eaf0] to-[#f5f0f6] p-6 dark:border-gray-700 dark:from-gray-800 dark:to-gray-800">
                        <div className="text-3xl">🌸</div>
                        <h3 className="mt-3 font-bold text-[#714e60] dark:text-gray-100">
                            Your journey, your glow.
                        </h3>
                        <p className="mt-2 text-sm leading-6 text-[#876b79] dark:text-gray-400">
                            Keep exploring, learning and building a skincare routine that works for you.
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
};

export default ProfilePage;
