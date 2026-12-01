
import React from 'react';
import { useTranslation } from 'react-i18next';
import { ChatInterface } from '../components/ChatInterface';

const AIAssistantPage: React.FC = () => {
    const { t } = useTranslation();

    return (
        <main className="w-full min-w-0 space-y-7 pb-8">

            {/* Hero */}
            <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e4efe3] via-[#f5f4ed] to-[#f8e9ec] px-6 py-9 shadow-sm sm:px-10 sm:py-11">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62]">
                        ✨ YOUR BEAUTY COMPANION
                    </span>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#294b37] sm:text-4xl">
                        {t('aiAssistant.title')}
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#617766] sm:text-base">
                        {t('aiAssistant.description')}
                    </p>
                </div>

                <div className="pointer-events-none absolute bottom-3 right-8 hidden text-8xl text-[#73977c]/30 sm:block">
                    ♡
                </div>
            </section>

            {/* Chat */}
            <section className="overflow-hidden rounded-[1.7rem] border border-[#e5eee5] bg-white p-3 shadow-sm dark:border-gray-700 dark:bg-gray-900 sm:p-5">
                <ChatInterface />
            </section>

            <p className="text-center text-xs text-gray-400">
                🌿 Your personal space for skincare questions.
            </p>
        </main>
    );
};

export default AIAssistantPage;
