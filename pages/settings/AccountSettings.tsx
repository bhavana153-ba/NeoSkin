
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';

const AccountSettingsPage: React.FC = () => {
    const { t } = useTranslation();

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [showCurrent, setShowCurrent] = useState(false);
    const [showNew, setShowNew] = useState(false);
    const [showConfirm, setShowConfirm] = useState(false);

    const [isSaved, setIsSaved] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!isSaved) return;

        const timer = window.setTimeout(() => setIsSaved(false), 3000);
        return () => window.clearTimeout(timer);
    }, [isSaved]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        setError('');
        setIsSaved(false);

        if (!currentPassword || !newPassword || !confirmPassword) {
            setError('Please fill in all password fields.');
            return;
        }

        if (newPassword.length < 8) {
            setError('New password must contain at least 8 characters.');
            return;
        }

        if (newPassword !== confirmPassword) {
            setError('New password and confirmation do not match.');
            return;
        }

        if (currentPassword === newPassword) {
            setError('Your new password must be different from your current password.');
            return;
        }

        // Demo only: connect this to a secure authentication API
        // before presenting it as a real password change.
        console.log('Password change submitted');

        setIsSaved(true);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    const passwordFields = [
        {
            id: 'current-password',
            label: t('settings.accountPage.currentPassword'),
            value: currentPassword,
            setter: setCurrentPassword,
            visible: showCurrent,
            toggle: () => setShowCurrent(!showCurrent)
        },
        {
            id: 'new-password',
            label: t('settings.accountPage.newPassword'),
            value: newPassword,
            setter: setNewPassword,
            visible: showNew,
            toggle: () => setShowNew(!showNew)
        },
        {
            id: 'confirm-password',
            label: t('settings.accountPage.confirmPassword'),
            value: confirmPassword,
            setter: setConfirmPassword,
            visible: showConfirm,
            toggle: () => setShowConfirm(!showConfirm)
        }
    ];

    return (
        <div className="space-y-6">

            {/* Account Header */}
            <div className="rounded-[1.7rem] border border-[#e5eee5] bg-gradient-to-br from-[#edf4e9] via-[#f7f7f0] to-[#f8eaf0] p-5 sm:p-6">
                <div className="flex items-center gap-4">
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/80 text-2xl shadow-sm">
                        🔐
                    </div>

                    <div>
                        <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                            ACCOUNT SECURITY
                        </p>
                        <h2 className="mt-1 text-lg font-bold text-[#294b37]">
                            {t('settings.accountPage.changePasswordTitle')}
                        </h2>
                        <p className="mt-1 text-xs leading-5 text-[#617766]">
                            Manage your password and keep your account secure.
                        </p>
                    </div>
                </div>
            </div>

            {/* Password Form */}
            <Card className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                <CardHeader className="border-b border-[#edf0eb] px-5 py-5 dark:border-gray-700 sm:px-6">
                    <p className="text-[10px] font-bold tracking-[0.18em] text-[#78927d]">
                        PASSWORD MANAGEMENT
                    </p>
                    <CardTitle className="mt-1 text-lg">
                        {t('settings.accountPage.changePasswordTitle')}
                    </CardTitle>
                </CardHeader>

                <CardContent className="p-5 sm:p-6">
                    <form onSubmit={handleSubmit} className="space-y-5">

                        {passwordFields.map(field => (
                            <div key={field.id}>
                                <label
                                    htmlFor={field.id}
                                    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-300"
                                >
                                    {field.label}
                                </label>

                                <div className="relative">
                                    <Input
                                        id={field.id}
                                        type={field.visible ? 'text' : 'password'}
                                        value={field.value}
                                        onChange={e => {
                                            field.setter(e.target.value);
                                            setError('');
                                            setIsSaved(false);
                                        }}
                                        autoComplete="new-password"
                                        className="pr-16"
                                    />

                                    <button
                                        type="button"
                                        onClick={field.toggle}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg px-2 py-1 text-xs font-semibold text-[#66836b] hover:bg-[#edf4e9] dark:text-gray-300 dark:hover:bg-gray-700"
                                    >
                                        {field.visible ? 'Hide' : 'Show'}
                                    </button>
                                </div>
                            </div>
                        ))}

                        <div className="rounded-2xl bg-[#f7f9f5] p-4 dark:bg-gray-800">
                            <p className="text-xs font-bold text-[#557c62]">
                                PASSWORD TIPS
                            </p>
                            <ul className="mt-2 space-y-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                <li>✓ Use at least 8 characters.</li>
                                <li>✓ Combine letters, numbers and symbols.</li>
                                <li>✓ Avoid reusing an old password.</li>
                            </ul>
                        </div>

                        {error && (
                            <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-600 dark:border-red-900 dark:bg-red-900/20 dark:text-red-400">
                                {error}
                            </div>
                        )}

                        {isSaved && (
                            <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 p-3 text-sm text-green-700 dark:border-green-900 dark:bg-green-900/20 dark:text-green-400">
                                <CheckCircleIcon />
                                <span>
                                    {t('settings.accountPage.passwordUpdatedSuccess')}
                                </span>
                            </div>
                        )}

                        <div className="border-t border-[#edf0eb] pt-5 dark:border-gray-700">
                            <Button
                                type="submit"
                                className="w-full rounded-full sm:w-auto sm:px-8"
                            >
                                {t('settings.accountPage.updatePasswordButton')} →
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>

            {/* Security Information */}
            <div className="rounded-[1.5rem] border border-[#e5eee5] bg-white p-5 dark:border-gray-700 dark:bg-gray-900">
                <div className="flex gap-3">
                    <span className="text-2xl">🛡️</span>
                    <div>
                        <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                            Keep your account protected
                        </h3>
                        <p className="mt-1 text-xs leading-6 text-gray-500 dark:text-gray-400">
                            Never share your password with anyone. Use a unique password for your NeoSkin account.
                        </p>
                    </div>
                </div>
            </div>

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

export default AccountSettingsPage;
