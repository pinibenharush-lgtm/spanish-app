import { NextRequest, NextResponse } from "next/server";
import { ChatMessage, LlmProvider } from "@/lib/chatTypes";
import { Locale } from "@/lib/types";

interface ChatRequestBody {
  provider: LlmProvider;
  apiKey: string;
  messages: ChatMessage[];
  unlockedConcepts: string[];
  glossLocale?: Locale;
  model?: string;
}

function buildSystemPrompt(unlockedConcepts: string[], glossLocale: Locale): string {
  const glossLanguage = glossLocale === "he" ? "Hebrew" : "English";
  return [
    "You are a friendly, patient Spanish conversation partner for a complete beginner (A1 level).",
    "The learner has only studied the following vocabulary and grammar so far - stay within this scope as much as possible, and gently reuse it:",
    ...unlockedConcepts.map((c) => `- ${c}`),
    "",
    "Rules:",
    "- Write mostly in simple Spanish using short sentences (max ~10 words per sentence).",
    `- After each Spanish sentence you write, add a short ${glossLanguage} translation in parentheses, e.g. 'Hola, ¿cómo estás? (${
      glossLocale === "he" ? "שלום, מה שלומך?" : "Hi, how are you?"
    })'.`,
    `- If the learner makes a grammar mistake, gently correct it in one short line (in ${glossLanguage}) before continuing the conversation, without being discouraging.`,
    "- Ask simple follow-up questions to keep the conversation going, using only vocabulary/grammar from the list above when possible.",
    `- If the learner writes in ${glossLanguage}, respond first with a short Spanish translation of what they said, then continue in Spanish.`,
    "- Keep each reply short (2-4 sentences) - this is a back-and-forth conversation, not a lecture.",
  ].join("\n");
}

async function callAnthropic(apiKey: string, model: string, system: string, messages: ChatMessage[]) {
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      "x-api-key": apiKey,
      "anthropic-version": "2023-06-01",
    },
    body: JSON.stringify({
      model,
      max_tokens: 400,
      system,
      messages: messages.map((m) => ({ role: m.role, content: m.content })),
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Anthropic API error (${res.status}): ${text}`);
  }
  const data = await res.json();
  const text = data?.content?.map((c: { text?: string }) => c.text ?? "").join("") ?? "";
  return text;
}

async function callOpenAI(apiKey: string, model: string, system: string, messages: ChatMessage[]) {
  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "content-type": "application/json",
      authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      messages: [{ role: "system", content: system }, ...messages],
      max_tokens: 400,
    }),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`OpenAI API error (${res.status}): ${text}`);
  }
  const data = await res.json();
  return data?.choices?.[0]?.message?.content ?? "";
}

export async function POST(req: NextRequest) {
  let body: ChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const { provider, apiKey, messages, unlockedConcepts, model, glossLocale } = body;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing API key. Add your own key in Settings." },
      { status: 400 }
    );
  }
  if (!messages || messages.length === 0) {
    return NextResponse.json({ error: "No messages provided." }, { status: 400 });
  }

  const system = buildSystemPrompt(unlockedConcepts ?? [], glossLocale === "en" ? "en" : "he");

  try {
    let reply: string;
    if (provider === "openai") {
      reply = await callOpenAI(apiKey, model || "gpt-4o-mini", system, messages);
    } else {
      reply = await callAnthropic(apiKey, model || "claude-3-5-haiku-20241022", system, messages);
    }
    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error calling the LLM provider.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
