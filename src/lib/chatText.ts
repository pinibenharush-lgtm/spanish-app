/**
 * Helpers for parsing the AI's structured guided-scenario replies (see
 * app/api/chat/route.ts's buildSystemPrompt): a suggested "💡 ..." reply line the
 * learner can tap to use, and a "(🎉 Escena completada)" marker for when the AI
 * considers the roleplay's goal accomplished.
 */

const COMPLETE_MARKER = /\s*\(🎉 Escena completada\)\s*$/;

export function splitHint(content: string): { main: string; hint: string | null } {
  const lines = content.split("\n");
  const hintIndex = lines.findIndex((l) => l.trim().startsWith("💡"));
  if (hintIndex === -1) {
    return { main: content.replace(COMPLETE_MARKER, "").trim(), hint: null };
  }
  const hint = lines[hintIndex].trim().replace(/^💡\s*/, "");
  const main = lines
    .filter((_, i) => i !== hintIndex)
    .join("\n")
    .replace(COMPLETE_MARKER, "")
    .trim();
  return { main, hint };
}

/** The Spanish-only portion of a "phrase (translation)" hint, for inserting into the input. */
export function spanishOnly(text: string): string {
  const idx = text.indexOf("(");
  return (idx === -1 ? text : text.slice(0, idx)).trim();
}

export function isSceneComplete(content: string): boolean {
  return COMPLETE_MARKER.test(content);
}
