
import { GoogleGenAI, Type, Chat, Modality } from "@google/genai";
import {
    SkinAnalysisResult,
    SkinRemedies,
    ProductAnalysisResult,
    SkincareRoutine,
    WeeklySkincareRoutine
} from "../types";

/* =========================================================
   GEMINI CLIENT
========================================================= */

const getAiClient = () => {
    const apiKey = process.env.API_KEY;

    if (!apiKey) {
        throw new Error("Gemini API key is missing. Check your .env.local file.");
    }

    return new GoogleGenAI({ apiKey });
};

const fileToGenerativePart = async (file: File) => {
    const base64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();

        reader.onloadend = () => {
            const result = reader.result;

            if (typeof result !== "string") {
                reject(new Error("Unable to read image."));
                return;
            }

            resolve(result.split(",")[1]);
        };

        reader.onerror = () => reject(new Error("Failed to read image."));
        reader.readAsDataURL(file);
    });

    return {
        inlineData: {
            data: base64,
            mimeType: file.type
        }
    };
};

const fileToImagePart = async (file: File) => {
    const part = await fileToGenerativePart(file);

    return {
        imageBytes: part.inlineData.data,
        mimeType: part.inlineData.mimeType
    };
};

const dataUrlToGenerativePart = (dataUrl: string) => {
    const [header, data] = dataUrl.split(",");
    const mimeType = header.match(/:(.*?);/)?.[1] || "image/jpeg";

    return {
        inlineData: {
            data,
            mimeType
        }
    };
};

const parseResponse = <T,>(text?: string): T => {
    if (!text) {
        throw new Error("The AI returned an empty response.");
    }

    try {
        return JSON.parse(text) as T;
    } catch {
        console.error("Invalid Gemini JSON response:", text);
        throw new Error("The AI returned an invalid response. Please try again.");
    }
};

/* =========================================================
   FAST MODEL FALLBACK
========================================================= */

const isTemporaryGeminiError = (error: unknown): boolean => {
    const message = error instanceof Error
        ? error.message
        : String(error);

    return (
        /\b(429|500|502|503|504)\b/.test(message) ||
        /UNAVAILABLE|RESOURCE_EXHAUSTED|INTERNAL|DEADLINE_EXCEEDED|overloaded|high demand|temporarily unavailable/i.test(message)
    );
};

const generateWithFallback = async (
    ai: GoogleGenAI,
    contents: any,
    config: any
) => {
    const models = [
        "gemini-3.5-flash-lite",
        "gemini-3.1-flash-lite"
    ];

    let lastError: unknown;

    for (const model of models) {
        try {
            console.info(`Using Gemini model: ${model}`);

            return await ai.models.generateContent({
                model,
                contents,
                config
            });

        } catch (error) {
            lastError = error;

            console.error(`Gemini ${model} failed:`, error);

            if (!isTemporaryGeminiError(error)) {
                throw error;
            }
        }
    }

    throw new Error(
        lastError instanceof Error
            ? `Gemini is temporarily unavailable. ${lastError.message}`
            : "Gemini is temporarily unavailable. Please try again."
    );
};

/* =========================================================
   FRESH GEMINI SKIN ANALYSIS
========================================================= */

export type FreshSkinAnalysis = SkinAnalysisResult & {
    productRecommendations: {
        productType: string;
        ingredients: string[];
        reason: string;
    }[];
    morningRoutine: string[];
    eveningRoutine: string[];
    generalAdvice: string[];
};

