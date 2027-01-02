![UI for Agents, a free library for AI products](images/banner.png)

[![MIT license](https://img.shields.io/badge/license-MIT-3d82ff)](LICENSE) ![React 18 or newer](https://img.shields.io/badge/React-18%2B-3d82ff) ![29 free pieces](https://img.shields.io/badge/pieces-29-3d82ff) [![GitHub stars](https://img.shields.io/github/stars/ashikxql/ui-for-agents?color=3d82ff)](https://github.com/ashikxql/ui-for-agents/stargazers)

**[Browse the library](https://ui-for-agents.vercel.app/)** · [Install](#install) · [Library](#library) · [Roadmap](ROADMAP.md) · [Contribute](CONTRIBUTING.md)

Free UI for AI agents and the SaaS around them. Every piece is one `.tsx` file with its styles inside. No Tailwind, icon or animation library needed.

![Six sections of the library](images/sections.png)

| Section | Pieces | What's inside |
| --- | --- | --- |
| [Components](#components) | 14 | Inputs, agent cards, buttons |
| [Blocks](#blocks) | 3 | Whole sections for SaaS pages |
| [Screens](#screens) | 2 | Complete app pages |
| [Illustrations](#illustrations) | 1 | Moving art for landing pages |
| [Motion](#motion) | 3 | Numbers, text and loaders |
| [Mobile](#mobile) | 6 | Phone-sized screens for the web |

## Install

You need React 18 or newer.

**With the shadcn CLI**

```bash
npx shadcn@latest add https://raw.githubusercontent.com/ashikxql/ui-for-agents/main/registry/question-card.json
```

Change `question-card` to any install name below.

**With a coding agent**

Run this once in your project. Use `claude`, `cursor`, `vscode` or `codex` for your agent.

```bash
npx shadcn@latest registry add "@ui-for-agents=https://raw.githubusercontent.com/ashikxql/ui-for-agents/main/registry/{name}.json"
npx shadcn@latest mcp init --client claude
```

Then ask it: "Find a piece in @ui-for-agents that lets people approve spending, and add it."

**By hand:** open a file, copy it into your project and import it.

## Usage

```tsx
import { PromptBox } from "./components/PromptBox";

export function Ask() {
  return <PromptBox placeholder="What should the agent do?" onSend={(text) => console.log(text)} />;
}
```

Every file lists its props at the top.

## Library

### Components

Inputs, agent cards, buttons.

| Name | What it does | Install name |
| --- | --- | --- |
| [Prompt box](components/PromptBox.tsx) | A message box that grows, suggests and can stop a run. | `prompt-box` |
| [Question card](components/QuestionCard.tsx) | An agent asks a person something and waits for the answer. | `question-card` |
| [Plan change](components/PlanChange.tsx) | Shows what an agent changed in its plan, and why. | `plan-change` |
| [Run budget](components/RunBudget.tsx) | Shows what an agent is spending, with a limit you can drag. | `run-budget` |
| [Agent status](components/AgentStatus.tsx) | One row that says what an agent is doing and if it needs you. | `agent-status` |
| [Action button](components/ActionButton.tsx) | Follows the work behind it: busy, done or try again. | `action-button` |
| [API key row](components/ApiKeyRow.tsx) | Show, copy or revoke a key, with the warning in place. | `api-key-row` |
| [Seat picker](components/SeatPicker.tsx) | Add or remove paid seats, and see the price change. | `seat-picker` |
| [Run steps](components/RunSteps.tsx) | What the agent has done, is doing and will do next. | `run-steps` |
| [Source list](components/SourceList.tsx) | An answer where every claim points to its source. | `source-list` |
| [Handoff note](components/HandoffNote.tsx) | What the agent finished, and what it left for a person. | `handoff-note` |
| [Memory list](components/MemoryList.tsx) | See, edit or remove what an agent remembers. | `memory-list` |
| [Agent card](components/AgentCard.tsx) | An agent at a glance, with a switch to turn it off. | `agent-card` |
| [Streamed answer](components/StreamedAnswer.tsx) | Text that arrives as it is written, and can be stopped. | `streamed-answer` |

### Blocks

Whole sections for SaaS pages.

| Name | What it does | Install name |
| --- | --- | --- |
| [Pricing plans](blocks/PricingPlans.tsx) | Three plans with monthly and yearly prices. | `pricing-plans` |
| [Usage overview](blocks/UsageOverview.tsx) | Daily use, and how much of the plan is left. | `usage-overview` |
| [Invite people](blocks/InvitePeople.tsx) | Add teammates, set roles and catch mistakes early. | `invite-people` |

### Screens

Complete app pages.

| Name | What it does | Install name |
| --- | --- | --- |
| [Agent inbox](screens/AgentInbox.tsx) | Every request from your agents, answered in one place. | `agent-inbox` |
| [Agent settings](screens/AgentSettings.tsx) | Limits, approvals and alerts, with changes saved on purpose. | `agent-settings` |

### Illustrations

Moving art for landing pages.

| Name | What it does | Install name |
| --- | --- | --- |
| [Tool orbit](illustrations/ToolOrbit.tsx) | Tools circling an agent, with your own icons. | `tool-orbit` |

### Motion

Numbers, text and loaders.

| Name | What it does | Install name |
| --- | --- | --- |
| [Rolling number](motion/RollingNumber.tsx) | Digits roll to the new value. | `rolling-number` |
| [Text reveal](motion/TextReveal.tsx) | Words come into focus one after another. | `text-reveal` |
| [Thinking dots](motion/ThinkingDots.tsx) | A small wave that says work is happening. | `thinking-dots` |

### Mobile

Phone-sized screens for the web.

| Name | What it does | Install name |
| --- | --- | --- |
| [Phone agents](mobile/PhoneAgents.tsx) | One question at a time, then the day as a timeline. | `phone-agents` |
| [Phone approvals](mobile/PhoneApprovals.tsx) | Swipe right to approve, left to decline. | `phone-approvals` |
| [Phone chat](mobile/PhoneChat.tsx) | A chat with one-tap answers. | `phone-chat` |
| [Phone run](mobile/PhoneRun.tsx) | Time left, pause, and a way to change direction. | `phone-run` |
| [Phone voice](mobile/PhoneVoice.tsx) | Say a task out loud and check it before sending. | `phone-voice` |
| [Phone spending](mobile/PhoneSpend.tsx) | Cost for each day and each agent. | `phone-spend` |

The mobile screens use React for the web. They are not React Native.

## Change the look

Set these on any parent element:

```css
:root {
  color-scheme: light dark; /* or just light, or just dark */
  --kit-accent: #0c9488;
  --kit-radius: 12px;
}
```

The colors use the CSS `light-dark()` function, so you need a 2024 or newer version of Chrome, Edge, Firefox or Safari.

## Contributing

Bugs, ideas and pull requests are welcome. Start with [how to contribute](CONTRIBUTING.md). If this saved you some time, a star helps other people find it.

## License

[MIT](LICENSE). Free for personal and commercial work. Made by [Ashikur](https://ashikurr.com).
