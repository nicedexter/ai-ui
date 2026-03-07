import { Agent, run, setDefaultOpenAIClient } from "@openai/agents";
import OpenAI from "openai";
// @ts-expect-error: dotenv not installed in production
import dotenv from "dotenv";

dotenv.config({ path: ".env.local" });

const baseURL = process.env.OPENAI_BASE_URL ?? undefined;

const openaiClient = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "empty",
  baseURL,
});

setDefaultOpenAIClient(openaiClient);

const mainAgent = new Agent({
  name: "Test",
  instructions: "You are a test agent.",
});

run(mainAgent, "hello").then(r => console.log(r)).catch(e => console.error("Error:", e));