export const analyzeSkin = async (
    image: File,
    language: string,
    _concerns: string[] = []
): Promise<FreshSkinAnalysis> => {
    if (!["image/jpeg", "image/png", "image/webp"].includes(image.type)) {
        throw new Error("Please upload a JPG, PNG or WEBP image.");
    }

    if (image.size > 3 * 1024 * 1024) {
        throw new Error("Please upload an image smaller than 3 MB.");
    }

    const ai = getAiClient();
    const imagePart = await fileToGenerativePart(image);

    const prompt = `
Analyse the uploaded facial skin photograph carefully.

Return a fresh analysis based ONLY on the image provided in this request.
Do not use previous analysis results or assume information that is not visible.

Identify:
1. Estimated skin type, if it can reasonably be estimated.
2. Visible skin tone.
3. Visible concerns such as acne-like spots, dark spots, redness,
   visible pores, dryness or uneven texture.
4. A clear overall assessment of visible skin appearance.
5. The most noticeable concern and possible contributing factors.
6. Gentle, practical morning and evening skincare suggestions.
7. Suitable skincare product categories and commonly used ingredients.

Important:
- Do not diagnose diseases or medical conditions.
- Do not claim certainty about hydration, oil production or skin type
  from a photograph alone.
- If the image is unclear, say that the observation is uncertain.
- Do not invent visible concerns.
- Do not judge attractiveness or facial features.
- Keep recommendations gentle and beginner-friendly.
- Keep the response concise and useful.
- Respond entirely in this language: ${language}.
`;

    const schema = {
        type: Type.OBJECT,
        properties: {
            conditions: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        condition: { type: Type.STRING },
                        confidence: { type: Type.NUMBER },
                        severity: { type: Type.STRING },
                        location: {
                            type: Type.OBJECT,
                            properties: {
                                x: { type: Type.NUMBER },
                                y: { type: Type.NUMBER }
                            },
                            required: ["x", "y"]
                        }
                    },
                    required: [
                        "condition",
                        "confidence",
                        "severity",
                        "location"
                    ]
                }
            },
            overallAssessment: {
                type: Type.STRING
            },
            skinType: {
                type: Type.STRING
            },
            skinTone: {
                type: Type.STRING
            },
            primaryConcernDeepDive: {
                type: Type.OBJECT,
                properties: {
                    concern: { type: Type.STRING },
                    description: { type: Type.STRING },
                    potentialCauses: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                    },
                    lifestyleTips: {
                        type: Type.ARRAY,
                        items: { type: Type.STRING }
                    }
                },
                required: [
                    "concern",
                    "description",
                    "potentialCauses",
                    "lifestyleTips"
                ]
            },
            productRecommendations: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        productType: { type: Type.STRING },
                        ingredients: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING }
                        },
                        reason: { type: Type.STRING }
                    },
                    required: [
                        "productType",
                        "ingredients",
                        "reason"
                    ]
                }
            },
            morningRoutine: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
            },
            eveningRoutine: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
            },
            generalAdvice: {
                type: Type.ARRAY,
                items: { type: Type.STRING }
            }
        },
        required: [
            "conditions",
            "overallAssessment",
            "skinType",
            "skinTone",
            "productRecommendations",
            "morningRoutine",
            "eveningRoutine",
            "generalAdvice"
        ]
    };

    const response = await generateWithFallback(
        ai,
        {
            parts: [
                imagePart,
                { text: prompt }
            ]
        },
        {
            responseMimeType: "application/json",
            responseSchema: schema,
            maxOutputTokens: 1500
        }
    );

    const result = parseResponse<FreshSkinAnalysis>(response.text);

    return {
        ...result,
        conditions: result.conditions || [],
        overallAssessment: result.overallAssessment || "",
        skinType: result.skinType || "Unable to determine",
        skinTone: result.skinTone || "Not assessed",
        productRecommendations: result.productRecommendations || [],
        morningRoutine: result.morningRoutine || [],
        eveningRoutine: result.eveningRoutine || [],
        generalAdvice: result.generalAdvice || []
    };
};

/* =========================================================
   SKINCARE RECOMMENDATIONS
========================================================= */

export const recommendSkinRemedies = async (
    analysis: FreshSkinAnalysis
): Promise<SkinRemedies> => {
    return {
        ayurvedic: [],

        modern: analysis.productRecommendations.map(product => ({
            name: product.productType || "Skincare product",
            description: [
                (product.ingredients || []).join(", "),
                product.reason || ""
            ].filter(Boolean).join(" — ")
        })),

        generalAdvice: [
            ...(analysis.morningRoutine || []).map(
                tip => `Morning: ${tip}`
            ),
            ...(analysis.eveningRoutine || []).map(
                tip => `Evening: ${tip}`
            ),
            ...(analysis.generalAdvice || [])
        ]
    };
};

/* =========================================================
   REMEDY IMAGE GENERATION
========================================================= */

export const generateVisualForRemedy = async (
    remedyName: string,
    language: string
): Promise<string> => {
    const ai = getAiClient();

    const prompt =
        `Create a photorealistic image representing the skincare remedy '${remedyName}'. ` +
        `Use a clean, aesthetic, minimalist setting. Do not include text or branding. ` +
        `Respond in ${language}.`;

    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash-image",
        contents: {
            parts: [{ text: prompt }]
        },
        config: {
            responseModalities: [Modality.IMAGE]
        }
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData?.data) {
            return `data:image/png;base64,${part.inlineData.data}`;
        }
    }

    throw new Error(`Failed to generate image for remedy: ${remedyName}`);
};

/* =========================================================
   FACIAL TIME-LAPSE VIDEO
========================================================= */

