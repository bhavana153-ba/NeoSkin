
import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

const LoginPage: React.FC = () => {
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [error, setError] = useState<string | null>(null);

    const { login, isAuthenticated } = useAuth();
    const { t } = useTranslation();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            if (isLoginView) {
                if (!email) return;
                login(email.split('@')[0], email);
            } else {
                if (!name || !email) return;
                login(name, email);
            }
        } catch (err) {
            if (err instanceof Error) {
                setError(err.message);
            } else {
                setError('An unexpected error occurred.');
            }
        }
    };

    if (isAuthenticated) {
        return <Navigate to="/app" replace />;
    }

    return (
        <main className="min-h-[calc(100vh-70px)] bg-[#faf9f6] px-4 py-10 dark:bg-gray-950 sm:px-8 sm:py-16">
            <div className="mx-auto grid max-w-5xl overflow-hidden rounded-[32px] bg-white shadow-xl dark:bg-gray-900 lg:grid-cols-2">

                {/* Decorative left panel */}
                <section className="relative hidden min-h-[620px] overflow-hidden bg-[#e7eee3] p-10 dark:bg-[#25352a] lg:flex lg:flex-col lg:justify-between">
                    <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/50" />
                    <div className="absolute -bottom-24 -left-20 h-80 w-80 rounded-full border border-white/50" />

                    <div className="relative z-10">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white/70 text-[#718b70]">
                                <LeafIcon className="h-7 w-7" />
                            </div>
                            <span className="text-xl font-bold tracking-tight text-[#405641] dark:text-white">
                                NeoSkin
                            </span>
                        </div>

                        <div className="mt-24">
                            <span className="text-xs font-bold tracking-[0.2em] text-[#718b70] dark:text-[#c2d5bd]">
                                YOUR BEAUTY JOURNEY
                            </span>

                            <h1 className="mt-5 text-4xl font-bold leading-tight text-[#3c513e] dark:text-white xl:text-5xl">
                                Beauty begins with understanding yourself.
                            </h1>

                            <p className="mt-6 max-w-sm text-sm leading-7 text-[#6b7b6b] dark:text-gray-300">
                                Discover your skin, understand your hair and build a routine that celebrates you.
                            </p>
                        </div>
                    </div>

                    <div className="relative z-10 rounded-3xl border border-white/60 bg-white/40 p-5 backdrop-blur-sm dark:border-white/10 dark:bg-black/10">
                        <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#f5e8e4] text-xl">
                                ✨
                            </div>
                            <div>
                                <p className="font-semibold text-[#405641] dark:text-white">
                                    Your personal beauty space
                                </p>
                                <p className="mt-1 text-xs text-[#718071] dark:text-gray-300">
                                    Explore. Understand. Glow.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Login form */}
                <section className="flex items-center justify-center px-6 py-12 sm:px-12 lg:px-14">
                    <div className="w-full max-w-md">

                        <div className="mb-9 text-center lg:text-left">
                            <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9f0e5] text-[#718b70] lg:mx-0">
                                <LeafIcon className="h-8 w-8" />
                            </div>

                            <p className="text-xs font-bold tracking-[0.2em] text-[#82977e]">
                                WELCOME TO NEOSKIN
                            </p>

                            <h2 className="mt-3 text-3xl font-bold text-[#354638] dark:text-white">
                                {isLoginView
                                    ? t('login.title')
                                    : t('login.registerTitle')}
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-[#858d84] dark:text-gray-400">
                                {isLoginView
                                    ? t('login.subtitle')
                                    : 'Create your account and begin your beauty journey.'}
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-5">

                            {!isLoginView && (
                                <div>
                                    <label
                                        htmlFor="name"
                                        className="mb-2 block text-sm font-semibold text-[#526052] dark:text-gray-300"
                                    >
                                        {t('login.nameLabel')}
                                    </label>

                                    <Input
                                        id="name"
                                        type="text"
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        required
                                        placeholder={t('login.namePlaceholder')}
                                        className="h-12 rounded-xl border-[#e5e9e1] bg-[#fafbf9] dark:border-gray-700 dark:bg-gray-800"
                                    />
                                </div>
                            )}

                            <div>
                                <label
                                    htmlFor="email"
                                    className="mb-2 block text-sm font-semibold text-[#526052] dark:text-gray-300"
                                >
                                    {t('login.emailLabel')}
                                </label>

                                <Input
                                    id="email"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    placeholder={t('login.emailPlaceholder')}
                                    className="h-12 rounded-xl border-[#e5e9e1] bg-[#fafbf9] dark:border-gray-700 dark:bg-gray-800"
                                />
                            </div>

                            {error && (
                                <div className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400">
                                    {error}
                                </div>
                            )}

                            <Button
                                type="submit"
                                className="h-12 w-full rounded-xl bg-[#718b70] font-semibold text-white shadow-md transition hover:bg-[#5d765c]"
                            >
                                {isLoginView
                                    ? t('login.button')
                                    : t('login.registerButton')}
                                <span className="ml-2">→</span>
                            </Button>
                        </form>

                        <div className="my-7 flex items-center gap-3">
                            <div className="h-px flex-1 bg-[#e9ece6] dark:bg-gray-700" />
                            <span className="text-xs text-[#a0a79f]">OR</span>
                            <div className="h-px flex-1 bg-[#e9ece6] dark:bg-gray-700" />
                        </div>

                        <p className="text-center text-sm text-[#858d84] dark:text-gray-400">
                            {isLoginView
                                ? "Don't have an account?"
                                : 'Already have an account?'}
                        </p>

                        <button
                            type="button"
                            onClick={() => {
                                setIsLoginView(!isLoginView);
                                setError(null);
                            }}
                            className="mt-3 w-full rounded-xl border border-[#dce6d8] bg-[#f5f8f3] py-3 text-sm font-semibold text-[#647e63] transition hover:bg-[#eaf0e6] dark:border-gray-700 dark:bg-gray-800 dark:text-[#c2d5bd] dark:hover:bg-gray-700"
                        >
                            {isLoginView
                                ? t('login.createAccountPrompt')
                                : t('login.alreadyHaveAccount')}
                        </button>

                        <p className="mt-9 text-center text-xs text-[#a0a79f]">
                            Made with care for your beauty journey 🌿
                        </p>
                    </div>
                </section>
            </div>
        </main>
    );
};

function LeafIcon({ className = "h-6 w-6" }: { className?: string }) {
    return (
        <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={className}
        >
            <path d="M11 20A7 7 0 0 1 4 13q0-3.5 2.5-6.5A10 10 0 0 1 20 4a7 7 0 0 1-7 7q-3.5 0-6.5 2.5Z" />
            <path d="M12 21a7 7 0 0 0 7-7q0-3.5-2.5-6.5A10 10 0 0 0 4 4a7 7 0 0 0 7 7q3.5 0 6.5 2.5Z" />
        </svg>
    );
}

export default LoginPage;
