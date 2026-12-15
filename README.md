# ContextBridge

**One memory. Every AI. Zero context loss.**

ContextBridge is an open-source, local-first Chrome extension prototype that helps carry project context between AI conversations.

## MVP workflow
1. Create a project workspace.
2. Explicitly capture the visible content of a supported AI chat.
3. Review the captured text before saving it.
4. Build a continuation prompt from saved project conversations.
5. Copy the prompt into a new AI chat and continue working.

## Features
- Project workspaces
- User-triggered capture for ChatGPT, Claude and Gemini pages (best-effort DOM selectors)
- Review-before-save
- Browser-local project memory using `chrome.storage.local`
- Continuation prompt builder
- No automatic sending of prompts

## Install (Windows + Chrome)
1. Install Node.js LTS.
2. Clone/download this repository and open it in VS Code.
3. Run `npm install`, then `npm run build`.
4. Open `chrome://extensions` and enable Developer mode.
5. Click **Load unpacked** and select the generated `dist` folder.
6. Open an AI chat, click the ContextBridge extension icon, create a project, capture, review and save.
7. In a new chat, build and copy the continuation prompt.

## Privacy and limitations
- Capture is user-triggered and content is reviewed before saving.
- Data is stored locally in the browser profile; this MVP does not sync across devices.
- It does not access private provider APIs, collect account credentials, bypass provider limits, or auto-send messages.
- Provider page structures may change, so selectors may need maintenance.
- Claude/Gemini support is best-effort and not yet fully verified.

## Tech stack
Chrome Extension Manifest V3, TypeScript, Vite, Chrome Extension APIs.

## License
MIT