export const createFacialTimeLapse = async (
    imageFile: File,
    transformation: "childhood" | "old age",
    _language: string
): Promise<string> => {
    const ai = getAiClient();
    const imagePart = await fileToImagePart(imageFile);

    const prompt =
        `Create a short time-lapse video showing the person in this photo's face ` +
        `transforming to ${transformation}. The progression should be smooth and realistic.`;

    let operation = await ai.models.generateVideos({
        model: "veo-3.1-fast-generate-preview",
        prompt,
        image: {
            imageBytes: imagePart.imageBytes,
            mimeType: imagePart.mimeType
        },
        config: {
            numberOfVideos: 1,
            resolution: "720p",
            aspectRatio: "1:1"
        }
    });

    while (!operation.done) {
        await new Promise(resolve => setTimeout(resolve, 10000));

        operation = await ai.operations.getVideosOperation({
            operation
        });
    }

    const downloadLink =
        operation.response?.generatedVideos?.[0]?.video?.uri;

    if (!downloadLink) {
        throw new Error("Video generation failed.");
    }

    const videoResponse = await fetch(
        `${downloadLink}&key=${process.env.API_KEY as string}`
    );

    if (!videoResponse.ok) {
        throw new Error(
            `Failed to download video: ${videoResponse.statusText}`
        );
    }

    return URL.createObjectURL(await videoResponse.blob());
};

/* =========================================================
   PRODUCT ANALYZER
   Fresh image analysis with fast model fallback.
========================================================= */

export const analyzeSkincareProduct = async (
    image: File,
    language: string
): Promise<ProductAnalysisResult> => {
    const allowedTypes = [
        "image/jpeg",
        "image/png",
        "image/webp"
    ];

    if (!allowedTypes.includes(image.type)) {
        throw new Error("Please upload a JPG, PNG or WEBP image.");
    }

    if (image.size > 3 * 1024 * 1024) {
        throw new Error("Please upload an image smaller than 3 MB.");
    }

    const ai = getAiClient();
    const imagePart = await fileToGenerativePart(image);

    const prompt = `
You are NeoSkin AI, a skincare product analysis assistant.

Analyse the uploaded skincare product photograph.

Extract:
1. Product name and product type.
2. Main ingredients visible on the label.
3. Benefits of each identified ingredient.
4. How to use the product.
5. Suitable skin types.
6. Potential ingredient warnings or concerns.
7. Alternative product types worth considering.

IMPORTANT:
- Analyse only the uploaded photograph.
- Do not invent product names or ingredients.
- Do not guess unreadable label information.
- If ingredients are not visible, clearly mention that.
- Keep ingredient benefits short and understandable.
- Give practical usage instructions.
- Do not claim that a product treats or cures a medical condition.
- Do not automatically classify an ingredient as harmful.
- Keep the entire response concise.
- Respond in ${language}.
`;

    const schema = {
        type: Type.OBJECT,
        properties: {
            productName: {
                type: Type.STRING
            },
            keyIngredients: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        name: {
                            type: Type.STRING
                        },
                        benefit: {
                            type: Type.STRING
                        }
                    },
                    required: ["name", "benefit"]
                }
            },
            usageInstructions: {
                type: Type.STRING
            },
            suitableFor: {
                type: Type.STRING
            },
            potentialFlags: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        type: {
                            type: Type.STRING,
                            enum: ["warning", "info"]
                        },
                        message: {
                            type: Type.STRING
                        }
                    },
                    required: ["type", "message"]
                }
            },
            ecoFriendlyAlternatives: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        productType: {
                            type: Type.STRING
                        },
                        reason: {
                            type: Type.STRING
                        }
                    },
                    required: ["productType", "reason"]
                }
            }
        },
        required: [
            "productName",
            "keyIngredients",
            "usageInstructions",
            "suitableFor",
            "potentialFlags",
            "ecoFriendlyAlternatives"
        ]
    };

    const response = await generateWithFallback(
        ai,
        {
            parts: [
                imagePart,
                { text: prompt }
            ]
        },
        {
            responseMimeType: "application/json",
            responseSchema: schema,
            maxOutputTokens: 900
        }
    );

    const result = parseResponse<ProductAnalysisResult>(response.text);

    return {
        productName: result.productName || "Product not identified",
        keyIngredients: result.keyIngredients || [],
        usageInstructions:
            result.usageInstructions || "Follow the product label instructions.",
        suitableFor:
            result.suitableFor || "Could not determine from the photograph.",
        potentialFlags: result.potentialFlags || [],
        ecoFriendlyAlternatives: result.ecoFriendlyAlternatives || []
    };
};

/* =========================================================
   PERSONAL SKINCARE ROUTINE
========================================================= */

