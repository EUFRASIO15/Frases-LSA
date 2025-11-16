import { GoogleGenAI, Type } from "@google/genai";

const getGeminiApiKey = (): string => {
    const apiKey = process.env.API_KEY;
    if (!apiKey) {
        throw new Error("API_KEY environment variable not set.");
    }
    return apiKey;
};

export const getLseWordOrder = async (sentence: string): Promise<string[]> => {
    try {
        const ai = new GoogleGenAI({ apiKey: getGeminiApiKey() });

        const prompt = `
        Tu tarea es actuar como un experto en Lengua de Signos Española (LSE).
        Dada la siguiente frase en español, reordena las palabras según la estructura gramatical correcta de la LSE.
        La estructura general en LSE suele ser Sujeto-Objeto-Verbo. Los adjetivos y otros modificadores van después del sustantivo.

        Reglas de respuesta:
        1. Analiza la frase: "${sentence}"
        2. Reordena las palabras a la estructura LSE.
        3. Devuelve el resultado EXCLUSIVAMENTE como un array JSON de strings.
        4. Cada string en el array debe ser una palabra individual y en MAYÚSCULAS.
        5. No incluyas palabras de relleno (artículos, preposiciones cortas) a menos que sean esenciales.
        6. No incluyas ninguna explicación, solo el array JSON.

        Ejemplo 1:
        Input: "mi casa es roja y bonita"
        Output: ["CASA", "ROJA", "BONITA"]

        Ejemplo 2:
        Input: "el perro persigue al gato negro"
        Output: ["PERRO", "GATO", "NEGRO", "PERSEGUIR"]

        Ahora, procesa la siguiente frase: "${sentence}"
        `;

        const response = await ai.models.generateContent({
            model: "gemini-2.5-flash",
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.STRING,
                    },
                },
            },
        });

        const jsonText = response.text.trim();
        const result = JSON.parse(jsonText);

        if (Array.isArray(result) && result.every(item => typeof item === 'string')) {
            return result;
        } else {
            throw new Error("La respuesta de la IA no es un array de strings válido.");
        }

    } catch (error) {
        console.error("Error al contactar con la API de Gemini:", error);
        throw new Error("No se pudo procesar la frase. Inténtalo de nuevo.");
    }
};
