
import React, { useState, useEffect, useRef } from 'react';
import { useTranslation } from 'react-i18next';
import { CameraCapture } from '../components/CameraCapture';
import { Spinner } from '../components/ui/Spinner';
import { createFacialTimeLapse } from '../services/geminiService';
import { Button } from '../components/ui/Button';

const AgeProgressionPage: React.FC = () => {
    const { t, i18n } = useTranslation();

    const loadingMessages = [
        t('ageProgression.loading1'),
        t('ageProgression.loading2'),
        t('ageProgression.loading3'),
        t('ageProgression.loading4'),
        t('ageProgression.loading5'),
    ];

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [videoUrl, setVideoUrl] = useState<string | null>(null);
    const [capturedFile, setCapturedFile] = useState<File | null>(null);
    const [transformation, setTransformation] = useState<'childhood' | 'old age' | null>(null);
    const [loadingMessage, setLoadingMessage] = useState(loadingMessages[0]);
    const [apiKeySelected, setApiKeySelected] = useState(false);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const isInitialMount = useRef(true);

    useEffect(() => {
        if (capturedFile) {
            const url = URL.createObjectURL(capturedFile);
            setPreviewUrl(url);

            return () => URL.revokeObjectURL(url);
        }

        setPreviewUrl(null);
    }, [capturedFile]);

    useEffect(() => {
        if (isInitialMount.current) {
            isInitialMount.current = false;
            return;
        }

        setVideoUrl(null);
        setCapturedFile(null);
        setError(null);
        setTransformation(null);
    }, [i18n.language]);

    useEffect(() => {
        const checkApiKey = async () => {
            try {
                if (window.aistudio) {
                    const hasKey = await window.aistudio.hasSelectedApiKey();
                    setApiKeySelected(hasKey);
                } else {
                    console.warn('aistudio not found. Assuming API key is set via environment.');
                    setApiKeySelected(true);
                }
            } catch (err) {
                console.error('API key check failed:', err);
                setApiKeySelected(true);
            }
        };

        checkApiKey();
    }, []);

    useEffect(() => {
        let interval: number | undefined;

        if (loading) {
            interval = window.setInterval(() => {
                setLoadingMessage(prev => {
                    const currentIndex = loadingMessages.indexOf(prev);
                    return loadingMessages[
                        (currentIndex + 1) % loadingMessages.length
                    ];
                });
            }, 5000);
        }

        return () => {
            if (interval) window.clearInterval(interval);
        };
    }, [loading, i18n.language]);

    const handleSelectApiKey = async () => {
        try {
            if (window.aistudio) {
                await window.aistudio.openSelectKey();
                setApiKeySelected(true);
            }
        } catch (err) {
            console.error('API key selection failed:', err);
            setError(t('ageProgression.invalidKey'));
        }
    };

    const handleCapture = (file: File) => {
        setCapturedFile(file);
        setError(null);
        setVideoUrl(null);
    };

    const handleGenerateVideo = async (transform: 'childhood' | 'old age') => {
        if (!capturedFile) return;

        setTransformation(transform);
        setLoading(true);
        setError(null);
        setVideoUrl(null);
        setLoadingMessage(loadingMessages[0]);

        try {
            const url = await createFacialTimeLapse(
                capturedFile,
                transform,
                i18n.language
            );

            setVideoUrl(url);
        } catch (err: any) {
            console.error(err);

            if (err.message?.includes('Requested entity was not found')) {
                setError(t('ageProgression.invalidKey'));
                setApiKeySelected(false);
            } else {
                setError(t('ageProgression.videoError'));
            }
        } finally {
            setLoading(false);
        }
    };

    const resetAnalysis = () => {
        setCapturedFile(null);
        setVideoUrl(null);
        setError(null);
        setTransformation(null);
    };

    const renderContent = () => {
        if (loading) {
            return (
                <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#e7eee5] dark:bg-[#26372d]">
                        <Spinner size="lg" />
                    </div>

                    <h2 className="text-xl font-semibold text-text-primary">
                        Creating your transformation
                    </h2>

                    <p className="mt-3 max-w-sm text-sm text-text-secondary">
                        {loadingMessage}
                    </p>

                    <div className="mt-8 h-1.5 w-48 overflow-hidden rounded-full bg-gray-200 dark:bg-gray-700">
                        <div className="h-full w-2/3 animate-pulse rounded-full bg-[#829b83]" />
                    </div>

                    <p className="mt-3 text-xs text-text-secondary">
                        Please keep this page open.
                    </p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="mx-auto max-w-md py-12 text-center">
                    <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-2xl dark:bg-red-950/30">
                        ⚠️
                    </div>

                    <h2 className="text-xl font-semibold text-text-primary">
                        Something went wrong
                    </h2>

                    <p className="mt-3 text-sm text-red-500">{error}</p>

                    <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Button onClick={() => setError(null)}>
                            Try Again
                        </Button>
                        <Button variant="secondary" onClick={resetAnalysis}>
                            Start Over
                        </Button>
                    </div>
                </div>
            );
        }

        if (videoUrl) {
            return (
                <div className="mx-auto max-w-xl py-8 text-center">
                    <div className="mb-6">
                        <span className="rounded-full bg-[#e7eee5] px-4 py-2 text-xs font-semibold text-[#526d55] dark:bg-[#26372d] dark:text-[#b8d2ba]">
                            Transformation complete
                        </span>

                        <h2 className="mt-5 text-2xl font-bold text-text-primary">
                            Your transformation is ready!
                        </h2>

                        <p className="mt-2 text-sm text-text-secondary">
                            Here's your AI-generated age progression video.
                        </p>
                    </div>

                    <video
                        src={videoUrl}
                        controls
                        autoPlay
                        loop
                        className="mx-auto max-h-[480px] w-full rounded-3xl bg-black shadow-xl"
                    />

                    <div className="mt-7 flex flex-wrap justify-center gap-3">
                        <Button
                            variant="secondary"
                            onClick={() => setVideoUrl(null)}
                        >
                            Try Another Transformation
                        </Button>

                        <Button onClick={resetAnalysis}>
                            Start Over
                        </Button>
                    </div>
                </div>
            );
        }

        if (capturedFile && previewUrl) {
            return (
                <div className="mx-auto max-w-xl py-6 text-center">
                    <h2 className="text-xl font-bold text-text-primary">
                        Your photo is ready
                    </h2>

                    <p className="mt-2 text-sm text-text-secondary">
                        Choose how you would like to transform your appearance.
                    </p>

                    <div className="mx-auto my-7 max-w-xs overflow-hidden rounded-3xl border border-gray-200 bg-white p-2 shadow-md dark:border-gray-700 dark:bg-gray-800">
                        <img
                            src={previewUrl}
                            alt="Your captured photo"
                            className="max-h-80 w-full rounded-2xl object-cover"
                        />
                    </div>

                    <h3 className="mb-4 text-sm font-semibold text-text-primary">
                        Choose your transformation
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <button
                            onClick={() => handleGenerateVideo('childhood')}
                            className="group rounded-2xl border border-[#ead9d5] bg-[#fff5f2] p-5 text-left transition hover:-translate-y-1 hover:shadow-lg dark:border-[#61443f] dark:bg-[#392b2a]"
                        >
                            <span className="text-3xl">🧸</span>
                            <h4 className="mt-3 font-semibold text-text-primary">
                                Childhood
                            </h4>
                            <p className="mt-1 text-xs text-text-secondary">
                                See a younger version of yourself.
                            </p>
                            <span className="mt-4 inline-block text-sm font-semibold text-[#b77e78]">
                                Generate video →
                            </span>
                        </button>

                        <button
                            onClick={() => handleGenerateVideo('old age')}
                            className="group rounded-2xl border border-[#dce5d8] bg-[#f2f7ef] p-5 text-left transition hover:-translate-y-1 hover:shadow-lg dark:border-[#425542] dark:bg-[#26372d]"
                        >
                            <span className="text-3xl">🌷</span>
                            <h4 className="mt-3 font-semibold text-text-primary">
                                Older Age
                            </h4>
                            <p className="mt-1 text-xs text-text-secondary">
                                Imagine your appearance in later years.
                            </p>
                            <span className="mt-4 inline-block text-sm font-semibold text-[#718d73]">
                                Generate video →
                            </span>
                        </button>
                    </div>

                    <button
                        onClick={resetAnalysis}
                        className="mt-7 text-sm font-medium text-text-secondary underline underline-offset-4 hover:text-text-primary"
                    >
                        Choose a different photo
                    </button>
                </div>
            );
        }

        return (
            <div className="py-6">
                <div className="mb-7 text-center">
                    <span className="rounded-full bg-[#e7eee5] px-4 py-2 text-xs font-semibold text-[#526d55] dark:bg-[#26372d] dark:text-[#b8d2ba]">
                        AI AGE TRANSFORMATION
                    </span>

                    <h2 className="mt-5 text-xl font-bold text-text-primary">
                        Upload your photo
                    </h2>

                    <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
                        Capture a clear photo of yourself to explore an AI-generated age transformation.
                    </p>
                </div>

                <CameraCapture
                    onCapture={handleCapture}
                    loading={loading}
                />
            </div>
        );
    };

    if (!apiKeySelected) {
        return (
            <div className="mx-auto max-w-2xl rounded-3xl border border-gray-200 bg-white p-8 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
                <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#e7eee5] text-3xl dark:bg-[#26372d]">
                    🔑
                </div>

                <h1 className="text-2xl font-bold text-text-primary">
                    {t('ageProgression.apiKeyRequired')}
                </h1>

                <p className="mx-auto my-5 max-w-lg text-sm leading-6 text-text-secondary">
                    {t('ageProgression.apiKeyInfo')}{' '}
                    <a
                        href="https://ai.google.dev/gemini-api/docs/billing"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-medium text-[#718d73] underline"
                    >
                        the billing documentation
                    </a>{' '}
                    for more information.
                </p>

                <Button onClick={handleSelectApiKey}>
                    {t('ageProgression.selectKey')}
                </Button>
            </div>
        );
    }

    return (
        <div className="mx-auto w-full max-w-6xl space-y-7 pb-10">
            <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#e8eee3] via-[#f5eee9] to-[#f6e6e4] p-7 dark:from-[#28382d] dark:via-[#382f30] dark:to-[#3a292d] sm:p-10">
                <div className="relative z-10 max-w-2xl">
                    <span className="inline-flex rounded-full border border-white/60 bg-white/50 px-4 py-2 text-xs font-semibold tracking-wider text-[#617861] dark:border-white/10 dark:bg-black/10 dark:text-[#c6d8c5]">
                        NEOSKIN · AI EXPERIENCE
                    </span>

                    <h1 className="mt-5 text-3xl font-bold leading-tight text-[#354b39] dark:text-[#e5eee3] sm:text-4xl">
                        {t('ageProgression.title')}
                    </h1>

                    <p className="mt-3 max-w-xl text-sm leading-7 text-[#68786a] dark:text-gray-300 sm:text-base">
                        {t('ageProgression.description')}
                    </p>

                    <div className="mt-6 flex flex-wrap gap-2">
                        <span className="rounded-full bg-white/60 px-4 py-2 text-xs font-medium text-[#526d55] dark:bg-white/10 dark:text-gray-200">
                            🧸 Childhood look
                        </span>
                        <span className="rounded-full bg-white/60 px-4 py-2 text-xs font-medium text-[#526d55] dark:bg-white/10 dark:text-gray-200">
                            🌷 Older-age look
                        </span>
                    </div>
                </div>

                <div className="pointer-events-none absolute -right-8 -top-10 text-[180px] opacity-10">
                    ✨
                </div>
                <div className="pointer-events-none absolute -bottom-16 right-24 text-8xl opacity-10">
                    🌸
                </div>
            </section>

            <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-700 dark:bg-gray-800 sm:p-8">
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-lg font-bold text-text-primary">
                            Age Transformation Studio
                        </h2>
                        <p className="mt-1 text-xs text-text-secondary">
                            Your photo transformation journey
                        </p>
                    </div>

                    <span className="rounded-full bg-[#eef3eb] px-3 py-1.5 text-xs font-semibold text-[#617861] dark:bg-[#26372d] dark:text-[#c6d8c5]">
                        AI Studio
                    </span>
                </div>

                <div className="mb-6 grid grid-cols-3 gap-2">
                    {['Upload', 'Choose', 'Transform'].map((step, index) => {
                        const activeStep = videoUrl ? 3 : capturedFile ? 2 : 1;
                        const completed = index + 1 <= activeStep;

                        return (
                            <div key={step} className="text-center">
                                <div
                                    className={`mx-auto flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold ${
                                        completed
                                            ? 'bg-[#829b83] text-white'
                                            : 'bg-gray-100 text-gray-400 dark:bg-gray-700'
                                    }`}
                                >
                                    {index + 1}
                                </div>
                                <p className="mt-2 text-xs text-text-secondary">
                                    {step}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {renderContent()}
            </section>

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#f2f6ef] p-5 dark:bg-[#26372d]">
                    <span className="text-2xl">📸</span>
                    <h3 className="mt-3 font-semibold text-text-primary">
                        1. Capture
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-text-secondary">
                        Take a clear photo or upload an existing image.
                    </p>
                </div>

                <div className="rounded-2xl bg-[#fbf1ef] p-5 dark:bg-[#392b2a]">
                    <span className="text-2xl">✨</span>
                    <h3 className="mt-3 font-semibold text-text-primary">
                        2. Transform
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-text-secondary">
                        Select childhood or older-age transformation.
                    </p>
                </div>

                <div className="rounded-2xl bg-[#f2eff8] p-5 dark:bg-[#302b3b]">
                    <span className="text-2xl">🎬</span>
                    <h3 className="mt-3 font-semibold text-text-primary">
                        3. Explore
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-text-secondary">
                        Watch your generated transformation video.
                    </p>
                </div>
            </section>

            <p className="px-3 text-center text-xs leading-5 text-text-secondary">
                AI-generated transformations are for entertainment and visualization only. They do not predict your actual future appearance.
            </p>
        </div>
    );
};

export default AgeProgressionPage;
