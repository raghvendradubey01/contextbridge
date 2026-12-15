// User-triggered capture only; popup review is required before saving.
const bridgeWindow = window as typeof window & { __contextBridgeListenerAdded?: boolean };
function extractVisibleConversation(): string {
  const host = location.hostname;
  let selectors: string[] = [];
  if (host.includes("chatgpt.com") || host.includes("chat.openai.com")) selectors = ["[data-message-author-role]", "main article", "main [data-testid^='conversation-turn-']"];
  else if (host.includes("claude.ai")) selectors = ["[data-testid='chat-message']", "main .font-claude-message", "main"];
  else if (host.includes("gemini.google.com")) selectors = ["message-content", "main .model-response-text", "main"];
  for (const selector of selectors) {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(selector));
    const texts = nodes.map(n => (n.innerText || "").trim()).filter(Boolean);
    const joined = [...new Set(texts)].join("\n\n");
    if (joined.length > 80) return joined.slice(-30000);
  }
  return (document.querySelector("main") as HTMLElement | null)?.innerText?.slice(-30000) || "";
}
if (!bridgeWindow.__contextBridgeListenerAdded) {
  bridgeWindow.__contextBridgeListenerAdded = true;
  chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
    if (message?.type === "CAPTURE_CHAT") sendResponse({text:extractVisibleConversation(),title:document.title,source:location.hostname});
    return true;
  });
}
