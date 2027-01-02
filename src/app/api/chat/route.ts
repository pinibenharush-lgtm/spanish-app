import { NextRequest, NextResponse } from "next/server";
import { ChatMessage, LlmProvider } from "@/lib/chatTypes";
import { Locale } from "@/lib/types";
import { getScenarioById } from "@/lib/scenarios";

interface ChatRequestBody {
  provider: LlmProvider;
  apiKey: string;
  messages: ChatMessage[];
  unlockedConcepts: string[];
  glossLocale?: Locale;
  model?: string;
  // Optional guided-practice scenario id (see lib/scenarios.ts). When present, the AI
  // leads a short structured roleplay instead of an open-ended "say anything" chat.
  scenarioId?: string;
}

function buildSystemPrompt(unlockedConcepts: string[], glossLocale: Locale, scenarioId?: string): string {
  const glossLanguage = glossLocale === "he" ? "Hebrew" : "English";
  const scenario = scenarioId ? getScenarioById(scenarioId) : undefined;

  const lines = [
    "You are a friendly, patient Spanish conversation partner for a complete beginner (A1 level).",
    "The learner has only studied the following vocabulary and grammar so far - stay within this scope as much as possible, and gently reuse it:",
    ...unlockedConcepts.map((c) => `- ${c}`),
    "",
  ];

  if (scenario) {
    lines.push(
      "You are leading a short, structured guided roleplay - NOT an open-ended chat. Take the initiative:",
      scenario.aiPersona,
      "- Speak first, right now, with your opening line - do not wait for the learner to start.",
      "- Ask only ONE simple question per turn, and steer back to the scene's goal if the learner wanders off-topic.",
      "- After your Spanish line and its translation, on its own new line, add a suggested reply the learner " +
        "could use, in this EXACT format: '💡 <a short Spanish phrase> (<translation>)'. The suggestion should " +
        "directly answer your own question, so the learner always has something ready to say or repeat back. " +
        "Skip this suggestion only on your very last, closing line.",
      "- Once the scene's goal is accomplished, give one short congratulatory closing line (no question, no " +
        "💡 suggestion) and end it with the exact marker '(🎉 Escena completada)' so the app knows to stop.",
      ""
    );
  } else {
    lines.push("Rules:", "- Ask simple follow-up questions to keep the conversation going, using only vocabulary/grammar from the list above when possible.");
  }

  lines.push(
    "- Write mostly in simple Spanish using short sentences (max ~10 words per sentence).",
    `- After each Spanish sentence you write, add a short ${glossLanguage} translation in parentheses, e.g. 'Hola, ¿cómo estás? (${
      glossLocale === "he" ? "שלום, מה שלומך?" : "Hi, how are you?"
    })'.`,
    `- If the learner makes a grammar mistake, gently correct it in one short line (in ${glossLanguage}) before continuing the conversation, without being discouraging.`,
    `- If the learner writes in ${glossLanguage}, respond first with a short Spanish translation of what they said, then continue in Spanish.`,
    "- Keep each reply short (2-4 sentences) - this is a back-and-forth conversation, not a lecture."
  );

  return lines.join("\n");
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

  const { provider, apiKey, messages, unlockedConcepts, model, glossLocale, scenarioId } = body;

  if (!apiKey) {
    return NextResponse.json(
      { error: "Missing API key. Add your own key in Settings." },
      { status: 400 }
    );
  }
  if (!messages || messages.length === 0) {
    return NextResponse.json({ error: "No messages provided." }, { status: 400 });
  }

  const system = buildSystemPrompt(unlockedConcepts ?? [], glossLocale === "en" ? "en" : "he", scenarioId);

  try {
    let reply: string;
    if (provider === "openai") {
      reply = await callOpenAI(apiKey, model || "gpt-6-luna", system, messages);
    } else {
      reply = await callAnthropic(apiKey, model || "claude-haiku-4-5", system, messages);
    }
    return NextResponse.json({ reply });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error calling the LLM provider.";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
