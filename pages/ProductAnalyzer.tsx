
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { CameraCapture } from '../components/CameraCapture';
import { Spinner } from '../components/ui/Spinner';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';

import { analyzeSkincareProduct } from '../services/geminiService';
import type { ProductAnalysisResult } from '../types';

/* =========================================================
   PRODUCT ANALYZER PAGE
========================================================= */

const ProductAnalyzerPage: React.FC = () => {
    const { t, i18n } = useTranslation();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [result, setResult] = useState<ProductAnalysisResult | null>(null);
    const [capturedImage, setCapturedImage] = useState<string | null>(null);

    // Release the previous temporary image URL when it changes.
    useEffect(() => {
        return () => {
            if (capturedImage) {
                URL.revokeObjectURL(capturedImage);
            }
        };
    }, [capturedImage]);

    // Reset results when the selected language changes.
    useEffect(() => {
        setResult(null);
        setCapturedImage(null);
        setError(null);
    }, [i18n.language]);

    /* =====================================================
       IMAGE ANALYSIS
    ===================================================== */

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
        setResult(null);

        setCapturedImage(URL.createObjectURL(file));

        try {
            // Every uploaded product image gets a fresh AI analysis.
            const analysis = await analyzeSkincareProduct(
                file,
                i18n.language
            );

            setResult(analysis);

        } catch (err) {
            console.error('Product analysis error:', err);

            setError(
                err instanceof Error
                    ? err.message
                    : t('productAnalyzer.error')
            );

        } finally {
            setLoading(false);
        }
    };

    /* =====================================================
       RESET
    ===================================================== */

    const resetAnalysis = () => {
        setResult(null);
        setCapturedImage(null);
        setError(null);
    };

    /* =====================================================
       LOADING SCREEN
    ===================================================== */

    const renderLoading = () => (
        <div className="rounded-[2rem] border border-[#e5eee5] bg-white px-6 py-16 text-center shadow-sm dark:border-gray-700 dark:bg-gray-800">

            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-[#edf4e9]">
                <Spinner size="lg" />
            </div>

            <h2 className="mt-6 text-xl font-bold text-[#365b40] dark:text-gray-100">
                Analysing Your Product
            </h2>

            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 dark:text-gray-400">
                NeoSkin AI is examining the product label, identifying
                ingredients and preparing your product report.
            </p>

            <p className="mt-5 text-xs text-gray-400">
                Please wait while the analysis is completed.
            </p>
        </div>
    );

    /* =====================================================
       PRODUCT IMAGE
    ===================================================== */

    const renderProductImage = () => (
        <Card>
            <CardHeader>
                <CardTitle>Product Image</CardTitle>
            </CardHeader>

            <CardContent>
                {capturedImage && (
                    <div className="overflow-hidden rounded-2xl bg-[#f5f6f2] dark:bg-gray-700">
                        <img
                            src={capturedImage}
                            alt="Uploaded skincare product"
                            className="aspect-square w-full object-contain"
                        />
                    </div>
                )}

                <div className="mt-4 rounded-2xl bg-[#f0f6ef] p-4 dark:bg-gray-700">
                    <p className="text-xs font-semibold text-[#557c62] dark:text-green-300">
                        NEO SKIN INSIGHT
                    </p>

                    <p className="mt-1 text-xs leading-5 text-gray-600 dark:text-gray-300">
                        Check the ingredients, suitability and usage
                        instructions before adding a product to your routine.
                    </p>
                </div>
            </CardContent>
        </Card>
    );

    /* =====================================================
       PRODUCT INFORMATION
    ===================================================== */

    const renderProductDetails = () => {
        if (!result) return null;

        return (
            <div className="space-y-6">

                {/* Product name */}

                <Card>
                    <CardHeader>
                        <div className="flex items-center gap-3">
                            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#edf4e9] text-2xl">
                                🧴
                            </span>

                            <div className="min-w-0">
                                <p className="text-[10px] font-bold tracking-widest text-[#78927d]">
                                    IDENTIFIED PRODUCT
                                </p>

                                <CardTitle>
                                    {result.productName || 'Product not identified'}
                                </CardTitle>
                            </div>
                        </div>
                    </CardHeader>

                    <CardContent className="space-y-5">

                        {/* Suitable for */}

                        <div className="rounded-2xl bg-[#f0f6ef] p-4 dark:bg-gray-700/50">
                            <h3 className="text-sm font-bold text-[#42664c] dark:text-gray-100">
                                {t('productAnalyzer.suitableFor')}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                {result.suitableFor || 'Not clearly identified from the image.'}
                            </p>
                        </div>

                        {/* Usage */}

                        <div>
                            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                                {t('productAnalyzer.usageInstructions')}
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
                                {result.usageInstructions || 'Please follow the instructions on the product packaging.'}
                            </p>
                        </div>

                        {/* Ingredients */}

                        <div>
                            <h3 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                                {t('productAnalyzer.keyIngredients')}
                            </h3>

                            {result.keyIngredients?.length > 0 ? (
                                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">

                                    {result.keyIngredients.map((ingredient, index) => (
                                        <div
                                            key={index}
                                            className="rounded-2xl border border-[#e5eee5] bg-[#fbfcf9] p-4 dark:border-gray-700 dark:bg-gray-800"
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#edf4e9] text-sm text-[#557c62]">
                                                    ✓
                                                </span>

                                                <h4 className="text-sm font-bold text-gray-800 dark:text-gray-100">
                                                    {ingredient.name}
                                                </h4>
                                            </div>

                                            <p className="mt-3 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                                {ingredient.benefit}
                                            </p>
                                        </div>
                                    ))}

                                </div>
                            ) : (
                                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                                    No ingredients could be clearly identified.
                                </p>
                            )}
                        </div>

                    </CardContent>
                </Card>

                {/* Ingredient warnings */}

                {result.potentialFlags?.length > 0 && (
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-50 text-xl dark:bg-amber-900/30">
                                    ⚠️
                                </span>

                                <div>
                                    <CardTitle>Ingredient Check</CardTitle>

                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Potential ingredient concerns
                                    </p>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent>
                            <div className="space-y-3">
                                {result.potentialFlags.map((flag, index) => (
                                    <div
                                        key={index}
                                        className={`flex items-start gap-3 rounded-2xl p-4 text-sm leading-6 ${
                                            flag.type === 'warning'
                                                ? 'bg-amber-50 text-amber-900 dark:bg-amber-900/20 dark:text-amber-200'
                                                : 'bg-blue-50 text-blue-900 dark:bg-blue-900/20 dark:text-blue-200'
                                        }`}
                                    >
                                        <span className="mt-0.5 shrink-0">
                                            {flag.type === 'warning' ? '⚠️' : 'ⓘ'}
                                        </span>

                                        <p>{flag.message}</p>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                )}

                {/* Alternatives */}

                {result.ecoFriendlyAlternatives?.length > 0 && (
                    <Card>
                        <CardHeader>
                            <div className="flex items-center gap-3">
                                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#edf4e9] text-xl">
                                    🌿
                                </span>

                                <div>
                                    <CardTitle>
                                        Alternative Product Types
                                    </CardTitle>

                                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                        Other options to explore
                                    </p>
                                </div>
                            </div>
                        </CardHeader>

                        <CardContent>
                            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">

                                {result.ecoFriendlyAlternatives.map((alternative, index) => (
                                    <div
                                        key={index}
                                        className="rounded-2xl border border-[#e5eee5] bg-[#f6f9f4] p-4 dark:border-gray-700 dark:bg-gray-800"
                                    >
                                        <h4 className="text-sm font-bold text-[#42664c] dark:text-gray-100">
                                            {alternative.productType}
                                        </h4>

                                        <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                                            {alternative.reason}
                                        </p>
                                    </div>
                                ))}

                            </div>
                        </CardContent>
                    </Card>
                )}

            </div>
        );
    };

    /* =====================================================
       ANALYSIS RESULTS
    ===================================================== */

    const renderResults = () => (
        <div className="space-y-7">

            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#78927d]">
                        YOUR PRODUCT REPORT
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-gray-800 dark:text-gray-100">
                        Product Analysis
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Explore the ingredients and product information.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={resetAnalysis}
                    className="rounded-full border border-[#cbdccc] bg-white px-5 py-2.5 text-sm font-semibold text-[#557c62] transition hover:bg-[#edf4e9] dark:border-gray-600 dark:bg-gray-800 dark:text-gray-200"
                >
                    Analyze Another +
                </button>
            </div>

            <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-3">

                <div className="lg:sticky lg:top-6">
                    {renderProductImage()}
                </div>

                <div className="space-y-6 lg:col-span-2">
                    {renderProductDetails()}
                </div>

            </div>

            <div className="rounded-2xl border border-[#e5eee5] bg-[#f4f8f2] p-4 dark:border-gray-700 dark:bg-gray-800">
                <p className="text-xs leading-6 text-gray-600 dark:text-gray-300">
                    AI-generated ingredient information may be incomplete.
                    Always verify the actual product label. Ingredient
                    suitability varies by person. Patch-test new products
                    and consult a dermatologist if you have allergies
                    or persistent skin concerns.
                </p>
            </div>

        </div>
    );

    /* =====================================================
       INITIAL UPLOAD SCREEN
    ===================================================== */

    const renderUpload = () => (
        <div className="space-y-6">

            <section className="relative isolate overflow-hidden rounded-[2rem] border border-[#e5eee5] bg-gradient-to-br from-[#e3efe4] via-[#f2f5ed] to-[#f9e9e6] px-6 py-9 shadow-sm sm:px-10 sm:py-12">

                <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/50 blur-3xl" />

                <div className="pointer-events-none absolute -bottom-20 right-1/3 h-52 w-52 rounded-full bg-rose-200/30 blur-3xl" />

                <div className="relative z-10 max-w-2xl">

                    <div className="inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/60 px-4 py-2 text-[10px] font-bold tracking-[0.18em] text-[#557c62]">
                        ✦ SMART PRODUCT INSIGHTS
                    </div>

                    <h1 className="mt-5 text-3xl font-bold tracking-tight text-[#294b37] sm:text-4xl lg:text-5xl">
                        {t('productAnalyzer.title')}
                    </h1>

                    <p className="mt-4 max-w-xl text-sm leading-7 text-[#617766] sm:text-base">
                        {t('productAnalyzer.description')}
                    </p>

                </div>
            </section>

            <section>

                <div className="mb-5">
                    <p className="text-[10px] font-bold tracking-[0.2em] text-[#78927d]">
                        LET'S CHECK YOUR PRODUCT
                    </p>

                    <h2 className="mt-2 text-xl font-bold text-gray-800 dark:text-gray-100">
                        Analyze a Skincare Product
                    </h2>

                    <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Capture or upload a clear product image to explore its ingredients.
                    </p>
                </div>

                <div className="rounded-[2rem] border border-[#e5eee5] bg-white p-4 shadow-sm sm:p-7 dark:border-gray-700 dark:bg-gray-800">

                    {error && (
                        <div
                            role="alert"
                            className="mb-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-600 dark:border-red-900 dark:bg-red-950/30 dark:text-red-300"
                        >
                            {error}
                        </div>
                    )}

                    <CameraCapture
                        onCapture={handleCapture}
                        loading={loading}
                    />

                    <p className="mt-4 text-center text-xs text-gray-500 dark:text-gray-400">
                        Upload a clear image of the product and its ingredient label.
                        JPG, PNG or WEBP · Maximum 3 MB.
                    </p>

                </div>
            </section>

            {/* Feature information */}

            <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">

                <div className="rounded-2xl border border-[#e5eee5] bg-[#f4f8f2] p-5 dark:border-gray-700 dark:bg-gray-800">
                    <span className="text-2xl">🧴</span>

                    <h3 className="mt-3 text-sm font-bold text-[#365b40] dark:text-gray-100">
                        Product Details
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                        Identify product information and suitable skin types.
                    </p>
                </div>

                <div className="rounded-2xl border border-[#f4ead9] bg-[#fcf6eb] p-5 dark:border-gray-700 dark:bg-gray-800">
                    <span className="text-2xl">🔍</span>

                    <h3 className="mt-3 text-sm font-bold text-amber-800 dark:text-gray-100">
                        Ingredient Check
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                        Explore ingredient benefits and potential concerns.
                    </p>
                </div>

                <div className="rounded-2xl border border-[#e5eee5] bg-[#f1f7ef] p-5 dark:border-gray-700 dark:bg-gray-800">
                    <span className="text-2xl">🌿</span>

                    <h3 className="mt-3 text-sm font-bold text-[#42664c] dark:text-gray-100">
                        Better Choices
                    </h3>

                    <p className="mt-2 text-xs leading-5 text-gray-500 dark:text-gray-400">
                        Discover alternative product types to consider.
                    </p>
                </div>

            </section>

        </div>
    );

    /* =====================================================
       MAIN PAGE
    ===================================================== */

    return (
        <main className="w-full min-w-0 space-y-6 pb-10">

            {loading
                ? renderLoading()
                : result && capturedImage
                    ? renderResults()
                    : renderUpload()
            }

        </main>
    );
};

export default ProductAnalyzerPage;
