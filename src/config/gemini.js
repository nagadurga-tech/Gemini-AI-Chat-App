
 import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = "AIzaSyCcRZQi1WT-D2KQy1dCPIVVsMpiMGcaTbM";  

const genAI = new GoogleGenerativeAI(API_KEY);

async function runChat(prompt) {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.5-pro" });
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API error:", error);
    return "Sorry, something went wrong while fetching the AI response.";
  }
}

export default runChat;