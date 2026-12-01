
import React, { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '../components/ui/Button';
import { Spinner } from '../components/ui/Spinner';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { generateWeeklySkincarePlan } from '../services/geminiService';
import {
    WeeklySkincareRoutine,
    DailyRoutine,
    TrackedWeeklySkincareRoutine,
    TrackedDailyRoutine,
    TrackedSkincareRoutineStep,
    StepStatus,
    SkincareRoutineStep
} from '../types';
import { useAuth } from '../hooks/useAuth';

type SkinType = 'Oily' | 'Dry' | 'Combination' | 'Sensitive' | 'Mature';

const skinTypes: { name: SkinType; icon: string; description: string }[] = [
    { name: 'Oily', icon: '💧', description: 'Excess oil and shine' },
    { name: 'Dry', icon: '🌸', description: 'Hydration and nourishment' },
    { name: 'Combination', icon: '✨', description: 'Balanced skin care' },
    { name: 'Sensitive', icon: '🌿', description: 'Gentle skin care' },
    { name: 'Mature', icon: '🌷', description: 'Age-supportive care' },
];

const daysOfWeek = [
    'monday', 'tuesday', 'wednesday', 'thursday',
    'friday', 'saturday', 'sunday'
];

interface RoutineStepsProps {
    steps: TrackedSkincareRoutineStep[];
    onStatusChange?: (stepIndex: number, newStatus: StepStatus) => void;
    isEditing: boolean;
    onStepChange?: (stepIndex: number, field: 'productType' | 'instructions', value: string) => void;
    onDeleteStep?: (stepIndex: number) => void;
    onAddStep?: () => void;
}

const RoutineSteps: React.FC<RoutineStepsProps> = ({
    steps,
    onStatusChange,
    isEditing,
    onStepChange,
    onDeleteStep,
    onAddStep
}) => {
    const { t } = useTranslation();

    return (
        <div className="space-y-3">
            {[...steps].sort((a, b) => a.step - b.step).map((step, index) => {
                if (isEditing) {
                    return (
                        <div
                            key={step.step}
                            className="flex items-start gap-3 rounded-2xl border border-[#e5eee5] bg-[#fbfcf9] p-3 dark:border-gray-700 dark:bg-gray-800"
                        >
                            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e8f0e5] font-bold text-[#557c62]">
                                {step.step}
                            </div>

                            <div className="min-w-0 flex-1 space-y-2">
                                <input
                                    type="text"
                                    value={step.productType}
                                    placeholder={t('routinePlanner.productTypePlaceholder')}
                                    onChange={e => onStepChange?.(index, 'productType', e.target.value)}
                                    className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                                />
                                <textarea
                                    value={step.instructions}
                                    placeholder={t('routinePlanner.instructionsPlaceholder')}
                                    onChange={e => onStepChange?.(index, 'instructions', e.target.value)}
                                    rows={2}
                                    className="w-full rounded-xl border border-gray-200 bg-white p-3 text-sm text-gray-800 dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                                />
                            </div>

                            <button
                                type="button"
                                onClick={() => onDeleteStep?.(index)}
                                title={t('routinePlanner.deleteStep')}
                                className="rounded-full p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30"
                            >
                                🗑
                            </button>
                        </div>
                    );
                }

                const isCompleted = step.status === 'completed';
                const isSkipped = step.status === 'skipped';

                return (
                    <div
                        key={step.step}
                        className={`flex items-center gap-3 rounded-2xl border p-3 transition ${
                            isCompleted
                                ? 'border-green-200 bg-green-50/70 dark:border-green-900 dark:bg-green-900/10'
                                : isSkipped
                                    ? 'border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800/50'
                                    : 'border-[#e8eee6] bg-white dark:border-gray-700 dark:bg-gray-800'
                        }`}
                    >
                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#edf4e9] text-sm font-bold text-[#557c62]">
                            {isCompleted ? '✓' : step.step}
                        </div>

                        <div className="min-w-0 flex-1">
                            <h5 className={`text-sm font-semibold text-gray-800 dark:text-gray-100 ${isCompleted ? 'line-through opacity-60' : ''}`}>
                                {step.productType}
                            </h5>
                            <p className="mt-1 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                {step.instructions}
                            </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-1">
                            <button
                                type="button"
                                onClick={() => onStatusChange?.(index, 'completed')}
                                title={t('routinePlanner.markComplete')}
                                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                                    isCompleted
                                        ? 'bg-green-600 text-white'
                                        : 'bg-green-50 text-green-600 hover:bg-green-100 dark:bg-green-900/30'
                                }`}
                            >
                                ✓
                            </button>
                            <button
                                type="button"
                                onClick={() => onStatusChange?.(index, 'skipped')}
                                title={t('routinePlanner.markSkipped')}
                                className={`flex h-8 w-8 items-center justify-center rounded-full ${
                                    isSkipped
                                        ? 'bg-red-500 text-white'
                                        : 'bg-red-50 text-red-500 hover:bg-red-100 dark:bg-red-900/30'
                                }`}
                            >
                                ×
                            </button>
                        </div>
                    </div>
                );
            })}

            {isEditing && (
                <Button onClick={onAddStep} variant="ghost" className="w-full border-2 border-dashed">
                    <span className="mr-2">+</span>
                    {t('routinePlanner.addStep')}
                </Button>
            )}

            {!isEditing && steps.length === 0 && (
                <p className="rounded-xl bg-gray-50 p-4 text-center text-xs text-gray-400 dark:bg-gray-800">
                    No steps added yet.
                </p>
            )}
        </div>
    );
};

interface DayAccordionProps {
    day: string;
    routine: TrackedDailyRoutine;
    isOpen: boolean;
    onToggle: () => void;
    isEditing: boolean;
    onStatusChange: (time: 'morning' | 'evening', stepIndex: number, newStatus: StepStatus) => void;
    onStepChange: (time: 'morning' | 'evening', stepIndex: number, field: 'productType' | 'instructions', value: string) => void;
    onDeleteStep: (time: 'morning' | 'evening', stepIndex: number) => void;
    onAddStep: (time: 'morning' | 'evening') => void;
}

const DayAccordion: React.FC<DayAccordionProps> = ({
    day,
    routine,
    isOpen,
    onToggle,
    isEditing,
    onStatusChange,
    onStepChange,
    onDeleteStep,
    onAddStep
}) => {
    const { t } = useTranslation();

    const completed = [...routine.morning, ...routine.evening]
        .filter(step => step.status === 'completed').length;

    const total = routine.morning.length + routine.evening.length;
    const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

    return (
        <div className="border-b border-[#edf0eb] last:border-0 dark:border-gray-700">
            <button
                type="button"
                onClick={onToggle}
                className="flex w-full items-center justify-between gap-4 p-5 text-left transition hover:bg-[#f8faf6] dark:hover:bg-gray-700/40"
                aria-expanded={isOpen}
            >
                <div className="flex min-w-0 items-center gap-3">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-lg ${
                        isOpen ? 'bg-[#557c62] text-white' : 'bg-[#edf4e9] text-[#557c62]'
                    }`}>
                        {['☀️', '🌼', '🌿', '🌷', '🌸', '🪷', '✨'][daysOfWeek.indexOf(day)]}
                    </div>

                    <div>
                        <h3 className="font-bold capitalize text-gray-800 dark:text-gray-100">
                            {t(`routinePlanner.days.${day}`)}
                        </h3>
                        <p className="mt-1 text-xs text-gray-400">
                            {completed} of {total} steps completed
                        </p>
                    </div>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                    <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-gray-100 sm:block dark:bg-gray-700">
                        <div
                            className="h-full rounded-full bg-[#71977a] transition-all"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <span className={`text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                        ▼
                    </span>
                </div>
            </button>

            {isOpen && (
                <div className="border-t border-[#edf0eb] bg-[#fbfcfa] p-5 dark:border-gray-700 dark:bg-gray-800/50">
                    {routine.dailyTip && !isEditing && (
                        <div className="mb-6 flex items-start gap-3 rounded-2xl border border-amber-100 bg-amber-50 p-4 text-sm text-amber-900 dark:border-amber-900/50 dark:bg-amber-900/20 dark:text-amber-200">
                            <span className="text-lg">💡</span>
                            <div>
                                <strong>Daily Tip</strong>
                                <p className="mt-1 leading-5">{routine.dailyTip}</p>
                            </div>
                        </div>
                    )}

                    <div className="grid gap-6 md:grid-cols-2">
                        <div className="space-y-4">
                            <div className="flex items-center justify-between">
                                <h4 className="flex items-center gap-2 font-bold text-[#557c62] dark:text-[#b8d1bc]">
                                    <span className="text-xl">☀️</span>
                                    {t('routinePlanner.morning')}
                                </h4>
                                {!isEditing && (
                                    <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-xs font-semibold text-[#557c62]">
                                        {t('routinePlanner.progress', {
                                            completed: routine.morning.filter(s => s.status === 'completed').length,
                                            total: routine.morning.length
                                        })}
                                    </span>
                                )}
                            </div>

                            <RoutineSteps
                                steps={routine.morning}
                                isEditing={isEditing}
                                onStatusChange={(index, status) => onStatusChange('morning', index, status)}
                                onStepChange={(index, field, value) => onStepChange('morning', index, field, value)}
                                onDeleteStep={index => onDeleteStep('morning', index)}
                                onAddStep={() => onAddStep('morning')}
                            />
                        </div>

                        <div className="space-y-4 border-t border-[#e8eee6] pt-6 md:border-l md:border-t-0 md:pl-6 md:pt-0 dark:border-gray-700">
                            <div className="flex items-center justify-between">
                                <h4 className="flex items-center gap-2 font-bold text-[#7770a4] dark:text-[#c9c3f0]">
                                    <span className="text-xl">🌙</span>
                                    {t('routinePlanner.evening')}
                                </h4>
                                {!isEditing && (
                                    <span className="rounded-full bg-[#f0eefb] px-3 py-1 text-xs font-semibold text-[#7770a4] dark:bg-indigo-900/30 dark:text-indigo-200">
                                        {t('routinePlanner.progress', {
                                            completed: routine.evening.filter(s => s.status === 'completed').length,
                                            total: routine.evening.length
                                        })}
                                    </span>
                                )}
                            </div>

                            <RoutineSteps
                                steps={routine.evening}
                                isEditing={isEditing}
                                onStatusChange={(index, status) => onStatusChange('evening', index, status)}
                                onStepChange={(index, field, value) => onStepChange('evening', index, field, value)}
                                onDeleteStep={index => onDeleteStep('evening', index)}
                                onAddStep={() => onAddStep('evening')}
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const SkincareRoutinePlannerPage: React.FC = () => {
    const { t, i18n } = useTranslation();
    const { user, updateTrackedRoutine } = useAuth();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [routinePlan, setRoutinePlan] = useState<TrackedWeeklySkincareRoutine | null>(null);
    const [originalPlan, setOriginalPlan] = useState<TrackedWeeklySkincareRoutine | null>(null);
    const [isEditing, setIsEditing] = useState(false);

    const [view, setView] = useState<'select' | 'display'>('select');
    const [creationMode, setCreationMode] = useState<'ai' | 'custom' | null>(null);

    const [selectedSkinType, setSelectedSkinType] = useState<SkinType | null>(null);
    const [customDescription, setCustomDescription] = useState('');

    const [openDay, setOpenDay] = useState<string | null>(null);
    const [planFor, setPlanFor] = useState('');
    const [showConfirmModal, setShowConfirmModal] = useState(false);

    useEffect(() => {
        if (user?.trackedRoutine) {
            setRoutinePlan(user.trackedRoutine);

            const dayIndex = new Date().getDay();
            const adjustedIndex = dayIndex === 0 ? 6 : dayIndex - 1;

            setOpenDay(daysOfWeek[adjustedIndex]);
            setView('display');
        }
    }, []);

    useEffect(() => {
        const isShowingSavedPlan =
            view === 'display' &&
            routinePlan &&
            user?.trackedRoutine &&
            JSON.stringify(routinePlan) === JSON.stringify(user.trackedRoutine);

        if (isShowingSavedPlan) {
            const currentTitleIsDefault = planFor === '' ||
                planFor === t('routinePlanner.yourSavedPlan', {
                    lng: i18n.options.fallbackLng?.[0]
                });

            if (currentTitleIsDefault) {
                setPlanFor(t('routinePlanner.yourSavedPlan'));
            }
        }
    }, [view, routinePlan, user?.trackedRoutine, t, i18n.language]);

    const addTrackingToRoutine = (
        routine: WeeklySkincareRoutine
    ): TrackedWeeklySkincareRoutine => {
        const trackedRoutine = { ...routine } as any;

        daysOfWeek.forEach(day => {
            const dayKey = day as keyof WeeklySkincareRoutine;

            if (routine[dayKey]) {
                const dayRoutine = routine[dayKey] as DailyRoutine;

                trackedRoutine[dayKey] = {
                    morning: (dayRoutine.morning || []).map(
                        (step: SkincareRoutineStep, index: number) => ({
                            ...step,
                            step: index + 1,
                            status: 'pending' as StepStatus
                        })
                    ),
                    evening: (dayRoutine.evening || []).map(
                        (step: SkincareRoutineStep, index: number) => ({
                            ...step,
                            step: index + 1,
                            status: 'pending' as StepStatus
                        })
                    ),
                    dailyTip: dayRoutine.dailyTip || undefined
                };
            }
        });

        return trackedRoutine as TrackedWeeklySkincareRoutine;
    };

    const handleGeneratePlan = async () => {
        const planTopic = customDescription.trim() || selectedSkinType;
        if (!planTopic) return;

        setLoading(true);
        setError(null);

        setPlanFor(
            customDescription.trim()
                ? `"${customDescription.trim()}"`
                : t(`routinePlanner.skinTypes.${selectedSkinType!}`)
        );

        try {
            const plan = await generateWeeklySkincarePlan(planTopic, i18n.language);
            const trackedPlan = addTrackingToRoutine(plan);

            setRoutinePlan(trackedPlan);
            updateTrackedRoutine(trackedPlan);
            setOpenDay('monday');
            setView('display');
        } catch (err) {
            console.error(err);
            setError(t('routinePlanner.error'));
        } finally {
            setLoading(false);
        }
    };

    const handleCreateBlankPlan = () => {
        const blankPlan: TrackedWeeklySkincareRoutine = {
            weeklyFocus: 'My Custom Eco-Friendly Routine',
            ...Object.fromEntries(
                daysOfWeek.map(day => [
                    day,
                    { morning: [], evening: [], dailyTip: '' }
                ])
            )
        } as TrackedWeeklySkincareRoutine;

        setRoutinePlan(blankPlan);
        setPlanFor(t('routinePlanner.customTitle'));
        setOpenDay('monday');
        setView('display');
        setIsEditing(true);
        setOriginalPlan(JSON.parse(JSON.stringify(blankPlan)));
    };

    const handleStatusChange = (
        day: string,
        time: 'morning' | 'evening',
        stepIndex: number,
        newStatus: StepStatus
    ) => {
        if (!routinePlan) return;

        const newPlan = JSON.parse(JSON.stringify(routinePlan));
        const dayRoutine = newPlan[day as keyof TrackedWeeklySkincareRoutine] as TrackedDailyRoutine;
        const stepToUpdate = dayRoutine[time][stepIndex];

        stepToUpdate.status = stepToUpdate.status === newStatus ? 'pending' : newStatus;

        setRoutinePlan(newPlan);
        updateTrackedRoutine(newPlan);
    };

    const handleStepChange = (
        day: string,
        time: 'morning' | 'evening',
        stepIndex: number,
        field: 'productType' | 'instructions',
        value: string
    ) => {
        setRoutinePlan(prevPlan => {
            if (!prevPlan) return null;

            const newPlan = JSON.parse(JSON.stringify(prevPlan));
            const dayRoutine = newPlan[day as keyof TrackedWeeklySkincareRoutine] as TrackedDailyRoutine;

            dayRoutine[time][stepIndex][field] = value;
            return newPlan;
        });
    };

    const handleAddStep = (day: string, time: 'morning' | 'evening') => {
        setRoutinePlan(prevPlan => {
            if (!prevPlan) return null;

            const newPlan = JSON.parse(JSON.stringify(prevPlan));
            const dayRoutine = newPlan[day as keyof TrackedWeeklySkincareRoutine] as TrackedDailyRoutine;

            const newStep: TrackedSkincareRoutineStep = {
                step: dayRoutine[time].length + 1,
                productType: '',
                instructions: '',
                status: 'pending'
            };

            dayRoutine[time].push(newStep);
            return newPlan;
        });
    };

    const handleDeleteStep = (
        day: string,
        time: 'morning' | 'evening',
        stepIndex: number
    ) => {
        setRoutinePlan(prevPlan => {
            if (!prevPlan) return null;

            const newPlan = JSON.parse(JSON.stringify(prevPlan));
            const dayRoutine = newPlan[day as keyof TrackedWeeklySkincareRoutine] as TrackedDailyRoutine;

            dayRoutine[time].splice(stepIndex, 1);
            dayRoutine[time].forEach((step, index) => {
                step.step = index + 1;
            });

            return newPlan;
        });
    };

    const handleSaveChanges = () => {
        if (!routinePlan) return;

        updateTrackedRoutine(routinePlan);
        setIsEditing(false);
        setOriginalPlan(null);
    };

    const handleCancelEdit = () => {
        if (originalPlan) setRoutinePlan(originalPlan);

        setIsEditing(false);
        setOriginalPlan(null);
    };

    const handlePrint = () => window.print();

    const handleStartNewPlan = () => {
        if (routinePlan) {
            setShowConfirmModal(true);
        } else {
            resetAndSelect();
        }
    };

    const resetAndSelect = () => {
        setRoutinePlan(null);
        updateTrackedRoutine(null);
        setError(null);
        setCreationMode(null);
        setSelectedSkinType(null);
        setCustomDescription('');
        setView('select');
        setShowConfirmModal(false);
        setIsEditing(false);
        setOriginalPlan(null);
        setPlanFor('');
    };

    const renderConfirmModal = () => (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
            <Card className="w-full max-w-md">
                <CardHeader>
                    <CardTitle>{t('routinePlanner.confirmOverwriteTitle')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm leading-6 text-gray-500 dark:text-gray-300">
                        {t('routinePlanner.confirmOverwriteText')}
                    </p>
                    <div className="mt-6 flex justify-end gap-3">
                        <Button variant="ghost" onClick={() => setShowConfirmModal(false)}>
                            {t('routinePlanner.confirmNo')}
                        </Button>
                        <Button onClick={resetAndSelect}>
                            {t('routinePlanner.confirmYes')}
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );

    const renderSelection = () => (
        <div className="space-y-6">
            {!creationMode ? (
                <>
                    <div className="grid gap-5 md:grid-cols-2">
                        <button
                            type="button"
                            onClick={() => setCreationMode('ai')}
                            className="group rounded-[2rem] border border-[#e1eadf] bg-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf4e9] text-3xl">
                                ✨
                            </div>
                            <h3 className="mt-5 text-xl font-bold text-gray-800 dark:text-gray-100">
                                {t('routinePlanner.generateWithAI')}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                                {t('routinePlanner.description')}
                            </p>
                            <span className="mt-5 inline-block text-sm font-semibold text-[#557c62]">
                                Create with AI →
                            </span>
                        </button>

                        <button
                            type="button"
                            onClick={() => setCreationMode('custom')}
                            className="group rounded-[2rem] border border-[#eee4ed] bg-gradient-to-br from-[#fbf5fa] to-white p-7 text-left shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:from-gray-800 dark:to-gray-800"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f3eaf4] text-3xl">
                                📝
                            </div>
                            <h3 className="mt-5 text-xl font-bold text-gray-800 dark:text-gray-100">
                                {t('routinePlanner.createManually')}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
                                {t('routinePlanner.customDescription')}
                            </p>
                            <span className="mt-5 inline-block text-sm font-semibold text-[#88718f]">
                                Build my routine →
                            </span>
                        </button>
                    </div>
                </>
            ) : creationMode === 'ai' ? (
                <Card>
                    <CardHeader>
                        <CardTitle>{t('routinePlanner.generateWithAI')}</CardTitle>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Choose your skin type or describe your skin concerns.
                        </p>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
                            {skinTypes.map(({ name, icon, description }) => (
                                <button
                                    key={name}
                                    type="button"
                                    onClick={() => {
                                        setSelectedSkinType(name);
                                        setCustomDescription('');
                                    }}
                                    className={`rounded-2xl border p-4 text-center transition ${
                                        selectedSkinType === name
                                            ? 'border-[#557c62] bg-[#edf4e9] shadow-sm dark:bg-green-900/20'
                                            : 'border-gray-200 bg-white hover:border-[#a9c2aa] dark:border-gray-700 dark:bg-gray-800'
                                    }`}
                                >
                                    <span className="text-3xl">{icon}</span>
                                    <p className="mt-3 text-sm font-bold text-gray-800 dark:text-gray-100">
                                        {t(`routinePlanner.skinTypes.${name}`)}
                                    </p>
                                    <p className="mt-1 text-[10px] text-gray-400">
                                        {description}
                                    </p>
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-4">
                            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                            <span className="text-xs font-semibold text-gray-400">OR DESCRIBE YOUR CONCERNS</span>
                            <div className="h-px flex-1 bg-gray-200 dark:bg-gray-700" />
                        </div>

                        <div>
                            <label
                                htmlFor="custom-description"
                                className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200"
                            >
                                {t('routinePlanner.customPrompt')}
                            </label>
                            <textarea
                                id="custom-description"
                                rows={4}
                                value={customDescription}
                                onChange={e => {
                                    setCustomDescription(e.target.value);
                                    setSelectedSkinType(null);
                                }}
                                placeholder={t('routinePlanner.customPlaceholder')}
                                className="w-full rounded-2xl border border-gray-200 bg-[#fbfcfa] p-4 text-sm text-gray-800 focus:border-[#789b7d] focus:outline-none dark:border-gray-600 dark:bg-gray-900 dark:text-white"
                            />
                        </div>

                        {error && (
                            <p className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-900/20">
                                {error}
                            </p>
                        )}

                        <div className="flex flex-wrap gap-3">
                            <Button variant="ghost" onClick={() => {
                                setCreationMode(null);
                                setError(null);
                            }}>
                                Back
                            </Button>
                            <Button
                                onClick={handleGeneratePlan}
                                disabled={loading || (!selectedSkinType && !customDescription.trim())}
                            >
                                {loading ? <Spinner size="sm" /> : t('routinePlanner.generateButton')}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ) : (
                <Card>
                    <CardHeader>
                        <CardTitle>{t('routinePlanner.createManually')}</CardTitle>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                            Start with an empty weekly planner and add your own steps.
                        </p>
                    </CardHeader>
                    <CardContent className="text-center">
                        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#f3eaf4] text-4xl">
                            📝
                        </div>
                        <Button onClick={handleCreateBlankPlan} size="lg" className="mt-5">
                            {t('routinePlanner.startBuilding')}
                        </Button>
                        <button
                            type="button"
                            onClick={() => setCreationMode(null)}
                            className="mt-4 block w-full text-sm text-gray-400 hover:text-gray-600"
                        >
                            Back
                        </button>
                    </CardContent>
                </Card>
            )}
        </div>
    );

    const renderResults = () => {
        if (loading) {
            return (
                <div className="rounded-[2rem] bg-white py-16 text-center shadow-sm dark:bg-gray-800">
                    <Spinner size="lg" className="mx-auto" />
                    <p className="mt-4 text-sm text-gray-500 dark:text-gray-400">
                        {t('routinePlanner.generating')}
                    </p>
                </div>
            );
        }

        if (error) {
            return (
                <div className="rounded-2xl bg-red-50 p-5 text-center text-sm text-red-600 dark:bg-red-900/20">
                    {error}
                    <button
                        type="button"
                        onClick={() => setView('select')}
                        className="ml-2 underline"
                    >
                        Try again
                    </button>
                </div>
            );
        }

        if (!routinePlan) return null;

        const allSteps = daysOfWeek.flatMap(day => {
            const daily = routinePlan[day as keyof WeeklySkincareRoutine] as TrackedDailyRoutine;
            return daily ? [...daily.morning, ...daily.evening] : [];
        });

        const completedSteps = allSteps.filter(step => step.status === 'completed').length;
        const overallProgress = allSteps.length
            ? Math.round((completedSteps / allSteps.length) * 100)
            : 0;

        return (
            <>
                <style>{`
                    @media print {
                        body * { visibility: hidden; }
                        #printable-plan, #printable-plan * { visibility: visible; }
                        #printable-plan { position: absolute; left: 0; top: 0; width: 100%; }
                        .no-print { display: none !important; }
                    }
                `}</style>

                <div className="space-y-6">
                    <Card>
                        <CardContent className="p-5 sm:p-7">
                            <div className="flex flex-wrap items-start justify-between gap-4">
                                <div className="min-w-0 flex-1">
                                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#78927d]">
                                        YOUR PERSONAL SKINCARE PLAN
                                    </p>
                                    <h2 className="mt-2 text-xl font-bold text-gray-800 dark:text-gray-100 sm:text-2xl">
                                        {t('routinePlanner.planTitle', { skinType: planFor })}
                                    </h2>
                                    <div className="mt-3 flex flex-wrap items-center gap-2">
                                        <span className="rounded-full bg-[#edf4e9] px-3 py-1 text-xs font-semibold text-[#557c62]">
                                            Weekly routine
                                        </span>
                                        {isEditing && (
                                            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                                                Editing mode
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div className="no-print flex flex-wrap gap-2">
                                    {isEditing ? (
                                        <>
                                            <Button variant="ghost" onClick={handleCancelEdit}>
                                                {t('routinePlanner.cancel')}
                                            </Button>
                                            <Button onClick={handleSaveChanges}>
                                                {t('routinePlanner.saveChanges')}
                                            </Button>
                                        </>
                                    ) : (
                                        <>
                                            <Button variant="ghost" onClick={handlePrint}>
                                                {t('routinePlanner.printPlan')}
                                            </Button>
                                            <Button
                                                variant="secondary"
                                                onClick={() => {
                                                    setOriginalPlan(JSON.parse(JSON.stringify(routinePlan)));
                                                    setIsEditing(true);
                                                }}
                                            >
                                                {t('routinePlanner.editPlan')}
                                            </Button>
                                            <Button onClick={handleStartNewPlan}>
                                                {t('routinePlanner.startOver')}
                                            </Button>
                                        </>
                                    )}
                                </div>
                            </div>

                            <div className="mt-6 rounded-2xl bg-[#f5f8f3] p-4 dark:bg-gray-700/50">
                                <div className="flex items-center justify-between gap-3">
                                    <div>
                                        <p className="text-xs font-semibold text-[#557c62]">
                                            WEEKLY FOCUS
                                        </p>
                                        {isEditing ? (
                                            <input
                                                type="text"
                                                value={routinePlan.weeklyFocus}
                                                onChange={e => setRoutinePlan(prev =>
                                                    prev ? { ...prev, weeklyFocus: e.target.value } : null
                                                )}
                                                className="mt-2 w-full rounded-xl border border-gray-200 bg-white p-2 text-sm dark:border-gray-600 dark:bg-gray-800 dark:text-white"
                                            />
                                        ) : (
                                            <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-200">
                                                {routinePlan.weeklyFocus}
                                            </p>
                                        )}
                                    </div>
                                    <span className="text-3xl">🌿</span>
                                </div>
                            </div>

                            {!isEditing && (
                                <div className="mt-5">
                                    <div className="mb-2 flex items-center justify-between">
                                        <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                                            Weekly progress
                                        </span>
                                        <span className="text-sm font-bold text-[#557c62]">
                                            {overallProgress}%
                                        </span>
                                    </div>
                                    <div className="h-2.5 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-700">
                                        <div
                                            className="h-full rounded-full bg-[#71977a] transition-all duration-500"
                                            style={{ width: `${overallProgress}%` }}
                                        />
                                    </div>
                                    <p className="mt-2 text-xs text-gray-400">
                                        {completedSteps} of {allSteps.length} routine steps completed
                                    </p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    <div className="overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                        <div className="border-b border-[#e5eee5] p-5 dark:border-gray-700">
                            <h3 className="font-bold text-gray-800 dark:text-gray-100">
                                Your 7-Day Routine
                            </h3>
                            <p className="mt-1 text-xs text-gray-400">
                                Select a day to view your morning and evening steps.
                            </p>
                        </div>

                        {daysOfWeek.map(day => {
                            const routineForDay = routinePlan[day as keyof WeeklySkincareRoutine] as TrackedDailyRoutine;
                            if (!routineForDay) return null;

                            return (
                                <DayAccordion
                                    key={day}
                                    day={day}
                                    routine={routineForDay}
                                    isOpen={openDay === day}
                                    onToggle={() => setOpenDay(openDay === day ? null : day)}
                                    isEditing={isEditing}
                                    onStatusChange={(time, index, status) =>
                                        handleStatusChange(day, time, index, status)
                                    }
                                    onStepChange={(time, index, field, value) =>
                                        handleStepChange(day, time, index, field, value)
                                    }
                                    onDeleteStep={(time, index) =>
                                        handleDeleteStep(day, time, index)
                                    }
                                    onAddStep={time => handleAddStep(day, time)}
                                />
                            );
                        })}
                    </div>

                    <p className="text-center text-xs leading-5 text-gray-400">
                        Keep your routine simple and consistent. Introduce new active ingredients
                        gradually and stop using products that cause irritation.
                    </p>
                </div>
            </>
        );
    };

    return (
        <main className="w-full min-w-0 space-y-6 pb-10">
            {showConfirmModal && renderConfirmModal()}

            <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e4efe3] via-[#f4f5ed] to-[#f8e9e9] px-6 py-9 shadow-sm sm:px-10 sm:py-11">
                <div className="pointer-events-none absolute -right-12 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-20 right-1/3 h-52 w-52 rounded-full bg-rose-200/30 blur-3xl" />

                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62]">
                        ✦ YOUR SELF-CARE SPACE
                    </div>
                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#294b37] sm:text-4xl lg:text-5xl">
                        {t('routinePlanner.title')}
                    </h1>
                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#617766] sm:text-base">
                        {t('routinePlanner.description')}
                    </p>
                </div>

                <div className="pointer-events-none absolute bottom-3 right-8 hidden text-8xl text-[#73977c]/30 sm:block">
                    ✿
                </div>
            </section>

            {view === 'select' && !loading && renderSelection()}
            {view === 'display' && renderResults()}
        </main>
    );
};

export default SkincareRoutinePlannerPage;
