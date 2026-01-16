
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSmartPrioritization = async (tasks: any[]) => {
  if (!tasks || tasks.length === 0) return null;
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بناءً على قائمة المهام التالية، اقترح ترتيباً ذكياً للأولويات (Critical, High, Medium, Low) مع ذكر سبب موجز لكل مهمة. أجب بتنسيق JSON حصراً: ${JSON.stringify(tasks)}`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              taskId: { type: Type.STRING },
              suggestedPriority: { type: Type.STRING },
              reason: { type: Type.STRING }
            },
            required: ["taskId", "suggestedPriority", "reason"]
          }
        }
      }
    });
    return JSON.parse(response.text || '[]');
  } catch (error) {
    console.error("Gemini Error:", error);
    return null;
  }
};

export const getDailyInspiration = async () => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "أعطني حكمة أو نصيحة إنتاجية ملهمة ومختصرة جداً باللغة العربية (أقل من 12 كلمة) لتحفيز المستخدم في بداية يومه.",
    });
    return response.text?.trim() || "الاستمرارية هي مفتاح النجاح الحقيقي.";
  } catch (error) {
    return "ابدأ بخطوة صغيرة، فكل إنجاز عظيم بدأ بفكرة وعمل.";
  }
};
