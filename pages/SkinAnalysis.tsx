
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { CameraCapture } from '../components/CameraCapture';
import { AnalysisDisplay } from '../components/AnalysisDisplay';
import { Spinner } from '../components/ui/Spinner';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';

import {
    analyzeSkin,
    recommendSkinRemedies
} from '../services/geminiService';

import type {
    JournalEntry,
    SkinAnalysisResult,
    SkinRemedies
} from '../types';

import { useAuth } from '../hooks/useAuth';

const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onload = () => {
            if (typeof reader.result === 'string') {
                resolve(reader.result);
            } else {
                reject(new Error('Could not read the uploaded image.'));
            }
        };

        reader.onerror = () => reject(
            new Error('Failed to read the image.')
        );

        reader.readAsDataURL(file);
    });
};

const SkinAnalysisPage: React.FC = () => {
    const { t, i18n } = useTranslation();
    const { addJournalEntry } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const [analysisResult, setAnalysisResult] =
        useState<SkinAnalysisResult | null>(null);

    const [remedies, setRemedies] =
        useState<SkinRemedies | null>(null);

    const [capturedImage, setCapturedImage] =
        useState<string | null>(null);

    const [capturedFile, setCapturedFile] =
        useState<File | null>(null);

    const [journalNotes, setJournalNotes] = useState('');
    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);

    // Release temporary image URLs when the displayed image changes.
    useEffect(() => {
        return () => {
            if (capturedImage) {
                URL.revokeObjectURL(capturedImage);
            }
        };
    }, [capturedImage]);

    const resetAnalysis = () => {
        setAnalysisResult(null);
        setRemedies(null);
        setCapturedImage(null);
        setCapturedFile(null);
        setJournalNotes('');
        setError(null);
        setIsSaved(false);
    };

    // Each upload triggers a new Gemini image analysis.
    const handleCapture = async (file: File) => {
        if (loading) return;

        if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
            setError('Please upload a JPG, PNG or WEBP image.');
            return;
        }

        if (file.size > 3 * 1024 * 1024) {
            setError('Please upload an image smaller than 3 MB.');
            return;
        }

        setLoading(true);
        setError(null);

        // Clear any previous analysis before analysing the new image.
        setAnalysisResult(null);
        setRemedies(null);
        setJournalNotes('');
        setIsSaved(false);

        setCapturedImage(URL.createObjectURL(file));
        setCapturedFile(file);

        try {
            // Analyse this exact uploaded image using Gemini.
            const freshAnalysis = await analyzeSkin(
                file,
                i18n.language
            );

            // Generate recommendations from this same fresh result.
            const freshRemedies = await recommendSkinRemedies(
                freshAnalysis
            );

            setAnalysisResult(freshAnalysis);
            setRemedies(freshRemedies);

        } catch (err) {
            console.error('Skin analysis error:', err);

            setError(
                err instanceof Error
                    ? err.message
                    : 'Unable to analyse this photo. Please try again.'
            );

            setAnalysisResult(null);
            setRemedies(null);

        } finally {
            setLoading(false);
        }
    };

    // Journal saving is optional and only happens when the user clicks Save.
    const handleSaveToJournal = async () => {
        if (!capturedFile || !analysisResult || isSaving || isSaved) {
            return;
        }

        setIsSaving(true);
        setError(null);

        try {
            const image = await fileToDataUrl(capturedFile);

            const detectedConditions =
                analysisResult.conditions.length > 0
                    ? analysisResult.conditions
                        .map(item => item.condition)
                        .join(', ')
                    : 'No clear visible concerns identified';

            const deepDive = analysisResult.primaryConcernDeepDive;

            const aiAnalysis =
                `NeoSkin AI Skin Assessment\n\n` +
                `Skin Type: ${analysisResult.skinType}\n\n` +
                `Skin Tone: ${analysisResult.skinTone}\n\n` +
                `Visible Observations: ${detectedConditions}\n\n` +
                `Overall Assessment: ${analysisResult.overallAssessment}\n\n` +
                (
                    deepDive
                        ? `Main Concern: ${deepDive.concern}\n\n` +
                          `${deepDive.description}\n\n`
                        : ''
                ) +
                `Note: This is an AI-generated cosmetic assessment based on a photograph. It is not a medical diagnosis.`;

            const newEntry: JournalEntry = {
                date: new Date().toISOString(),
                image,
                notes: journalNotes,
                aiAnalysis
            };

            addJournalEntry(newEntry);
            setIsSaved(true);

        } catch (err) {
            console.error('Journal save error:', err);
            setError('Unable to save your journal entry. Please try again.');

        } finally {
            setIsSaving(false);
        }
    };

    const renderLoading = () => (
        <div className="rounded-[2rem] border border-[#e5eee5] bg-white px-6 py-16 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#edf4e9]">
                <Spinner size="lg" />
            </div>

            <h2 className="mt-6 text-xl font-bold text-[#365b40] dark:text-gray-100">
                Analysing Your Skin with AI
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
                Gemini is analysing your uploaded photograph and preparing
                your skin assessment and recommendations.
            </p>

            <div className="mx-auto mt-7 h-1.5 max-w-xs overflow-hidden rounded-full bg-[#e8eee7]">
                <div className="h-full w-2/3 animate-pulse rounded-full bg-[#78977c]" />
            </div>

            <p className="mt-4 text-xs text-gray-400">
                Please keep this page open while analysis is in progress.
            </p>
        </div>
    );

    const renderResults = () => {
        if (!analysisResult || !capturedImage) return null;

        const deepDive = analysisResult.primaryConcernDeepDive;

        return (
            <div className="space-y-8">

                <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#78927d]">
                            YOUR PERSONAL AI RESULTS
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-gray-800 dark:text-gray-100">
                            Your Skin Assessment
                        </h2>

                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                            Your uploaded photograph has been analysed by Gemini AI.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={resetAnalysis}
                        className="rounded-full border border-[#cbdccc] bg-white px-5 py-2.5 text-sm font-semibold text-[#557c62] transition hover:bg-[#edf4e9] dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
                    >
                        New Analysis +
                    </button>
                </div>

                {/* Skin overview */}
                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

                    <div className="rounded-2xl border border-[#e5eee5] bg-[#f4f8f2] p-5 dark:border-gray-700 dark:bg-gray-800">
                        <span className="text-2xl">🌿</span>

                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Estimated Skin Type
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-[#365b40] dark:text-gray-100">
                            {analysisResult.skinType}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-[#eee5f3] bg-[#f8f3fa] p-5 dark:border-gray-700 dark:bg-gray-800">
                        <span className="text-2xl">✨</span>

                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Skin Tone
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-violet-800 dark:text-gray-100">
                            {analysisResult.skinTone || 'Not assessed'}
                        </h3>
                    </div>

                    <div className="rounded-2xl border border-[#f1e8e5] bg-[#fcf4f0] p-5 dark:border-gray-700 dark:bg-gray-800">
                        <span className="text-2xl">🔎</span>

                        <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Visible Observations
                        </p>

                        <h3 className="mt-2 text-xl font-bold text-rose-800 dark:text-gray-100">
                            {analysisResult.conditions.length}
                        </h3>

                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                            Observations identified in the photograph
                        </p>
                    </div>
                </section>

                {/* Overall assessment */}
                <Card>
                    <CardHeader>
                        <CardTitle>Overall Skin Assessment</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <p className="text-sm leading-7 text-gray-600 dark:text-gray-300">
                            {analysisResult.overallAssessment}
                        </p>
                    </CardContent>
                </Card>

                {/* Main concern */}
                {deepDive?.concern && (
                    <Card>
                        <CardHeader>
                            <CardTitle>Main Skin Observation</CardTitle>
                        </CardHeader>

                        <CardContent>
                            <h3 className="text-lg font-bold text-[#365b40] dark:text-gray-100">
                                {deepDive.concern}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
                                {deepDive.description}
                            </p>

                            {deepDive.potentialCauses?.length > 0 && (
                                <div className="mt-5">
                                    <h4 className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                                        Possible contributing factors
                                    </h4>

                                    <ul className="mt-3 space-y-2">
                                        {deepDive.potentialCauses.map((cause, index) => (
                                            <li
                                                key={index}
                                                className="flex gap-2 text-sm leading-6 text-gray-600 dark:text-gray-300"
                                            >
                                                <span className="text-[#78977c]">•</span>
                                                {cause}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {deepDive.lifestyleTips?.length > 0 && (
                                <div className="mt-5 rounded-2xl bg-[#f4f8f2] p-4 dark:bg-gray-700/50">
                                    <h4 className="text-sm font-semibold text-[#365b40] dark:text-gray-100">
                                        Helpful lifestyle tips
                                    </h4>

                                    <ul className="mt-3 space-y-2">
                                        {deepDive.lifestyleTips.map((tip, index) => (
                                            <li
                                                key={index}
                                                className="text-sm leading-6 text-gray-600 dark:text-gray-300"
                                            >
                                                • {tip}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                )}

                {/* Detailed analysis and recommendations */}
                {remedies && (
                    <AnalysisDisplay
                        image={capturedImage}
                        analysis={analysisResult}
                        remedies={remedies}
                    />
                )}

                {/* Optional journal saving */}
                <Card>
                    <CardHeader>
                        <CardTitle>{t('skinJournal.title')}</CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="mb-5 rounded-2xl bg-[#f0f6ef] p-4 dark:bg-gray-700/50">
                            <p className="text-sm leading-6 text-gray-600 dark:text-gray-300">
                                {t('skinJournal.description')}
                            </p>
                        </div>

                        <label
                            htmlFor="journal-notes"
                            className="block text-sm font-semibold text-gray-700 dark:text-gray-300"
                        >
                            {t('skinJournal.myNotes')}
                        </label>

                        <textarea
                            id="journal-notes"
                            value={journalNotes}
                            onChange={event => setJournalNotes(event.target.value)}
                            placeholder={t('skinJournal.notesPlaceholder')}
                            rows={4}
                            className="mt-2 block w-full rounded-2xl border border-gray-200 bg-gray-50 p-4 text-sm shadow-sm outline-none transition focus:border-[#78977c] focus:ring-2 focus:ring-[#78977c]/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                        />

                        <div className="mt-5 flex flex-wrap items-center gap-4">
                            <Button
                                onClick={handleSaveToJournal}
                                disabled={isSaving || isSaved}
                            >
                                {isSaving
                                    ? 'Saving...'
                                    : isSaved
                                        ? 'Saved to Journal'
                                        : t('skinJournal.saveEntry')}
                            </Button>

                            {isSaved && (
                                <span className="text-sm font-medium text-green-600">
                                    ✓ {t('profile.savedSuccess')}
                                </span>
                            )}
                        </div>
                    </CardContent>
                </Card>

                {/* Disclaimer */}
                <div className="rounded-2xl border border-[#e5eee5] bg-[#f4f8f2] p-4 dark:border-gray-700 dark:bg-gray-800">
                    <p className="text-sm font-semibold text-[#365b40] dark:text-gray-100">
                        Important information
                    </p>

                    <p className="mt-2 text-xs leading-6 text-gray-600 dark:text-gray-300">
                        This AI assessment describes visible cosmetic features
                        in your photograph. Skin type is an estimate and cannot
                        be confirmed from one photograph. It does not diagnose
                        medical conditions or replace advice from a dermatologist.
                    </p>
                </div>
            </div>
        );
    };

    const renderUpload = () => (
        <div className="space-y-6">

            <section className="relative overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e3efe4] via-[#f2f5ed] to-[#faece9] px-6 py-9 sm:px-10 sm:py-12">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-1/3 h-48 w-48 rounded-full bg-rose-200/30 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <p className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62]">
                        ✨ NEOSKIN AI
                    </p>

                    <h1 className="mt-5 text-3xl font-bold leading-tight text-[#365b40] sm:text-4xl">
                        Discover Your Skin
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
                        Upload a clear facial photograph to receive an AI-based
                        skin assessment, visible skin observations and
                        personalized skincare recommendations.
                    </p>
                </div>
            </section>

            <Card>
                <CardHeader>
                    <CardTitle>Upload Your Skin Photo</CardTitle>
                </CardHeader>

                <CardContent>
                    <CameraCapture
                        onCapture={handleCapture}
                        loading={loading}
                    />

                    <p className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                        Use a clear, front-facing photo in natural lighting.
                        JPG, PNG or WEBP · Maximum 3 MB.
                    </p>
                </CardContent>
            </Card>

            {error && (
                <div
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                >
                    {error}
                </div>
            )}
        </div>
    );

    return (
        <main className="w-full min-w-0 space-y-6 pb-10">
            {loading
                ? renderLoading()
                : analysisResult
                    ? renderResults()
                    : renderUpload()}
        </main>
    );
};

export default SkinAnalysisPage;
