---
title: "Why Developers Should Be Free to Choose Their AI Models"
summary: "Provider independence in developer tools"
draft: true
noted: "2026-12-06" # when the idea came up in conversation
order: 133
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

AI coding assistants have become part of the editor. But the assistant often arrives bundled with a particular set of models, chosen by the vendor. If you want to use a different model, perhaps one that's cheaper, one that runs locally, one your organization already pays for, or one that's simply better at your language, you're often out of luck.

I think developers should be able to choose. To explore that, I built a VS Code extension, the **Copilot Custom LLM Provider**, that lets you bring your own models into GitHub Copilot Chat.

## Why choice matters

Different models make different trade-offs:

- **Cost.** Usage-priced APIs vary widely in what they charge. A team doing heavy agentic work may want a cheaper model for routine tasks.
- **Privacy and control.** Some developers want models running locally or on infrastructure they control.
- **Fit.** Models differ in how well they handle particular languages, frameworks and task styles.
- **Existing plans.** Many developers already pay for access to a provider's coding models and want to use that access inside the tools they already use.

When the editor experience is tied to a fixed set of models, all of these become reasons to switch tools rather than switch models.

## What the extension does

The extension plugs custom models into the Copilot Chat model picker in VS Code. It was built primarily for Alibaba Cloud's Coding Plan, to use Qwen Coder models in Copilot's agent mode, but it works with any endpoint that speaks the OpenAI-compatible `/v1/chat/completions` format. Its documentation lists DashScope, MiniMax, OpenRouter, Ollama, LiteLLM and vLLM.

Once configured, custom models appear alongside the built-in ones. You pick a model the same way you'd pick any other.

The main features:

- **Multiple providers** at once, each with a stable provider ID.
- **Dynamic model discovery** through `/v1/models`, or LiteLLM's `/model/info`, so you don't have to type model names by hand.
- **Streaming** responses over server-sent events.
- **Tool calling**, so models work with agent mode and features such as `/fix`, `/edit` and `@workspace`.
- **Image input** for multimodal models.
- **Retry with exponential backoff**, and settings that reload without restarting the editor.
- An opt-in **`@qwen` chat participant**. Since version 0.4.5 it applies per turn rather than sticking to the conversation.

It has zero runtime dependencies and is MIT licensed.

## Keeping keys out of settings files

The design decision I care most about is where API keys live. They're stored in VS Code's **Secret Storage**, never in `settings.json`.

Settings files get committed to repositories, synced across machines and pasted into bug reports. A key stored there will eventually leak. Secret Storage uses the operating system's credential store, which is where secrets belong.

## The configuration surface

Some settings control how requests behave. These include a default maximum output of 16,000 tokens, a hard cap of 65,536, per-model parameters, and request and stream-idle timeouts of 300 seconds each. The long timeouts are deliberate: agentic tasks can involve long-running generations, and a timeout that's too short cuts off useful work.

One first-time step trips people up. After adding a provider, you have to enable each model through the eye icon in **Chat: Manage Language Models** before it appears in the picker.

## Where the editor ends and the model begins

Building this taught me where the boundary sits. The editor provides the interface, the context gathering, the tool definitions and the agent loop. The model provides the reasoning and the generated text. A clean, standard interface between them, like the OpenAI-compatible chat-completions format, is what makes models swappable.

That boundary isn't perfect. Models differ in how reliably they call tools, how they handle long contexts and how they format output. A model that works well in plain chat might struggle in agent mode. Choice of model is real, but compatibility is a spectrum, not a switch.

<!-- AUTHOR: Before publishing, double-check feature claims against the current README and version. Don't list specific providers as "tested" unless you've personally tested them; the README's list is of compatible endpoints. Add a screenshot of the model picker with custom models if useful. -->

## Back to the question

Should developers be free to choose their AI models inside the tools they use? I think so, for reasons of cost, privacy, fit and access developers already have. What this project shows is that the plumbing is achievable: a standard chat-completions interface, model discovery, streaming, tool calling, and secrets stored where secrets belong.

What remains uncertain is quality across models. An extension can make a model *available* in agent mode, but it can't make every model *good* at agent mode. The next experiment I'd like to run is a fixed set of coding tasks across several models through the same extension, comparing completion rates and the number of corrections needed.
