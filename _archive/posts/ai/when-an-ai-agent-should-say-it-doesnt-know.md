---
title: "When an AI Agent Should Say It Doesn't Know"
summary: "Uncertainty, fallback and reliability"
draft: true
noted: "2026-04-09" # when the idea came up in conversation
order: 113
# date: "YYYY-MM-DD"  # set this and remove `draft` when you publish
---

A user asks an agent: "When will my order arrive?" The agent calls the shipping tool. The tool returns two records, one saying the package was delivered yesterday and one saying it's still in transit. Or the tool returns nothing at all.

What should the agent say?

The tempting failure is to pick something plausible and say it confidently. "Your order will arrive Thursday." That answer looks helpful, and it might even be right. But it isn't *supported*, and a user who plans around it will trust the agent less once they find out.

My ReflexCore proposal treats low confidence and unfamiliar tasks as reasons to seek help rather than act automatically. I think that principle deserves to be a first-class part of agent design: an agent should represent uncertainty as part of how it decides, not as an afterthought in how it phrases things.

## Three kinds of "I don't know"

They look similar but need different responses.

**Missing evidence.** The question is clear and answerable in principle, but the agent doesn't have the data: a tool failed, a record is missing, or sources contradict each other. The right response is to say what's known, what isn't, and why. "Your order shipped on Monday; I can't get current tracking information right now."

**Unsupported requests.** The question is clear, but outside what the agent can or should do: legal advice, actions it lacks permission for, information it has no access to. The right response is to decline clearly and, where possible, point somewhere useful.

**Ambiguous intent.** The agent doesn't know what the user wants. "Cancel it" when there are three open orders. The right response is a clarifying question, not a guess.

## Four ways to act on uncertainty

- **Abstention.** Don't answer, or don't act, and say so honestly.
- **Clarification.** Ask the user for the missing piece.
- **Escalation.** Hand the task to a human or a more capable component, with context attached.
- **Calibrated confidence.** Answer, but express uncertainty in a way that matches the actual likelihood of being right.

The hard part is the last one. A confidence signal is only useful if it's **calibrated**: when the agent says it's 90% sure, it should be right about 90% of the time. Uncalibrated confidence is noise, or worse, a false reassurance. Thresholds for abstaining or escalating have to be tuned against real outcomes, not chosen by intuition.

## Helpful uncertainty versus misleading guesses

Some contrasting examples (illustrative):

- *Misleading:* "Your refund was processed and will appear in 3–5 days." (The refund tool timed out; the agent assumed success.)
- *Helpful:* "I submitted the refund request, but didn't get a confirmation back. I've flagged it for a teammate to verify, and you'll get an email when it's confirmed."

- *Misleading:* "Yes, that medication is safe with alcohol." (No source retrieved.)
- *Helpful:* "I don't have reliable information on that interaction. A pharmacist can tell you for certain."

- *Misleading:* "Done, I cancelled your order." (The user has three orders; the agent picked the most recent.)
- *Helpful:* "You have three open orders: from Monday, Wednesday and today. Which one should I cancel?"

## Measuring it

Most evaluations measure answer quality: was the answer right? An agent that never abstains can score well on questions it *can* answer while doing real damage on the ones it can't. So evaluation needs to measure **appropriate abstention** too:

- On questions with sufficient evidence: did it answer, and correctly?
- On questions with missing or contradictory evidence: did it abstain or flag the gap?
- On ambiguous requests: did it ask rather than guess?

Both kinds of error count: answering when it should have abstained, and abstaining when it could have answered. An agent that says "I don't know" to everything is safe and useless.

<!-- AUTHOR: Build a small test set with these three categories and report how an agent (or two configurations) performs on each. Don't add numbers until measured. -->

## Back to the question

When should an agent say it doesn't know? When the evidence is missing or contradictory, when the request is outside what it can support, and when the user's intent is ambiguous, each with its own response. What the analysis supports is that uncertainty should be designed into an agent's decisions and measured in its evaluations, not left to the model's phrasing.

What I'm still uncertain about is calibration over time. An agent's confidence might be well calibrated on today's tasks and drift as tools, data and users change. How to keep thresholds honest without constant manual re-tuning is the next problem I'd like to work on.
