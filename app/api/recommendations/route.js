import { NextResponse } from "next/server";
import {
  GoogleGenerativeAI,
  HarmCategory,
  HarmBlockThreshold,
} from "@google/generative-ai";

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error("Gemini API Key is not configured in environment variables.");
}

const genAI = GEMINI_API_KEY ? new GoogleGenerativeAI(GEMINI_API_KEY) : null;

const safetySettings = [
  {
    category: HarmCategory.HARM_CATEGORY_HARASSMENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_HATE_SPEECH,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_SEXUALLY_EXPLICIT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
  {
    category: HarmCategory.HARM_CATEGORY_DANGEROUS_CONTENT,
    threshold: HarmBlockThreshold.BLOCK_MEDIUM_AND_ABOVE,
  },
];

const cleanFormatting = (text) => {
  return text
    .replace(/^\s*[\*\-•]\s*/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
};

export async function POST(request) {
  if (!genAI) {
    return NextResponse.json(
      {
        error:
          "Gemini API client not initialized. Check API key configuration.",
      },
      { status: 500 }
    );
  }

  try {
    const body = await request.json();
    const { location, forecast } = body;

    if (!location || !forecast) {
      return NextResponse.json(
        { error: "Missing location or forecast data in request body" },
        { status: 400 }
      );
    }

    let forecastSummary = `Location: ${location.name}, ${location.region}, ${location.country}\n`;
    forecastSummary += "Detailed forecast for the next few days:\n\n";

    forecast.forecastday.slice(0, 5).forEach((day) => {
      const date = new Date(day.date_epoch * 1000).toLocaleDateString([], {
        weekday: "long",
        month: "short",
        day: "numeric",
      });
      forecastSummary += `${date}:\n`;
      forecastSummary += `Temperature: Avg ${day.day.avgtemp_c}°C, Max ${day.day.maxtemp_c}°C, Min ${day.day.mintemp_c}°C\n`;
      forecastSummary += `Condition: ${day.day.condition.text}\n`;
      forecastSummary += `Precipitation: ${day.day.totalprecip_mm}mm, Chance of rain: ${day.day.daily_chance_of_rain}%\n`;
      forecastSummary += `Wind: Max ${day.day.maxwind_kph}kph\n`;
      forecastSummary += `Humidity: ${day.day.avghumidity}%, UV Index: ${day.day.uv}\n\n`;
    });

    const prompt = `
You are an expert agricultural advisor specializing in crop protection and management based on weather conditions.
Given the following detailed weather forecast for ${location.name}, ${location.region}, provide comprehensive recommendations
for farmers to protect their crops and optimize their agricultural operations.

Weather Forecast Details:
${forecastSummary}

Please provide detailed recommendations covering these areas:

1. Immediate Protective Measures: 
   Explain specific actions farmers should take based on the current and upcoming weather conditions.

2. Water Management: 
   Provide irrigation recommendations considering the precipitation forecast.

3. Disease & Pest Risk: 
   Assess potential disease and pest pressures based on temperature and humidity trends.

4. Field Operations: 
   Suggest optimal timing for planting, harvesting, or fertilizer application.

5. Crop-Specific Strategies: 
   Offer tailored recommendations for common crops in this region.

6. Long-Term Planning: 
   Share insights for future preparations based on forecast trends.

IMPORTANT FORMATTING INSTRUCTIONS:
- Present each recommendation as a clear, concise statement without bullet points or asterisks
- Begin each recommendation with an action verb when possible
- Group related recommendations together in paragraphs by topic
- Use plain language that's accessible to farmers
- Make each recommendation specific to the weather conditions in the forecast
- Format your response without any bullet points, asterisks or similar markers
`;

    const model = genAI.getGenerativeModel({
      model: "gemini-2.0-flash",
      safetySettings,
    });

    const generationConfig = {
      temperature: 0.2,
      topK: 40,
      topP: 0.95,
      maxOutputTokens: 2048,
    };

    const result = await model.generateContent({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig,
    });

    const response = result.response;
    let recommendationsText = response.text();

    recommendationsText = cleanFormatting(recommendationsText);

    return NextResponse.json({ recommendations: recommendationsText });
  } catch (error) {
    console.error("Error calling Gemini API:", error);

    if (error.message && error.message.includes("API key not valid")) {
      return NextResponse.json(
        { error: "Invalid Gemini API Key." },
        { status: 401 }
      );
    }

    return NextResponse.json(
      {
        error: "Failed to generate recommendations.",
        details: error.message || "Unknown error",
      },
      { status: 500 }
    );
  }
}
