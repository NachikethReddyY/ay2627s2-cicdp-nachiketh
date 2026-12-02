# LearnSlop: final presentation storyboard

Speaker-led storyboard for Yeddula Nachiketh Reddy's CA1 final presentation. The source is `LearnSlop_Project_Report.md` (cited as `R:<line>`). Figure numbers are the report's own numbering.

## How to read this file

- **On screen** is the projected text. Keep it short: one idea, one number or one picture.
- **Say** holds the speaker notes. They are written for speaking, not for the screen.
- **Show** names the report figure, its file in `LearnSlop_Project_Report_assets/`, or a link that has been checked.
- **Live** gives demo steps. **Fallback** names the evidence to show if the live step fails.
- Tags used in the notes:
  - **[ME]**: a decision the author made (product, architecture, scope, rules).
  - **[AI]**: work AI models or agents did under the author's direction.
  - **[MEASURED]**: a result the report gives from a test run, CI, Jira or GitHub.
  - **[NOT MEASURED]**: a learning outcome or target with no data yet. Say so out loud.

The report states the split plainly: "I made every product and architecture decision. AI models wrote most of the code, and every change went through a review that I defined and enforced" (R:149-151). Use that wording. Do not claim that particular lines were hand-written unless a PR's author declaration says so.

## Checked links and evidence (1 December 2026)