export const generateSkincareRoutine = async (
    conditions: string[],
    skinType: string,
    language: string
): Promise<SkincareRoutine> => {
    const ai = getAiClient();

    const prompt =
        `Based on the skin observations ${conditions.join(", ")} and estimated ` +
        `skin type ${skinType}, generate a gentle morning and evening skincare routine. ` +
        `Avoid unnecessary strong active ingredients. Respond in ${language}.`;

    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    morning: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                step: {
                                    type: Type.NUMBER
                                },
                                productType: {
                                    type: Type.STRING
                                },
                                instructions: {
                                    type: Type.STRING
                                }
                            }
                        }
                    },
                    evening: {
                        type: Type.ARRAY,
                        items: {
                            type: Type.OBJECT,
                            properties: {
                                step: {
                                    type: Type.NUMBER
                                },
                                productType: {
                                    type: Type.STRING
                                },
                                instructions: {
                                    type: Type.STRING
                                }
                            }
                        }
                    }
                }
            }
        }
    });

    return parseResponse<SkincareRoutine>(response.text);
};

/* =========================================================
   WEEKLY SKINCARE PLAN
========================================================= */

export const generateWeeklySkincarePlan = async (
    skinType: string,
    language: string
): Promise<WeeklySkincareRoutine> => {
    const ai = getAiClient();

    const prompt =
        `Create a practical 7-day skincare plan for ${skinType} skin. ` +
        `For each day provide morning and evening routines and a unique daily tip. ` +
        `Keep the routine gentle and beginner-friendly. Respond in ${language}.`;

    const dailyRoutineSchema = {
        type: Type.OBJECT,
        properties: {
            morning: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        step: {
                            type: Type.NUMBER
                        },
                        productType: {
                            type: Type.STRING
                        },
                        instructions: {
                            type: Type.STRING
                        }
                    }
                }
            },
            evening: {
                type: Type.ARRAY,
                items: {
                    type: Type.OBJECT,
                    properties: {
                        step: {
                            type: Type.NUMBER
                        },
                        productType: {
                            type: Type.STRING
                        },
                        instructions: {
                            type: Type.STRING
                        }
                    }
                }
            },
            dailyTip: {
                type: Type.STRING
            }
        }
    };

    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.OBJECT,
                properties: {
                    weeklyFocus: {
                        type: Type.STRING
                    },
                    monday: dailyRoutineSchema,
                    tuesday: dailyRoutineSchema,
                    wednesday: dailyRoutineSchema,
                    thursday: dailyRoutineSchema,
                    friday: dailyRoutineSchema,
                    saturday: dailyRoutineSchema,
                    sunday: dailyRoutineSchema
                }
            }
        }
    });

    return parseResponse<WeeklySkincareRoutine>(response.text);
};

/* =========================================================
   SKIN JOURNAL COMPARISON
========================================================= */

export const compareSkinHealth = async (
    newImageFile: File,
    previousImageDataUrl: string | null,
    userNotes: string,
    language: string
): Promise<string> => {
    const ai = getAiClient();
    const newImagePart = await fileToGenerativePart(newImageFile);

    let contents: { parts: any[] };

    const prompt =
        `Compare the previous and new skin journal photographs if both are provided. ` +
        `Describe visible differences carefully without diagnosing any condition. ` +
        `Mention that lighting and camera differences can affect appearance. ` +
        `User notes: "${userNotes}". Respond in ${language}.`;

    if (previousImageDataUrl) {
        const previousImagePart =
            dataUrlToGenerativePart(previousImageDataUrl);

        contents = {
            parts: [
                { text: "Previous journal photograph:" },
                previousImagePart,
                { text: "New journal photograph:" },
                newImagePart,
                { text: prompt }
            ]
        };
    } else {
        contents = {
            parts: [
                newImagePart,
                {
                    text:
                        `This is the first skin journal entry. Provide a careful baseline ` +
                        `summary without diagnosing any condition. User notes: "${userNotes}". ` +
                        `Respond in ${language}.`
                }
            ]
        };
    }

    const response = await ai.models.generateContent({
        model: "gemini-3.8-flash",
        contents
    });

    return response.text || "Unable to compare the photographs.";
};

/* =========================================================
   AURA AI CHAT ASSISTANT
========================================================= */

let chatInstance: Chat | null = null;
let currentLanguage = "en";

export const getChatInstance = (language: string): Chat => {
    if (!chatInstance || currentLanguage !== language) {
        const ai = getAiClient();
        currentLanguage = language;

        chatInstance = ai.chats.create({
            model: "gemini-3.8-flash",
            config: {
                systemInstruction:
                    `You are AURA, a friendly and helpful skincare assistant. ` +
                    `Keep replies clear, concise and engaging. ` +
                    `Stay focused on skincare, beauty and general wellness. ` +
                    `Do not diagnose medical conditions. ` +
                    `All responses must be in ${language}.`,
                tools: [{ googleSearch: {} }]
            }
        });
    }

    return chatInstance;
};

export const chatWithAuraStream = async (
    newMessage: string,
    language: string
) => {
    const chat = getChatInstance(language);

    return chat.sendMessageStream({
        message: newMessage
    });
};
