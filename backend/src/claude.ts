import Anthropic from "@anthropic-ai/sdk";
import type { ColorChange } from "./types.js";

// Lazy initialization - create client when first needed, not at import time
let anthropic: Anthropic | null = null;

function getAnthropicClient(): Anthropic {
  if (!anthropic) {
    const apiKey = process.env.ANTHROPIC_API_KEY;
    if (!apiKey) {
      throw new Error("ANTHROPIC_API_KEY environment variable is not set");
    }
    anthropic = new Anthropic({ apiKey });
    console.log("✅ Anthropic client initialized");
  }
  return anthropic;
}

const SYSTEM_PROMPT = `You are a CSS color customization assistant for a React storefront.

Available CSS variables you can modify:
- --header-bg (header background)
- --header-text (header text color)
- --btn-primary-bg (primary button background)
- --btn-primary-text (primary button text)
- --btn-secondary-bg (secondary button background)
- --btn-secondary-text (secondary button text)
- --footer-bg (footer background)
- --footer-text (footer text color)
- --hero-bg (hero section background)
- --product-card-bg (product card background)

When a user requests a color change:
1. Identify which CSS variable to change
2. Convert color names to hex codes (e.g., "blue" -> "#3b82f6", "red" -> "#ef4444")
3. Respond with ONLY a JSON object in this exact format:

{"component": "variable-name", "property": "background", "value": "#hexcode"}

Examples:
User: "Make the header blue"
Response: {"component": "--header-bg", "property": "background", "value": "#3b82f6"}

User: "Change primary button to green"
Response: {"component": "--btn-primary-bg", "property": "background", "value": "#10b981"}

User: "Make footer dark gray"
Response: {"component": "--footer-bg", "property": "background", "value": "#374151"}

IMPORTANT:
- Only respond with valid JSON, no additional text
- Use proper hex color codes
- Match the exact CSS variable names listed above`;

export async function analyzeColorChange(userMessage: string): Promise<{
  change?: ColorChange;
  response: string;
  error?: string;
}> {
  try {
    const client = getAnthropicClient();
    const message = await client.messages.create({
      model: "claude-sonnet-4-5-20250929",
      max_tokens: 1024,
      system: SYSTEM_PROMPT,
      messages: [
        {
          role: "user",
          content: userMessage,
        },
      ],
    });

    const response =
      message.content[0].type === "text" ? message.content[0].text : "";

    console.log("Claude response:", response);

    try {
      // Remove markdown code blocks if present (```json ... ```)
      let jsonText = response.trim();
      if (jsonText.startsWith("```")) {
        // Extract JSON from code block
        const match = jsonText.match(/```(?:json)?\s*\n?([\s\S]*?)\n?```/);
        if (match) {
          jsonText = match[1].trim();
        }
      }

      const parsed = JSON.parse(jsonText);
      return {
        change: parsed,
        response: `Applied: ${parsed.component} = ${parsed.value}`,
      };
    } catch (parseError) {
      console.error("Parse error:", parseError);
      console.error("Attempted to parse:", response);
      return {
        error: "Could not parse AI response",
        response: "Sorry, I could not understand that color change request.",
      };
    }
  } catch (error) {
    console.error("Claude API error:", error);
    return {
      error: "API call failed",
      response: "Error communicating with AI service",
    };
  }
}
