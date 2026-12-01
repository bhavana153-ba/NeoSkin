
import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { SkinAnalysisResult, SkinRemedies } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

interface AccordionItemProps {
    title: string;
    id: string;
    children: React.ReactNode;
    isOpen: boolean;
    setIsOpen: () => void;
}

const AccordionItem: React.FC<AccordionItemProps> = ({
    title,
    id,
    children,
    isOpen,
    setIsOpen
}) => (
    <div className="border-b dark:border-gray-700">
        <h2 id={`${id}-header`}>
            <button
                type="button"
                className="flex w-full items-center justify-between p-5 text-left font-medium text-gray-600 dark:text-gray-300"
                onClick={setIsOpen}
                aria-expanded={isOpen}
                aria-controls={`${id}-content`}
            >
                <span>{title}</span>

                <svg
                    className={`h-3 w-3 transform transition-transform ${
                        isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 10 6"
                >
                    <path
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M9 5 5 1 1 5"
                    />
                </svg>
            </button>
        </h2>

        {isOpen && (
            <div
                id={`${id}-content`}
                role="region"
                aria-labelledby={`${id}-header`}
                className="border-t p-5 dark:border-gray-700"
            >
                {children}
            </div>
        )}
    </div>
);

interface AnalysisDisplayProps {
    image: string;
    analysis: SkinAnalysisResult;
    remedies: SkinRemedies | null;
}

export const AnalysisDisplay: React.FC<AnalysisDisplayProps> = ({
    image,
    analysis,
    remedies
}) => {
    const [openAccordion, setOpenAccordion] =
        useState<string | null>('deep-dive');

    const { t } = useTranslation();

    const handleAccordionToggle = (id: string) => {
        setOpenAccordion(
            openAccordion === id ? null : id
        );
    };

    const severityClasses: { [key: string]: string } = {
        Mild: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
        Moderate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
        Severe: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300'
    };

    return (
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">

            {/* LEFT: ANALYSED IMAGE */}

            <div className="relative">
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {t('skinAnalysis.overviewTitle')}
                        </CardTitle>
                    </CardHeader>

                    <CardContent>
                        <div className="relative w-full">
                            <img
                                src={image}
                                alt="Analysed skin"
                                className="w-full rounded-lg"
                            />

                            {analysis.conditions.map((condition, index) => (
                                <div
                                    key={index}
                                    className="absolute flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-red-500/60 font-bold text-white"
                                    style={{
                                        left: `${condition.location.x * 100}%`,
                                        top: `${condition.location.y * 100}%`,
                                        transform: 'translate(-50%, -50%)'
                                    }}
                                    title={`${condition.condition} (${t(
                                        'skinAnalysis.confidence'
                                    )}: ${(condition.confidence * 100).toFixed(0)}%)`}
                                >
                                    {index + 1}
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* RIGHT: SKIN ANALYSIS REPORT */}

            <div>
                <Card>
                    <CardHeader>
                        <CardTitle>
                            {t('skinAnalysis.reportTitle')}
                        </CardTitle>
                    </CardHeader>

                    <CardContent className="p-0">

                        {/* KEY METRICS */}

                        <div className="mb-4 rounded-lg bg-base-200/50 p-4 dark:bg-gray-800/50">
                            <h3 className="mb-3 text-lg font-semibold text-text-primary dark:text-gray-100">
                                Key Metrics
                            </h3>

                            <div className="grid grid-cols-2 gap-4 text-sm">

                                <div className="rounded-md bg-white p-3 dark:bg-gray-700/50">
                                    <p className="text-text-secondary dark:text-gray-400">
                                        Skin Type
                                    </p>

                                    <p className="font-bold text-brand-text dark:text-brand-secondary">
                                        {analysis.skinType}
                                    </p>
                                </div>

                                <div className="rounded-md bg-white p-3 dark:bg-gray-700/50">
                                    <p className="text-text-secondary dark:text-gray-400">
                                        Skin Tone
                                    </p>

                                    <p className="font-bold text-brand-text dark:text-brand-secondary">
                                        {analysis.skinTone}
                                    </p>
                                </div>

                            </div>
                        </div>

                        {/* PRIMARY CONCERN */}

                        {analysis.primaryConcernDeepDive && (
                            <AccordionItem
                                id="deep-dive"
                                title={`Primary Concern: ${analysis.primaryConcernDeepDive.concern}`}
                                isOpen={openAccordion === 'deep-dive'}
                                setIsOpen={() =>
                                    handleAccordionToggle('deep-dive')
                                }
                            >
                                <div className="space-y-4">

                                    <p className="text-text-secondary dark:text-gray-300">
                                        {analysis.primaryConcernDeepDive.description}
                                    </p>

                                    <div>
                                        <h4 className="font-semibold text-text-primary dark:text-gray-200">
                                            Potential Causes
                                        </h4>

                                        <ul className="mt-1 list-disc space-y-1 pl-5 text-text-secondary dark:text-gray-300">
                                            {analysis.primaryConcernDeepDive.potentialCauses.map(
                                                (cause, index) => (
                                                    <li key={index}>
                                                        {cause}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>

                                    <div>
                                        <h4 className="font-semibold text-text-primary dark:text-gray-200">
                                            Lifestyle Tips
                                        </h4>

                                        <ul className="mt-1 list-disc space-y-1 pl-5 text-text-secondary dark:text-gray-300">
                                            {analysis.primaryConcernDeepDive.lifestyleTips.map(
                                                (tip, index) => (
                                                    <li key={index}>
                                                        {tip}
                                                    </li>
                                                )
                                            )}
                                        </ul>
                                    </div>

                                </div>
                            </AccordionItem>
                        )}

                        {/* OVERALL ASSESSMENT */}

                        <AccordionItem
                            id="assessment"
                            title={t('skinAnalysis.assessment')}
                            isOpen={openAccordion === 'assessment'}
                            setIsOpen={() =>
                                handleAccordionToggle('assessment')
                            }
                        >
                            <p className="text-text-secondary dark:text-gray-300">
                                {analysis.overallAssessment}
                            </p>
                        </AccordionItem>

                        {/* VISIBLE CONDITIONS */}

                        <AccordionItem
                            id="conditions"
                            title={t('skinAnalysis.conditions')}
                            isOpen={openAccordion === 'conditions'}
                            setIsOpen={() =>
                                handleAccordionToggle('conditions')
                            }
                        >
                            {analysis.conditions.length > 0 ? (
                                <ul className="space-y-3 text-text-secondary dark:text-gray-300">
                                    {analysis.conditions.map(
                                        (condition, index) => (
                                            <li
                                                key={index}
                                                className="flex items-center justify-between gap-3"
                                            >
                                                <span>
                                                    {index + 1}. {condition.condition}

                                                    <span className="ml-1 text-xs">
                                                        ({(
                                                            condition.confidence * 100
                                                        ).toFixed(0)}%)
                                                    </span>
                                                </span>

                                                <span
                                                    className={`rounded-full px-2 py-1 text-xs font-medium ${
                                                        severityClasses[
                                                            condition.severity
                                                        ] ||
                                                        'bg-gray-100 text-gray-800'
                                                    }`}
                                                >
                                                    {condition.severity}
                                                </span>
                                            </li>
                                        )
                                    )}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-500 dark:text-gray-400">
                                    No clear visible concerns identified.
                                </p>
                            )}
                        </AccordionItem>

                        {/* GENERAL SKINCARE ADVICE */}

                        {remedies && remedies.generalAdvice.length > 0 && (
                            <AccordionItem
                                id="advice"
                                title={t('skinAnalysis.advice')}
                                isOpen={openAccordion === 'advice'}
                                setIsOpen={() =>
                                    handleAccordionToggle('advice')
                                }
                            >
                                <ul className="list-disc space-y-2 pl-5 text-text-secondary dark:text-gray-300">
                                    {remedies.generalAdvice.map(
                                        (advice, index) => (
                                            <li key={index}>
                                                {advice}
                                            </li>
                                        )
                                    )}
                                </ul>
                            </AccordionItem>
                        )}

                        {/* PRODUCT RECOMMENDATIONS - TEXT ONLY */}

                        {remedies && (
                            <div className="border-t p-5 dark:border-gray-700">

                                <h3 className="mb-4 text-lg font-bold text-text-primary dark:text-gray-100">
                                    Recommended Products
                                </h3>

                                {remedies.modern.length > 0 ? (
                                    <div className="space-y-4">

                                        {remedies.modern.map(
                                            (product, index) => (
                                                <div
                                                    key={index}
                                                    className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800"
                                                >
                                                    <div className="flex items-start gap-3">

                                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#edf4e9] text-[#557c62] dark:bg-gray-700">
                                                            <span className="text-lg">
                                                                {index + 1}
                                                            </span>
                                                        </div>

                                                        <div className="min-w-0">
                                                            <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                                                                {product.name}
                                                            </h4>

                                                            <p className="mt-1 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                                                {product.description}
                                                            </p>
                                                        </div>

                                                    </div>
                                                </div>
                                            )
                                        )}

                                    </div>
                                ) : (
                                    <p className="text-sm text-gray-500 dark:text-gray-400">
                                        No specific product recommendations are available for this analysis.
                                    </p>
                                )}

                            </div>
                        )}

                    </CardContent>
                </Card>
            </div>
        </div>
    );
};
