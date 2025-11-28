import { GoogleGenAI, Type, Schema } from "@google/genai";
import { LessonContent } from "../types";

// Schema for the lesson response
const lessonSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    title: { type: Type.STRING, description: "Title of the lesson" },
    overview: { type: Type.STRING, description: "A concise summary of the topic (2-3 sentences)" },
    contentMarkdown: { type: Type.STRING, description: "Detailed explanation of the topic using Markdown for formatting (headers, lists, bold text). Aim for 300-500 words." },
    examples: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
      description: "2-3 concrete, real-world examples or code snippets related to the topic."
    },
    quiz: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          question: { type: Type.STRING },
          options: { type: Type.ARRAY, items: { type: Type.STRING } },
          correctAnswerIndex: { type: Type.INTEGER, description: "Zero-based index of the correct option" },
          explanation: { type: Type.STRING, description: "Short explanation of why the answer is correct" }
        },
        required: ["question", "options", "correctAnswerIndex", "explanation"]
      }
    },
    nextSuggestedTopic: { type: Type.STRING, description: "A recommendation for what to learn next based on this topic." }
  },
  required: ["title", "overview", "contentMarkdown", "examples", "quiz"]
};

export const generateLesson = async (courseTitle: string, moduleTitle: string, topic: string): Promise<LessonContent> => {
  if (!process.env.API_KEY) {
    throw new Error("API Key is missing");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const prompt = `
    You are an expert tutor for the "AI Study Buddy" platform. 
    Create a comprehensive lesson for the topic: "${topic}".
    Context:
    - Course: ${courseTitle}
    - Module: ${moduleTitle}
    
    Target Audience: Students and beginners.
    Tone: Educational, encouraging, and clear.
    
    Requirements:
    1. Explain the concept clearly using Markdown.
    2. Provide real-world examples.
    3. Create a mini-quiz with 3 multiple-choice questions to test understanding.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: lessonSchema,
        systemInstruction: "You are a helpful and knowledgeable AI tutor.",
        temperature: 0.3 // Lower temperature for more factual responses
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response generated");

    return JSON.parse(text) as LessonContent;
  } catch (error) {
    console.error("Error generating lesson:", error);
    throw error;
  }
};
