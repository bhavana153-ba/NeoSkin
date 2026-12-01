
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../hooks/useAuth';
import { JournalEntry } from '../types';
import { CameraCapture } from '../components/CameraCapture';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { Card, CardContent } from '../components/ui/Card';

const fileToDataUrl = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result as string);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
};

const AddEntryModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
    const { t } = useTranslation();
    const { addJournalEntry } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [notes, setNotes] = useState('');
    const [capturedFile, setCapturedFile] = useState<File | null>(null);
    const [preview, setPreview] = useState<string | null>(null);

    const handleCapture = async (file: File) => {
        setCapturedFile(file);
        setPreview(await fileToDataUrl(file));
        setError(null);
    };

    const handleSubmit = async () => {
        if (!capturedFile || !preview) return;

        setLoading(true);
        setError(null);

        try {
            const newEntry: JournalEntry = {
                date: new Date().toISOString(),
                image: preview,
                notes: notes.trim(),
                aiAnalysis: 'AI skin progress comparison will be available in a future update.'
            };

            addJournalEntry(newEntry);
            onClose();
        } catch (err) {
            console.error(err);
            setError('Unable to save your journal entry. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
            <Card className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[2rem]">
                <div className="flex items-center justify-between border-b border-[#e8eee6] p-5 dark:border-gray-700">
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#78927d]">
                            YOUR SKINCARE DIARY
                        </p>
                        <h2 className="mt-1 text-xl font-bold text-gray-800 dark:text-gray-100">
                            {t('skinJournal.newEntryTitle')}
                        </h2>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        disabled={loading}
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-100 text-gray-500 hover:bg-gray-200 dark:bg-gray-700"
                        aria-label="Close"
                    >
                        ✕
                    </button>
                </div>

                <div className="overflow-y-auto p-5 sm:p-7">
                    {!capturedFile ? (
                        <div className="space-y-4">
                            <div className="text-center">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#edf4e9] text-3xl">
                                    📸
                                </div>
                                <h3 className="mt-4 font-bold text-gray-800 dark:text-gray-100">
                                    Capture your skin today
                                </h3>
                                <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                                    Add a photo to track your skincare journey.
                                </p>
                            </div>

                            <CameraCapture
                                onCapture={handleCapture}
                                loading={loading}
                            />
                        </div>
                    ) : (
                        <div className="space-y-5">
                            {preview && (
                                <div className="overflow-hidden rounded-2xl bg-[#f4f6f1] dark:bg-gray-700">
                                    <img
                                        src={preview}
                                        alt="Skin journal entry"
                                        className="mx-auto max-h-80 w-full object-contain"
                                    />
                                </div>
                            )}

                            <div>
                                <label
                                    htmlFor="journal-notes"
                                    className="mb-2 block text-sm font-bold text-gray-700 dark:text-gray-200"
                                >
                                    {t('skinJournal.myNotes')}
                                </label>

                                <textarea
                                    id="journal-notes"
                                    value={notes}
                                    onChange={e => setNotes(e.target.value)}
                                    placeholder={t('skinJournal.notesPlaceholder')}
                                    rows={4}
                                    className="w-full resize-none rounded-2xl border border-[#dce6da] bg-[#fbfcfa] p-4 text-sm text-gray-800 outline-none transition focus:border-[#789b7d] focus:ring-2 focus:ring-[#789b7d]/20 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                                />
                                <p className="mt-2 text-xs text-gray-400">
                                    You can note changes, products used, skin concerns or progress.
                                </p>
                            </div>

                            {error && (
                                <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20">
                                    {error}
                                </p>
                            )}

                            <div className="flex flex-wrap justify-end gap-3">
                                <Button
                                    variant="ghost"
                                    onClick={() => {
                                        setCapturedFile(null);
                                        setPreview(null);
                                        setNotes('');
                                    }}
                                    disabled={loading}
                                >
                                    {t('cameraCapture.retake')}
                                </Button>

                                <Button onClick={handleSubmit} disabled={loading}>
                                    {loading ? (
                                        <>
                                            <Spinner size="sm" className="mr-2" />
                                            {t('skinJournal.saving')}
                                        </>
                                    ) : (
                                        t('skinJournal.saveEntry')
                                    )}
                                </Button>
                            </div>
                        </div>
                    )}
                </div>
            </Card>
        </div>
    );
};

const TimelineItem: React.FC<{ entry: JournalEntry; isLast: boolean }> = ({
    entry,
    isLast
}) => {
    const { t } = useTranslation();

    return (
        <div className="relative flex gap-4">
            <div className="relative flex w-8 shrink-0 justify-center">
                {!isLast && (
                    <div className="absolute bottom-0 top-8 w-px bg-[#dce8da] dark:bg-gray-700" />
                )}
                <div className="relative z-10 mt-2 h-3 w-3 rounded-full border-[3px] border-[#789b7d] bg-white dark:bg-gray-800" />
            </div>

            <div className="min-w-0 flex-1 pb-8">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-bold text-gray-800 dark:text-gray-100">
                        {new Date(entry.date).toLocaleDateString(undefined, {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                        })}
                    </h3>

                    <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-[10px] font-semibold text-[#557c62]">
                        SKIN JOURNAL
                    </span>
                </div>

                <Card className="overflow-hidden rounded-[1.5rem] border border-[#e5eee5] shadow-sm dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-5">
                        <div className="bg-[#f5f7f2] md:col-span-2 dark:bg-gray-700">
                            <img
                                src={entry.image}
                                alt={`Journal entry for ${entry.date}`}
                                className="h-64 w-full object-cover md:h-full"
                            />
                        </div>

                        <div className="space-y-5 p-5 md:col-span-3">
                            {entry.notes ? (
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="text-lg">📝</span>
                                        <h4 className="text-xs font-bold tracking-wider text-[#557c62]">
                                            {t('skinJournal.myNotes')}
                                        </h4>
                                    </div>
                                    <p className="mt-3 text-sm leading-7 text-gray-600 dark:text-gray-300">
                                        {entry.notes}
                                    </p>
                                </div>
                            ) : (
                                <p className="text-sm italic text-gray-400">
                                    No personal notes added.
                                </p>
                            )}

                            <div className="border-t border-[#edf0eb] pt-4 dark:border-gray-700">
                                <div className="flex items-center gap-2">
                                    <span className="text-lg">✨</span>
                                    <h4 className="text-xs font-bold tracking-wider text-[#557c62]">
                                        {t('skinJournal.auraAnalysis')}
                                    </h4>
                                </div>
                                <p className="mt-2 text-xs leading-6 text-gray-500 dark:text-gray-400">
                                    {entry.aiAnalysis}
                                </p>
                            </div>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    );
};

const SkinJournalPage: React.FC = () => {
    const { t } = useTranslation();
    const { user } = useAuth();

    const [isModalOpen, setIsModalOpen] = useState(false);
    const journalEntries = user?.skinJournal || [];

    return (
        <main className="w-full min-w-0 space-y-7 pb-10">
            {isModalOpen && (
                <AddEntryModal onClose={() => setIsModalOpen(false)} />
            )}

            <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e4efe3] via-[#f5f4ed] to-[#f8e9ec] px-6 py-9 shadow-sm sm:px-10 sm:py-11">
                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-1/3 h-52 w-52 rounded-full bg-rose-200/30 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62]">
                        ✦ YOUR PERSONAL DIARY
                    </div>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#294b37] sm:text-4xl lg:text-5xl">
                        {t('skinJournal.title')}
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#617766] sm:text-base">
                        {t('skinJournal.description')}
                    </p>

                    <button
                        type="button"
                        onClick={() => setIsModalOpen(true)}
                        className="mt-6 rounded-full bg-[#557c62] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#42664c] hover:shadow-md"
                    >
                        + {t('skinJournal.addEntry')}
                    </button>
                </div>

                <div className="pointer-events-none absolute bottom-3 right-8 hidden text-8xl text-[#73977c]/30 sm:block">
                    ♡
                </div>
            </section>

            <section>
                <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                    <div>
                        <p className="text-[10px] font-bold tracking-[0.2em] text-[#78927d]">
                            YOUR HISTORY
                        </p>
                        <h2 className="mt-2 text-xl font-bold text-gray-800 dark:text-gray-100">
                            Your Skin Journey
                        </h2>
                    </div>

                    <span className="rounded-full bg-[#edf4e9] px-4 py-2 text-xs font-semibold text-[#557c62]">
                        {journalEntries.length} {journalEntries.length === 1 ? 'Entry' : 'Entries'}
                    </span>
                </div>

                {journalEntries.length > 0 ? (
                    <div>
                        {journalEntries.map((entry, index) => (
                            <TimelineItem
                                key={entry.date}
                                entry={entry}
                                isLast={index === journalEntries.length - 1}
                            />
                        ))}
                    </div>
                ) : (
                    <Card className="rounded-[2rem] border border-[#e5eee5] px-6 py-14 text-center shadow-sm dark:border-gray-700">
                        <CardContent>
                            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[#edf4e9] text-5xl">
                                📖
                            </div>

                            <h2 className="mt-5 text-xl font-bold text-gray-800 dark:text-gray-100">
                                {t('skinJournal.noEntriesTitle')}
                            </h2>

                            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
                                {t('skinJournal.noEntriesDescription')}
                            </p>

                            <Button
                                onClick={() => setIsModalOpen(true)}
                                className="mt-6"
                            >
                                + {t('skinJournal.addEntry')}
                            </Button>
                        </CardContent>
                    </Card>
                )}
            </section>

            <p className="text-center text-xs leading-5 text-gray-400">
                Small steps, consistent care and patience make your skincare journey meaningful.
            </p>
        </main>
    );
};

export default SkinJournalPage;
