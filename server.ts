import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI, ThinkingLevel, Type } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

function getAiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured in the server environment.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

function formatAiError(err: unknown): { status: number; message: string } {
  const raw = err instanceof Error ? err.message : String(err);
  if (raw.includes("GEMINI_API_KEY")) {
    return {
      status: 503,
      message: "Gemini API key is not configured. Please check Settings > Secrets.",
    };
  }
  if (raw.includes("403") || raw.includes("PERMISSION_DENIED") || raw.includes("API_KEY_INVALID")) {
    return {
      status: 403,
      message: "Gemini API key was rejected. Please verify your key in Settings > Secrets.",
    };
  }
  if (raw.includes("429") || raw.includes("RESOURCE_EXHAUSTED")) {
    return {
      status: 429,
      message: "Rate limit reached for Gemini API. Please wait a moment and try again.",
    };
  }
  return {
    status: 500,
    message: raw || "Failed to generate AI response.",
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/ai/content", async (req, res) => {
    try {
      const {
        productName = "Signature Item",
        productDescription = "",
        price = "$5.50",
        platform = "Instagram",
        contentType = "Social Media Caption",
        objective = "Increase Sales",
        tone = "Warm & Inviting",
        language = "English",
        targetAudience = "local customers",
        businessName = "GreenLeaf Coffee & Bakery",
        businessLocation = "Austin, TX",
        businessCategory = "Café & Restaurant",
        variationSeed = 0,
      } = req.body ?? {};

      const ai = getAiClient();
      const prompt = [
        `Business: ${businessName} (${businessCategory}) located in ${businessLocation}.`,
        `Product/Service: ${productName} (${price}).`,
        productDescription ? `Description: ${productDescription}` : "",
        `Target Platform: ${platform}`,
        `Content Format: ${contentType}`,
        `Marketing Objective: ${objective}`,
        `Tone: ${tone}`,
        `Language: ${language}`,
        `Target Audience: ${targetAudience}`,
        variationSeed > 0
          ? `Create a fresh variation (#${variationSeed + 1}) with a different opening hook and call-to-action.`
          : "",
        `Write ready-to-post marketing copy in ${language}. Include relevant hashtags when appropriate for ${platform} or when Content Format is Hashtag Suggestions. Return only the final editable post text with no preamble or markdown code fences.`,
      ]
        .filter(Boolean)
        .join("\n");

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: prompt,
        config: {
          systemInstruction:
            "You are MarketMate AI, a practical marketing copywriter for independent local businesses. Produce authentic, concise, ready-to-publish marketing copy tailored to the requested format, tone, platform, and language without filler commentary.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
        },
      });

      const text = response.text?.trim();
      if (!text) {
        res.status(502).json({ error: "Empty response from Gemini API." });
        return;
      }
      res.json({ content: text });
    } catch (err) {
      const { status, message } = formatAiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/campaign", async (req, res) => {
    try {
      const {
        product = "Artisan Sourdough & Espresso Box",
        objective = "Increase Sales",
        platform = "Instagram",
        budget = 150,
        duration = "7 Days",
        audience = "Families & office teams within 5 miles",
        businessName = "GreenLeaf Coffee & Bakery",
        businessLocation = "Austin, TX",
      } = req.body ?? {};

      const numericBudget = Math.max(20, Number(budget) || 150);
      const ai = getAiClient();

      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          `Business: ${businessName} in ${businessLocation}.`,
          `Product/Service: ${product}`,
          `Objective: ${objective}`,
          `Primary Platform: ${platform}`,
          `Total Budget: $${numericBudget}`,
          `Duration: ${duration}`,
          `Target Audience & Location: ${audience}`,
          `Generate a practical local marketing campaign plan with realistic, non-guaranteed estimate ranges.`,
        ].join("\n"),
        config: {
          systemInstruction:
            "You are MarketMate AI, a local business campaign strategist. Produce concise, actionable campaign plans with realistic reach and conversion estimate ranges.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              campaignName: {
                type: Type.STRING,
                description: "Short, catchy 3-6 word campaign title.",
              },
              strategy: {
                type: Type.STRING,
                description: "2-sentence tactical execution plan tailored to the platform and local audience.",
              },
              budgetSplit: {
                type: Type.STRING,
                description: "Concise allocation split across ad formats summing to the total budget, e.g. '65% Reels Ads · 35% Local Boost'.",
              },
              estimatedReach: {
                type: Type.STRING,
                description: "Realistic range string like '6,500 – 9,200'.",
              },
              estimatedConversions: {
                type: Type.STRING,
                description: "Realistic conversion range string like '85 – 130 orders'.",
              },
            },
            required: [
              "campaignName",
              "strategy",
              "budgetSplit",
              "estimatedReach",
              "estimatedConversions",
            ],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      res.json(parsed);
    } catch (err) {
      const { status, message } = formatAiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/offer", async (req, res) => {
    try {
      const {
        product = "Almond Croissant & Latte",
        price = 9.5,
        margin = 35,
        segment = "First-Time Customers",
        businessName = "GreenLeaf Coffee & Bakery",
      } = req.body ?? {};

      const unitPrice = Math.max(1, Number(price) || 9.5);
      const grossMargin = Math.min(95, Math.max(5, Number(margin) || 35));
      const maxSafeDiscount = Math.max(5, Math.min(25, Math.floor(grossMargin * 0.45)));

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          `Business: ${businessName}.`,
          `Product: ${product}.`,
          `Unit Price: $${unitPrice.toFixed(2)}.`,
          `Gross Profit Margin: ${grossMargin}%.`,
          `Target Customer Group: ${segment}.`,
          `Maximum margin-safe discount allowed: ${maxSafeDiscount}% (must keep net contribution positive).`,
          `Recommend one margin-safe promotional offer (bundle, capped % off, or value-add perk) tailored to ${segment}.`,
        ].join("\n"),
        config: {
          systemInstruction:
            "You are MarketMate AI's Margin-Safe Offer Engine. Never suggest a discount percentage above the maximum safe discount provided.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: {
                type: Type.STRING,
                description: "Short offer headline including discount or bundle mechanic.",
              },
              badge: {
                type: Type.STRING,
                description: "2-word badge label such as 'Profit Protected'.",
              },
              description: {
                type: Type.STRING,
                description: "1-2 sentence customer-facing offer summary with exact prices.",
              },
              reason: {
                type: Type.STRING,
                description: "Clear financial explanation referencing the gross margin and net buffer.",
              },
              discountPercent: {
                type: Type.INTEGER,
                description: `Integer discount percentage <= ${maxSafeDiscount}.`,
              },
            },
            required: ["title", "badge", "description", "reason", "discountPercent"],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? "{}").trim());
      const safePct = Math.max(5, Math.min(maxSafeDiscount, Number(parsed.discountPercent) || maxSafeDiscount));
      res.json({
        ...parsed,
        discountPercent: safePct,
        discountedPrice: Number((unitPrice * (1 - safePct / 100)).toFixed(2)),
      });
    } catch (err) {
      const { status, message } = formatAiError(err);
      res.status(status).json({ error: message });
    }
  });

  app.post("/api/ai/recommendations", async (req, res) => {
    try {
      const {
        businessName = "GreenLeaf Coffee & Bakery",
        businessCategory = "Café & Restaurant",
        businessLocation = "Austin, TX",
        campaignsCount = 6,
      } = req.body ?? {};

      const ai = getAiClient();
      const response = await ai.models.generateContent({
        model: "gemini-4-hydrogen",
        contents: [
          `Business: ${businessName} (${businessCategory}) in ${businessLocation}.`,
          `Active/Total campaigns: ${campaignsCount}.`,
          `Generate 3 distinct, plain-language marketing improvement diagnostics (1 High Priority, 1 Medium Priority, 1 Low Priority).`,
        ].join("\n"),
        config: {
          systemInstruction:
            "You are MarketMate AI's campaign diagnostics advisor. Return 3 practical recommendations for an independent local business.",
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                priority: {
                  type: Type.STRING,
                  description: "Must be 'High Priority', 'Medium Priority', or 'Low Priority'.",
                },
                title: {
                  type: Type.STRING,
                  description: "Short diagnostic finding title.",
                },
                improvement: {
                  type: Type.STRING,
                  description: "1-sentence specific action to take.",
                },
                benefit: {
                  type: Type.STRING,
                  description: "1-sentence expected business outcome.",
                },
                actionLabel: {
                  type: Type.STRING,
                  description: "Short 2-word button label like 'Apply Improvement' or 'Use Template'.",
                },
              },
              required: ["priority", "title", "improvement", "benefit", "actionLabel"],
            },
          },
        },
      });

      const items = JSON.parse((response.text ?? "[]").trim());
      res.json({ recommendations: items });
    } catch (err) {
      const { status, message } = formatAiError(err);
      res.status(status).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`MarketMate AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
