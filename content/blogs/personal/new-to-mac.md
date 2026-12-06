---
title: "New to Mac? My Journey from Windows to AI Development"
summary: "Years of Windows muscle memory, a week with a Mac, a surprising number of third-party utilities, and a new perspective on AI development."
draft: true
noted: "2026-07-02"
# date: "YYYY-MM-DD"
---

I had always wanted to own a Mac. But having grown up in the Windows ecosystem, it remained one of those things I wanted to do someday. Windows was familiar, it worked, and everyone seemed to have something to say about how difficult it was to switch to macOS.

So naturally, I kept postponing it.

In late June 2026, my office laptop finally gave up on me. My company shipped me a MacBook Pro as a replacement, and suddenly I had the opportunity to try something I had been curious about for years.

It took me about a week to develop a new problem: I no longer wanted to use Windows for my personal projects.

The funny thing is that I hadn't even figured out all the basics of macOS yet.

## Apparently, I needed four fingers to take a screenshot

On Windows, taking a screenshot was almost instinctive. On a Mac, capturing a selected area directly to the clipboard meant pressing `Control + Command + Shift + 4`.

Four keys. For a screenshot.

Then there was `Command + Tab`. I expected it to behave like `Alt + Tab`, but it switches applications rather than individual windows. Having multiple windows of the same application open made that distinction particularly noticeable.

Enter AltTab, a third-party utility that made the transition considerably easier for me.

The rest of the muscle memory wasn't particularly difficult to overcome. Command instead of Control, a different way of navigating files, different shortcuts for opening and closing things. These were things I could learn. I don't consider them shortcomings of macOS just because Windows taught me to do them differently.

What bothered me more was discovering the things I couldn't simply learn my way around.

## Wait, I need another app for that?

For a premium computer, I found myself surprisingly often looking for additional software to do fairly ordinary things.

Take MS Paint. Nobody buys a Windows computer because it comes with Paint. But when you need to scribble something on an image, draw a quick diagram or put two pictures together without opening a professional design application, it's there.

Preview on macOS is useful, but it doesn't give me that same free-form experience. I missed Paint more than I expected.

Clipboard history was another one. I had become accustomed to copying multiple things and retrieving them with `Win + V`. In my Mac setup, getting that experience meant looking for another application.

Then came external monitors. Needing additional display software for my multi-monitor setup felt particularly strange. I had expected connecting monitors to be one of the least interesting parts of switching computers.

And, of course, there was AltTab.

The amusing part of discovering the Mac ecosystem was that every time I missed a Windows convenience, there seemed to be an entire little software market dedicated to solving it. Some solutions were free, some were paid, and some offered far more functionality than I had originally wanted.

I didn't want to become a collector of productivity applications. I just wanted my computer to do the thing.

To be fair, not every limitation applies to every Mac or macOS version. External display support, in particular, depends on the hardware and dock. But as a user coming from Windows, my experience was that several conveniences I had taken for granted now required some investigation.

## The terminal felt like coming home

This is where my experience took a completely different turn.

I had spent years working with Linux servers in production environments. I liked working with terminals, navigating systems through commands, connecting over SSH and automating repetitive operations.

So while the graphical side of macOS was unfamiliar, the terminal wasn't.

I didn't have to learn an entirely new way of developing software. I could bring much of the mental model I already had from Linux into my everyday workstation.

Homebrew was another pleasant discovery. Installing development tools through a package manager felt natural. The terminal stopped being something associated primarily with remote servers and became a central part of how I interacted with my own computer.

Of course, macOS isn't Linux. Some commands behave differently, and Docker introduces a virtualization boundary. Apple Silicon also means that dependencies and container images built for x86 don't necessarily behave as expected. Those are real engineering constraints, but they were problems I understood how to investigate.

There is something funny about finding a screenshot shortcut more annoying than an architecture compatibility problem. One interrupts a task I already know how to do; the other is an engineering problem I can actually enjoy solving.

## Why I stopped opening my Windows machine

