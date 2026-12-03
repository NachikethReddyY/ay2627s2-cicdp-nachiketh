# LearnSlop presentation handoff

Open [the production deck](https://learnslop.vercel.app/presentation) or [the source deck](index.html) directly in a browser. Use **Home** to reset, **→** to advance, **N** for speaker notes, and **P** for presenter view.

## Opening sequence

1. Start on the LearnSlop title.
2. Advance to the animated QR code. Open the live LearnSlop landing page at this point in the talk.
3. Return to the deck and advance to **What is LearnSlop?**
4. Advance to **Learn to Code Using AI**.
5. Advance to slide the headline above the viewport and reveal the audience prompt. Ask one person for a topic, then open LearnSlop and generate the path.
6. Return to the deck for **Project Goal**. Advance again so **Goal** moves into place and the reading and writing illustrations appear. Explain why you wanted to help beginners read and write code for the AI era, using AI.
7. Advance to **Idea**, then reveal Y Combinator's **The Primer**. The audience can scan the QR code or open the URL below it.
8. Advance to the subject bubbles. Name a few as subjects and programming languages gather in the centre.
9. Advance to lift the bubbles away and show the animated ball experiment. Explain why the custom UI renderer got too complicated for four and a half weeks.
10. Advance to bring the cloud back down. Advance again to burst the other subjects and leave **Code** and the languages.
11. Advance to the code symbol. On the next click, it splits into **Scrims**, **Text**, and **Editor**.

## Main presentation

1. **Software Analysis.** Let the full stack of logos pop in, then advance on the finger snap to move them into labeled groups. Explain the web app, the APIs, Postgres on Neon, the engine and Daytona. Walk through the request path on the final stack build, then discuss what each stack choice cost.
2. **Live learner demo.** Select **Open LearnSlop dashboard** in the signed-in browser. Open the path started in the opening.
3. **Jira.** Say that you closed Sprint 4 on 26 November. Open the board and use LQ-35 to lead into the GitHub walkthrough.
4. **AI development and delivery.** Point out the worktree and model controls in the T3 Code screenshot. Advance once per timeline step through the feature branch, verification, review, `file-pr` and `babysit-pr`. Pause on **I’m Inevitable** with the Thanos frame, then advance so it dusts away and reads **SLOP is Inevitable**. Advance to **But I’m a developer.**, then to **I am** with the Iron Man frame. Advance so it dusts off and reads **I am a developer**. Advance to **How I prevent slop**, then click once each for **Local checks**, **AI review**, and **Merge gate**.
5. **Pull requests and CI.** Before the talk, add the COOP and COEP headers to Vercel so the WebContainers preview boots on the live site. Remove the orange card on the editor slide once they are live. Explain the CI optimisation slide and its honest result: wall-clock time did not fall.
    Open #36, then advance for Greptile and Macroscope, SonarCloud, and the Jira link to #29. Explain the five CI jobs, the merge gate, squash merge and the CI timings. Select **Open deployment run**.
6. **Quality assurance.** Walk through the test plan and then show the actual coverage floors.
7. **Learning and evaluation.** Talk through the independent research and what you learnt. Close with **Thank you.** and **Questions?**.

## Editor slides

Three slides after **What I chose and what it cost** cover Monaco, WebContainers and shipping both. They cite commits and files (for example `monaco.ts` and `webContainerPreview.ts`), so keep them in step with the code.

## Slide 3

Slide 3 is `#1.2` in [index.html](index.html). It shows **What is LearnSlop?** with **Learn** in blue.

Introduce LearnSlop as a JavaScript and TypeScript learning tool. The project goal comes after the demo.

## Slide 4

Slide 4 is `#1.3`. **What is**, **Slop** and the question mark fade out. The blue **Learn** moves left and **to Code Using AI** bounces in. The headline stays in view until the next advance, when it slides above the viewport. At `#1.4`, the centered audience question jumps into view one word at a time. The **Generate path** button appears after the last word lands.

Ask one person for a JavaScript or TypeScript concept, what trips them up and what they want to be able to do. **Generate path** opens Home in a new tab. With the test account signed in, enter the topic and goal under **Learn a programming concept** and select **Generate**. Return to the deck and advance to the project goal at `#2.0`. Open the generated path from the live demo slide.

## Snap images

The Thanos and Iron Man frames are `assets/thanos-snap.jpg` and `assets/iron-man-snap.jpg`. They are film stills, and the deck is published publicly at `/presentation`, so confirm you are happy to publish them. If a file is missing, the slide shows a placeholder.

## Files and verification

- [Content outline](content-outline.md) has the presentation structure and talking points.
- The LearnSlop project report is the source for the overview and BKT explanation.
- Keep `deck.js` and the referenced assets beside the deck. The web build publishes them at `/presentation` using the standard production deployment.

The ball animation uses the positions and timing from the [original bounce probe](../packages/ui-catalog/probes/01-stage-bounce-lively.json). The stack logos use [Simple Icons](https://simpleicons.org/) and the mark cropped from [Daytona's official wordmark](https://github.com/daytonaio/daytona/blob/ec4c21b2d597091ac09ecc278f3bcc172575a987/assets/images/Daytona-logotype-white.png).

Monaco uses the deck’s code icon. The remaining marks come from [WebContainers](https://webcontainers.io/img/theme/favicon.svg), [LiteLLM](https://github.com/BerriAI/litellm/blob/main/litellm/proxy/logo_monogram_dark.png), and [pg-boss](https://github.com/timgit/pg-boss/blob/master/packages/dashboard/app/assets/pg-boss-mark-white.svg).
