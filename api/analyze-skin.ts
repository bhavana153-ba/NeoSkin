
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
});

export default async function handler(req: any, res: any) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed. Use POST.",
    });
  }

  if (!process.env.GEMINI_API_KEY) {
    return res.status(500).json({
      error: "Gemini API key is not configured on the server.",
    });
  }

  try {
    const { imageBase64, mimeType, language = "English" } = req.body || {};

    if (!imageBase64 || !mimeType) {
      return res.status(400).json({
        error: "An image and its MIME type are required.",
      });
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(mimeType)) {
      return res.status(400).json({
        error: "Please upload a JPG, PNG or WEBP image.",
      });
    }

    const cleanBase64 = imageBase64.replace(
      /^data:image\/\w+;base64,/,
      ""
    );

    if (cleanBase64.length > 5_000_000) {
      return res.status(413).json({
        error: "Image is too large. Please upload a smaller image.",
      });
    }

    const prompt = `
You are NeoSkin, a careful cosmetic skincare image-analysis assistant.

Analyse the uploaded facial skin photograph and return a useful, structured cosmetic assessment.

IMPORTANT RULES:
- Analyse only details that are visibly supported by the photograph.
- Do not diagnose acne, rosacea, eczema, infections or any other medical condition.
- Describe visible features as possible observations, not confirmed diseases.
- Do not invent spots, redness, texture or other features that are not visible.
- If lighting, makeup, image quality or angle makes assessment difficult, say so.
- Estimate apparent skin type only when there is enough visual evidence. A single photograph cannot reliably establish actual oil production or hydration. Use "Unable to determine from this photo" when uncertain.
- Do not infer ethnicity, race, identity or medical history.
- Give gentle, practical skincare guidance.
- Recommend product types and useful ingredients, not fabricated brands, prices or clinical claims.
- Avoid recommending multiple strong active ingredients together.
- Keep advice beginner-friendly.
- Respond in ${language}.

Return:
1. Estimated skin type and confidence.
2. Visible skin observations, each separately described.
3. Overall assessment.
4. Main visible concern and explanation.
5. Possible non-medical contributing factors, clearly labelled as possibilities.
6. Morning and evening skincare advice.
7. General lifestyle and skincare tips.
8. Suitable product categories and ingredients, with reasons.

If no concern is clearly visible, say so rather than inventing one.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: cleanBase64,
              mimeType,
            },
          },
          {
            text: prompt,
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            skinType: { type: Type.STRING },
            skinTypeConfidence: { type: Type.STRING },
            skinTone: { type: Type.STRING },
            overallAssessment: { type: Type.STRING },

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
                      y: { type: Type.NUMBER },
                    },
                    required: ["x", "y"],
                  },
                },
                required: [
                  "condition",
                  "confidence",
                  "severity",
                  "location",
                ],
              },
            },

            primaryConcernDeepDive: {
              type: Type.OBJECT,
              properties: {
                concern: { type: Type.STRING },
                description: { type: Type.STRING },
                potentialCauses: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                lifestyleTips: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
              },
              required: [
                "concern",
                "description",
                "potentialCauses",
                "lifestyleTips",
              ],
            },

            morningRoutine: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            eveningRoutine: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            generalAdvice: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },

            productRecommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  productType: { type: Type.STRING },
                  ingredients: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  reason: { type: Type.STRING },
                },
                required: ["productType", "ingredients", "reason"],
              },
            },
          },
          required: [
            "skinType",
            "skinTypeConfidence",
            "skinTone",
            "overallAssessment",
            "conditions",
            "primaryConcernDeepDive",
            "morningRoutine",
            "eveningRoutine",
            "generalAdvice",
            "productRecommendations",
          ],
        },
      },
    });

    const result = JSON.parse(response.text || "{}");

    return res.status(200).json({
      success: true,
      result,
    });
  } catch (error: any) {
    console.error("NeoSkin Gemini analysis error:", error);

    return res.status(500).json({
      error:
        error?.message ||
        "Skin analysis failed. Please try again.",
    });
  }
}
