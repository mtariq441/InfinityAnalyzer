// Using blueprint:javascript_gemini for Gemini AI integration
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export interface SEOAnalysisResult {
  score: number;
  titleReview: string;
  descriptionReview: string;
  headings: {
    h1: number;
    h2: number;
    h3: number;
  };
  altTextIssues: string;
  linkSummary: string;
  suggestions: string[];
  keywords: string[];
  summary: string;
}

export async function analyzeSEO(html: string): Promise<SEOAnalysisResult> {
  const systemPrompt = `You are an expert SEO auditor. Analyze the following HTML and return a JSON object with SEO recommendations.

Your analysis should include:
- score: A number from 0-100 based on SEO best practices
- titleReview: Review of the title tag (length, keywords, optimization)
- descriptionReview: Review of meta description (length, keywords, appeal)
- headings: Object with counts of h1, h2, h3 tags
- altTextIssues: Description of image ALT text problems
- linkSummary: Summary of internal and external links
- suggestions: Array of 5 actionable SEO improvement recommendations
- keywords: Array of 5 relevant keyword suggestions based on content
- summary: A 3-line summary of the key SEO issues and strengths

Respond ONLY with valid JSON matching this exact structure:
{
  "score": number,
  "titleReview": string,
  "descriptionReview": string,
  "headings": { "h1": number, "h2": number, "h3": number },
  "altTextIssues": string,
  "linkSummary": string,
  "suggestions": [string, string, string, string, string],
  "keywords": [string, string, string, string, string],
  "summary": string
}`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: "object",
          properties: {
            score: { type: "number" },
            titleReview: { type: "string" },
            descriptionReview: { type: "string" },
            headings: {
              type: "object",
              properties: {
                h1: { type: "number" },
                h2: { type: "number" },
                h3: { type: "number" },
              },
              required: ["h1", "h2", "h3"],
            },
            altTextIssues: { type: "string" },
            linkSummary: { type: "string" },
            suggestions: {
              type: "array",
              items: { type: "string" },
            },
            keywords: {
              type: "array",
              items: { type: "string" },
            },
            summary: { type: "string" },
          },
          required: [
            "score",
            "titleReview",
            "descriptionReview",
            "headings",
            "altTextIssues",
            "linkSummary",
            "suggestions",
            "keywords",
            "summary",
          ],
        },
      },
      contents: `Analyze this HTML for SEO:\n\n${html.slice(0, 50000)}`, // Limit HTML to first 50k chars
    });

    // The SDK returns text as a property, not a method
    const rawJson = response.text || "";
    
    if (!rawJson) {
      throw new Error("Empty response from Gemini AI");
    }

    const analysis: SEOAnalysisResult = JSON.parse(rawJson);
    
    // Ensure score is within 0-100 range
    analysis.score = Math.max(0, Math.min(100, analysis.score));
    
    return analysis;
  } catch (error) {
    console.error("Error analyzing SEO with Gemini:", error);
    throw new Error(`Failed to analyze SEO: ${error}`);
  }
}