After a week of using macOS for office work, returning to Windows for personal development started to feel strangely inconvenient.

Nothing dramatic had happened to Windows. It hadn't become slower overnight. My projects hadn't suddenly stopped working. The computer was the same one I had been perfectly happy using before.

I had changed.

I didn't want to switch between two different desktop workflows every time I moved from office work to a personal project. More importantly, I found myself enjoying the terminal-oriented development experience on the Mac.

That's what eventually changed my interest in owning one. It was no longer about satisfying an old curiosity about Apple products. I wanted the same development experience for the things I built outside work.

## But I already had a GPU PC

This was the part that made buying a Mac an interesting decision for me.

I already had a powerful Windows PC with a dedicated GPU. Given my interest in AI development, why would I want another computer that couldn't run CUDA workloads natively?

The answer became clearer when I thought about what I was actually building.

A lot of my AI development revolves around agents, tool integrations, model gateways, evaluations and the systems surrounding language models. These are primarily software engineering problems. I don't need to train a large model every time I want to investigate an agent's behavior or experiment with a new architecture.

A model can run locally, behind a remote API or on another machine. My development workflow doesn't necessarily need to change with it.

This also made me reconsider the role of my Windows PC. Rather than treating the two computers as competitors, why not treat them as components of the same development environment? I could use the Mac as my primary workstation and retain the Windows machine for workloads that benefit from its GPU.

I had also considered introducing a home server for shared datasets and experiment artifacts. I haven't established that entire setup as a working, benchmarked system, but the idea appeals to me far more than trying to make one computer do absolutely everything.

## 48 GB of memory changed the kinds of experiments I could consider

The M4 Pro with 48 GB of unified memory was particularly interesting to me because of local AI experimentation.

On a conventional discrete GPU, the amount of dedicated video memory can determine which models I can load. On Apple Silicon, the CPU and GPU share a memory pool. That doesn't mean all 48 GB is available for model weights, but it opens up interesting possibilities for running quantized models locally alongside the rest of my development environment.

What excites me about this isn't the idea of replacing an entire GPU infrastructure with a laptop. It's being able to consider an experiment without immediately turning it into an infrastructure project.

Can I run a smaller model locally and test an agent workflow? Can I switch between a local model and a remote provider? Can I experiment with tool calling without making every iteration dependent on an external inference service?

Those are more interesting questions to me than which machine wins a synthetic benchmark.

There are still limits. A model fitting into memory doesn't guarantee that it runs fast enough to be useful, and a Mac isn't a substitute for CUDA hardware when the workload specifically requires it. I see local inference as another option in my toolkit, not as a replacement for every other option.

## Would I go back to Windows?
Would I go back to Windows?
Well, it depends on which version of me you're asking.
- For everyday development? No.
- When I need a laptop that lasts all day without hunting for a power outlet? No.
- When the gamer inside me knocks on the door? Yes, absolutely.
- When the photographer inside me opens Adobe Photoshop? Yes. Yes. YES. I refuse to retrain years of Photoshop muscle memory. Some battles are not worth fighting.
- When I'm multitasking across ten different applications? No. I absolutely love the multiple desktops on macOS and how effortlessly I can swipe between them using the trackpad.
- When I want to experiment with AI models that require CUDA? Yes. My Windows GPU machine still has a purpose beyond collecting dust.
- When I need to draw a red circle around something in a screenshot? Windows, my old friend, where are you?
- When I discover another basic desktop feature that requires a $10 utility? For a brief moment, yes.
- When I want to sit down, open my laptop and start building something? Mac, without a second thought.
The irony is that I spent years worrying about how difficult it would be to switch to macOS. It took me approximately one week to start complaining about Windows instead.

I haven't become an Apple fanboy. I still question some of Apple's design decisions, especially when the solution to a missing feature is another purchase.

But somewhere between the frustrating shortcuts, the third-party utilities, the incredible battery life and the freedom to experiment, the Mac became my preferred development machine.

And yes, Apple, I'm still waiting for my MS Paint.