| What | Link or path | Check |
|---|---|---|
| Live app | https://learnslop.vercel.app | HTTP 200 |
| Live health (shows the deployed commit) | https://learnslop.vercel.app/api/healthz | Returned `{"ok":true,"sha":"d985ed5…"}`, the head of `main` (#182) |
| Repository | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh | `git remote` |
| PR #29 (LQ-35, Explore collections) | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/pull/29 | `gh pr view`: MERGED |
| PR #36 (text generation through the engine) | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/pull/36 | Checked 2 December. Greptile, Macroscope and SonarCloud, with two resolved Greptile threads and Haiku replies. |
| PR #182 (latest production merge) | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/pull/182 | `gh pr view`: MERGED |
| CI run 45606926695 (production, #182) | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/actions/runs/45606926695 | `gh run list`: success |
| Releases (v0.0.1, v0.0.2, v1.0.0, v1.1.0 Latest) | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/releases | `gh release list` |
| Deployments page | https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/deployments | Path comes from Figure 72. Not opened by script. |
| Jira board (LQ) | The URL in the report header, R:17 | Copied from the report. Needs a signed-in browser, so it was not opened by script. |
| AGENTS.md / agents guide | `…/blob/main/AGENTS.md`, `…/blob/main/docs/agents/README.md` | Both files exist (R:2517-2518) |
| YC "The Primer" (the original inspiration) | https://www.ycombinator.com/rfs#the-primer | The page uses this anchor to select Fall 2026 and jump to the article. |
| Code review sources | https://claude.dev/blog/solving-code-review-at-anthropic/ and https://youtu.be/O_zcc6Xl12g | Copied from the report (R:1932-1935). Not fetched. |

Every repository path named below was checked with `test -e` on 1 December 2026. Spikes, ADRs 0001 to 0004, workflows (`ci.yml`, `deploy-production.yml`, `labels.yml`, `pr-automation.yml`, `stale.yml`) and the property tests all exist.

### Figure-to-file fixes

The markdown export dropped or mislabelled four image links. The files below were checked by eye:

| Figure | Correct file | Note |
|---|---|---|
| 23 (Sprint 4 burndown) | `page-038-02.png` | The export labels it "Figure 22" (R:1125) |
| 25 (creation trend) | `page-039-02.png` | The export labels it "Figure 24" (R:1147) |
| 27 (velocity) | `page-040-02.png` | |
| 28 (cumulative flow) | `page-040-03.png` | Has no caption in the export |
| 72 (329 deployments) | `page-078-01.png` | The image comes after the caption (R:1993-1997) |

### Claims to avoid or say carefully

These are places where the report disagrees with itself or with the repository. If an assessor asks about one, answer straight.

1. **Keep-alive.** NFR-05 and §7.2 describe a health check every ten minutes (R:322, R:1365-1366). §12.6 says the keep-alive is "not confirmed in the repository" (R:2856). The only scheduled workflow in `.github/workflows` is `stale.yml`. Do not present the keep-alive as built.
2. **Pivot date.** The text says 6 November (R:1001-1002). The Sprint 2 burndown jumps on 2 November (R:1117-1120), and the report itself flags this.
3. **Use-case diagram.** The alt text says "1 actor" (R:286), but the picture shows Learner and Admin, with PostHog as an external system. §2.1 calls the second person "Owner". Say "learner, and the owner as admin".
4. **Story points.** The plan totals 139 points (R:1026). Jira velocity shows 238 completed, averaging 59.5 (R:1191-1195). They are different measures, so do not compare them.
5. **Deploy counts.** There are 329 deployments on GitHub (Figure 72) and 90 in the weekly DORA counts (R:1262). They have not been reconciled (R:2856-2857).
6. **TC-16 accessibility.** NFR-11 says axe runs, but no spec calls it (R:2673). Say "listed, not automated".
7. **Required checks.** The main ruleset requires four checks; the merge gate adds `deploy-scripts` to make five (R:1894-1897).
8. **ADR 0004 coverage gate.** Its status is still Proposed (R:2128-2132).
9. **Rollback.** It has never been rehearsed in production (R:1782).
10. **Learner outcomes.** None have been measured, and no real learner has used the product (R:221-223, R:2731-2733, R:2852-2854).

---

---

## Act 1: Title

### Scene 1: Title

**On screen**
> LearnSlop
> Predict first. Then see the answer.
> Yeddula Nachiketh Reddy · P2523541 · DIT/FT/2B/01 · SlopCops

**Say**
- "LearnSlop is a programming learning tool. In the next few minutes I'll cover what I built, why, how I built it, and what I learnt. Most of it is live."
- Mention that the name is deliberate. "Slop" is what AI-written code turns into without checks, and much of this project was about stopping that (R:2458-2460).

**Show**: A wordmark only. Optionally, a small live-status dot fed from `/api/healthz`, if the deck design allows it.

**Live**
1. On the audience prompt, ask for a JavaScript or TypeScript concept the audience wants to learn.
2. Select **Generate path**, enter their topic and goal, and start generation. Show the roadmap if it is ready.
3. Return to the deck and advance to the project goal.

---

## Act 2 — Goal and evolution

### Scene 2 — Project goal

**On screen**
> Project Goal
> Help beginners learn to read and write code. For the AI era. Using AI.

**Say**
- Connect the topic the audience just chose to your goal. When AI writes code, you still need to read it and decide whether it does what you asked.
- Say, "So where did this whole idea come from?"

### Scene 3 — Where the idea came from

**On screen**
> Idea
> The Primer. An AI tutor for any subject.

**Show**: Figure 13, `page-021-01.png` (YC Requests for Startups, "The Primer").

**Say**
- [ME] The first plan was much bigger: a 3D rendering engine, a UI rendering layer, and a YC-style product to show investors (R:488-490).
- The personal reason: "I wanted a tool that makes me predict what a piece of code will do before it shows me the result, and that adapts to what I get wrong" (R:504-508). A chat assistant gives the answer and never checks whether you understood.
- The child audience (KidsQuest, ages 4 to 10, with parental consent and child profiles) is in Figure 14 and AGENTS.md.

### Scene 4 — Why it changed

**On screen**
> A custom UI rendering engine.

Let the subject bubbles gather. Advance to slide the whole cloud up and reveal the bouncing-ball experiment. Advance to bring the cloud back down, then advance again to burst the other subjects and keep **Code** and the languages.

**Say**
- [ME] The first renderer turned a scene description into animation. The bouncing-ball test showed how quickly the work got complicated. I had four and a half weeks.
- [ME] I chose coding because it is my major, so I can tell whether a lesson is accurate (R:524-526). I started with JavaScript and TypeScript.
- The pivot was logged on 6 November, during Sprint 2 (R:1050-1052). Re-planning one sprint was cheap. Rewriting a waterfall spec would not have been (R:1001-1004).

### Scene 5 — The new idea

The capsule with the code symbol separates into **Scrims**, **Text**, and **Editor**.

**Say**
- The main lesson path gives me three ways to work through a concept. I watch a narrated Scrim, read a text lesson, and practise in the editor.
- Predict, Watch and Game practice also exist in the product.
- The new audience is beginners and early-career developers aged 13 and over. JavaScript and TypeScript come first (R:147-148).
- Learn from anywhere, with no setup (R:512-516). That decision is why WebContainers, Monaco and a sandbox entered the stack.
- Explicitly not for children: there are no child profiles or age bands (R:893-895, AGENTS.md).

---

## Act 3 — Software Analysis

Let the logos pop in, then group them on the finger snap. Docker forms the point above Fastify and Render. Step through the web UI, the two APIs, Postgres, the Python engine and the sandbox. The final build explains how requests flow from the web app through the LearnQuest API to Neon, the engine or Daytona.

On the trade-off slide, explain the decision and cost for each of XState, Monaco and WebContainers, Postgres and Drizzle, and Python and LiteLLM.

## Act 4 — Live learner demo

Select **Open LearnSlop dashboard**. With the demo account signed in, open the path started at the beginning of the talk.

## Act 5 — Jira

Sprint 4 closed on 26 November. Open the Jira board to show how the work moved across four sprints. Show the Sprint 2 burndown, where remaining points jumped from about 21 to about 100. Three points were still open at the end. The burndown jump and the pivot decision were recorded on different dates. Use LQ-35 as the bridge to the GitHub walkthrough.

## Act 6 — AI development and delivery

1. Open the project in T3 Code. Create a worktree and a feature branch from main, choose a model and pull in the Jira issue with MCP. Show orchestration and focused subagent work.
2. Test the change in the app and run local verification. Explain the optional AI review and the checks that block a merge. Use `file-pr` to push and open the PR, then `babysit-pr` to watch CI and reviews.
3. Open [PR #36](https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/pull/36) to show Greptile, Macroscope, SonarCloud and an agent reply. Use [PR #29](https://github.com/NachikethReddyY/ay2627s2-cicdp-nachiketh/pull/29) to trace Jira issue LQ-35 into a change.
4. Walk through lint, unit, engine, deploy-scripts and e2e. The merge gate checks that the PR is mergeable, all threads are resolved and the reviewed head is green. Squash gives each reviewed change one commit on main.
5. Show the CI Gantt and the GitHub sample. As of 2 December, GitHub listed 334 successful PR runs. The latest 30 successful PR runs, dated 23–26 November, averaged 4m 53s from run start to the final successful update. The example production run took 10m 5s.
6. Select **Open deployment run** to show the completed production pipeline.

## Act 7 — Quality assurance

Explain prediction before reveal, server-side answers, mastery bounds, sandbox behaviour and browser checks. Mention how recurring defects become regression tests. The coverage chart uses commit `549961d` and shows the configured floors for each package.

## Act 8 — Learning and evaluation

Keep the independent research and prototype examples. End with what I would do earlier, what I would test at the system boundaries and why the next evaluation needs real learners. Advance to **Thank you.**, then **Questions?**.
