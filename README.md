# ContextBridge

**One memory. Every AI. Zero context loss.**

ContextBridge is a local-first Chrome Extension Manifest V3 prototype that helps people carry selected project context between AI conversations.

## Demo video

Watch the ContextBridge project overview: https://youtu.be/g9InLv8sjTw

## The problem

AI conversations are isolated. When work moves across chats or a user starts a fresh conversation, project goals, decisions, constraints, and progress often have to be explained again.

## MVP workflow

1. Create a project workspace.
2. Open a supported AI conversation and explicitly capture its visible content.
3. Review and edit the captured text before saving.
4. Save the approved context to the selected project.
5. Build a continuation prompt from saved project conversations.
6. Copy the prompt into a new AI chat and continue.

## Features in this prototype

- Create and switch between project workspaces.
- User-triggered visible-chat capture.
- Review-before-save workflow.
- Browser-local project memory using `chrome.storage.local`.
- Continuation prompt builder using the latest saved conversations.
- Copy generated prompt to the clipboard.

## Technology

- Chrome Extension Manifest V3
- TypeScript and JavaScript
- Vite
- Chrome Extension APIs
- `chrome.storage.local`

## Install on Windows + Chrome

1. Install Node.js (LTS recommended).
2. Clone this repository and open it in VS Code.
3. Run:

   ```powershell
   npm install
   npm run build
   ```

4. Open `chrome://extensions` in Chrome.
5. Enable **Developer mode**.
6. Click **Load unpacked** and select the generated `dist` folder.
7. Open a supported AI conversation, refresh the page after installing/reloading the extension, then open ContextBridge.
8. Create/select a project, capture visible chat, review the text, and save it.
9. Build and copy the continuation prompt; paste it into a new AI conversation.

## Supported providers and limitations

- **ChatGPT:** initial capture target.
- **Claude and Gemini:** best-effort selector support; compatibility may change when provider websites update their page structure.
- This prototype captures visible page text; it does not use private provider APIs or access hidden account data.
- It does not increase provider quotas, bypass usage limits, or automatically send prompts.
- Project data stays in the current browser profile. There is no cloud sync or cross-device transfer in this MVP.
- Browser extension content scripts cannot run on restricted pages such as `chrome://` pages.

## Privacy

Capture is user-triggered. Review the text before saving and remove anything sensitive. Data is stored locally using Chrome storage. Do not save passwords, API keys, private credentials, or other sensitive information.

## Development

```powershell
npm install
npm run build
npm run typecheck
```

The build output is generated in `dist/`. Load that folder as an unpacked extension.

## License

MIT
