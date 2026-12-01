
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../hooks/useAuth';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import QRCode from '../../components/QRCode';

const ProfileSettingsPage: React.FC = () => {
    const { user, updateUser } = useAuth();
    const { t } = useTranslation();

    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [dob, setDob] = useState(user?.dob || '');
    const [age, setAge] = useState<number | null>(null);
    const [isSaved, setIsSaved] = useState(false);

    const profileUrl = `${window.location.origin}/#/app/settings/profile`;

    useEffect(() => {
        if (!dob) {
            setAge(null);
            return;
        }

        const birthDate = new Date(`${dob}T00:00:00`);
        const today = new Date();

        let calculatedAge =
            today.getFullYear() - birthDate.getFullYear();

        const monthDifference = today.getMonth() - birthDate.getMonth();

        if (
            monthDifference < 0 ||
            (monthDifference === 0 &&
                today.getDate() < birthDate.getDate())
        ) {
            calculatedAge--;
        }

        setAge(calculatedAge >= 0 ? calculatedAge : null);
    }, [dob]);

    useEffect(() => {
        if (!isSaved) return;

        const timer = window.setTimeout(() => {
            setIsSaved(false);
        }, 3000);

        return () => window.clearTimeout(timer);
    }, [isSaved]);

    const handleSaveChanges = () => {
        if (!name.trim() || !email.trim()) return;

        updateUser({
            name: name.trim(),
            email: email.trim(),
            dob
        });

        setIsSaved(true);
    };

    return (
        <div className="space-y-6">

            {/* Personal Information */}
            <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">

                <CardHeader className="border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                        ACCOUNT DETAILS
                    </p>

                    <CardTitle className="mt-1 text-lg">
                        {t('profile.personalInfo')}
                    </CardTitle>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Manage your personal information.
                    </p>
                </CardHeader>

                <CardContent className="space-y-5 p-5 sm:p-6">

                    {/* Name */}
                    <div>
                        <label
                            htmlFor="profile-name"
                            className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                        >
                            {t('profile.name')}
                        </label>

                        <Input
                            id="profile-name"
                            type="text"
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Enter your name"
                        />
                    </div>

                    {/* Email */}
                    <div>
                        <label
                            htmlFor="profile-email"
                            className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                        >
                            {t('profile.email')}
                        </label>

                        <Input
                            id="profile-email"
                            type="email"
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="Enter your email"
                        />
                    </div>

                    {/* Date of Birth */}
                    <div>
                        <label
                            htmlFor="profile-dob"
                            className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                        >
                            {t('profile.dob')}
                        </label>

                        <Input
                            id="profile-dob"
                            type="date"
                            value={dob}
                            onChange={e => setDob(e.target.value)}
                        />
                    </div>

                    {/* Age Display */}
                    {age !== null && (
                        <div className="flex items-center gap-4 rounded-2xl border border-[#e0eadf] bg-[#f1f6ef] p-4 dark:border-gray-700 dark:bg-gray-800">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-2xl shadow-sm dark:bg-gray-700">
                                🎂
                            </div>

                            <div>
                                <p className="text-xs font-medium text-gray-500 dark:text-gray-400">
                                    {t('profile.age')}
                                </p>

                                <p className="mt-1 text-lg font-bold text-[#456b50] dark:text-[#c5dfc7]">
                                    {age} {t('profile.yearsOld')}
                                </p>
                            </div>
                        </div>
                    )}

                    {/* Save */}
                    <div className="flex flex-wrap items-center gap-4 border-t border-[#edf0eb] pt-5 dark:border-gray-700">
                        <Button
                            onClick={handleSaveChanges}
                            disabled={!name.trim() || !email.trim()}
                            className="rounded-full px-7"
                        >
                            {t('profile.save')} →
                        </Button>

                        {isSaved && (
                            <div className="flex items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-medium text-green-700 dark:bg-green-900/20 dark:text-green-400">
                                <CheckCircleIcon />
                                {t('profile.savedSuccess')}
                            </div>
                        )}
                    </div>

                </CardContent>
            </Card>

            {/* Shareable Profile */}
            <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">

                <CardHeader className="border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                        CONNECT & SHARE
                    </p>

                    <CardTitle className="mt-1 text-lg">
                        {t('profile.shareableProfile')}
                    </CardTitle>
                </CardHeader>

                <CardContent className="flex flex-col items-center p-6 text-center">

                    <div className="rounded-[1.5rem] border border-[#e5eee5] bg-white p-5 shadow-sm">
                        <QRCode value={profileUrl} size={160} />
                    </div>

                    <p className="mt-5 max-w-sm text-sm leading-6 text-gray-500 dark:text-gray-400">
                        {t('profile.scanToShare')}
                    </p>

                    <div className="mt-5 w-full max-w-lg">
                        <label
                            htmlFor="profile-share-link"
                            className="mb-2 block text-left text-xs font-semibold text-gray-500"
                        >
                            PROFILE LINK
                        </label>

                        <Input
                            id="profile-share-link"
                            readOnly
                            value={profileUrl}
                            className="text-center text-xs"
                            onClick={e =>
                                (e.target as HTMLInputElement).select()
                            }
                        />
                    </div>

                    <p className="mt-4 text-xs text-gray-400">
                        ✦ Your NeoSkin profile
                    </p>
                </CardContent>
            </Card>

        </div>
    );
};

function CheckCircleIcon() {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
            <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
    );
}

export default ProfileSettingsPage;
