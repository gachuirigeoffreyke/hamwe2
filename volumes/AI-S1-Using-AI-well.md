# AI-S1 · Using AI well

**AI Engineering Playbook · Stage 1 · Using AI well**

| Field | Value |
|---|---|
| Version / date | 0.1 · 11 Dec 2026 (batch 1: L00 and R01–R03, built into HAMWE 2 0.17) |
| Replaces | AI.F01 (with R01 and R03), AI.P01 (with R04 and R05), AI.P02 (with R06 and R07) and AI.F02 (with R08). Their ids stay, marked replaced |
| Prerequisites | Software's lesson zero. R02 uses Software R04 (environment variables), R06 (apt) and R07 (processes and ports) |
| Hour budget | Lesson zero 0.5 h · R01 2 h · R02 2 h · R03 2 h (R04 on arrive in later batches) · about 34 h for the stage |
| AI | Two kinds here. The model in a Try it is the thing you study: run it as much as you like. Ask AI, the outside tutor, keeps lesson zero's rules |
| Pace | Mondays and Thursdays, 2 hours each, from Mon 4 Jan 2027 |

## 0. About this volume

### 0.1 Why this volume exists

The old AI track was a list of topics from two roadmaps, with nothing written. This volume starts from zero and climbs in rungs, one idea at a time, on a model running on your own laptop. Stage 1 needs no code: you learn what a model is and how to get good work from it. It ends with the first piece of the AI study coach, a tested prompt pack.

The track's two projects run through it: the **study coach** in HAMWE, which grows over the first four stages, and a **Kenyan-market AI product**, picked later through Entrepreneurship's customer discovery.

### 0.2 The ramp

| Day | Rung | The one idea |
|---|---|---|
| Mon 4 Jan | L00 | How AI lessons work |
| Mon 4 Jan | R01 | What a language model does |
| Thu 7 Jan | R02 | A model on your laptop |
| Mon 11 Jan | R03 | How models are made |
| Thu 14 Jan | Outside | Karpathy, Intro to Large Language Models (1 h), then the first hour of Deep Dive into LLMs like ChatGPT |
| Mon 18 Jan | R04 | Prompts that work |
| Thu 21 Jan | R05 | Structured output |
| Mon 25 Jan | R06 | Context and cost |
| Thu 28 Jan | Outside | The rest of Deep Dive into LLMs like ChatGPT |
| Mon 1 Feb | R07 | Judging outputs |
| Thu 4 Feb | R08 | The landscape, keys and privacy |
| Mon 8 Feb | R09 | Using AI to learn and work |
| Thu 11 Feb | Outside | Angela Yu, Succeed in the Age of AI: episodes 2, 3, 5 and 7 |
| Mon 15 and Thu 18 Feb | PR1 | The coach's prompt pack, alone |
| Mon 22 Feb | Outside | Karpathy, How I use LLMs |
| Thu 25 Feb | Outside | Anthropic Academy, AI Fluency: Framework & Foundations |
| Mon 1 Mar | Check | The Stage 1 check |

Outside material is dated practice inside the same 4 hours a week, always after the rung it backs up.

### 0.3 The batches so far

**Batch 1 (Mon 4 – Thu 14 Jan).** Built into HAMWE 2 0.17.

| Day | Do |
|---|---|
| Mon 4 Jan | Lesson zero · R01 why, parts 1–4, Break it to the end check |
| Thu 7 Jan | R02, all of it (Ollama is installed in part 1) |
| Mon 11 Jan | R03, all of it |
| Thu 14 Jan | Outside: Karpathy's two talks |

R04 to R06 arrive in batch 2, by Sun 17 Jan.

### 0.4 How it works in HAMWE

AI lessons use the lesson player you know from Software and Structural. Two things are new:

- **Try its that run.** Some Try its hold a prompt with a **Run** button. It runs on the model on your laptop (from R02) and shows the answer, the tokens and the time. R01's Try its run a small next-word model that HAMWE builds from your own volumes, so they work before anything is installed.
- **The Prompt lab.** In Split, the pane beside the lesson has two tabs: **Notebook** and **Prompt lab**. **Open in Prompt lab** under a Try it copies its prompt there, where you keep versions and run them side by side. The lab is also a section of the AI app, with **Models**, where the laptop's model and an optional API key are set up.

## [S1.L00] How AI lessons work

**Time:** 30 min. **AI:** not needed.
**Practice:** the Prompt lab and the next-word model in HAMWE.

This is short. You've done Software's lesson zero, so the lesson shape, the hint ladder and "needed help" are the same here. This one covers what's different in AI: the model you study, the two projects, the tools, and one rule about coding agents.

### Part 1 · The model is the subject (10 min)

**The idea.** In Software, the shell is what you practise on. Here a language model is. When a Try it says **Run**, the model writes an answer, and your job is to predict it first, then read it critically. You can run a model as often as you like: on your laptop it costs nothing.

Ask AI, the outside tutor from lesson zero, is a different thing. It keeps lesson zero's rules: explain while reading, quiz after a part, never paste a Try it in to have it done. In Do it cold, the explain-back and the end check, there's no AI of either kind.

**Try it.** A Try it asks: "Run this prompt and say what the model gets wrong." You run it, and the answer looks fine to you. Which of these is the right next step: ask Ask AI whether it's right; mark it done; or check one claim in the answer against the lesson?

<details><summary>Answer</summary>

Check one claim against the lesson. The model is the thing under study, so judging it is the exercise. Asking another AI to judge it hands the exercise away, and marking it done skips it.
</details>

### Part 2 · The two projects (5 min)

**The idea.** Every stage ends with a piece of one of two projects, done alone.

- **The study coach.** It quizzes you on a lesson, grades your explain-backs against a rubric, and answers from your own notes and volumes, on your laptop. Stage 1 builds its prompts; Stage 2 its first Python version; Stage 4 puts it inside HAMWE, beside Today.
- **A Kenyan-market AI product.** Entrepreneurship's customer discovery picks it. Stage 5 builds its AI core; Stage 6 builds the whole product by directing coding agents.

### Part 3 · The tools (10 min)

**The idea.** The AI app has tools of its own, each arriving before the rung that first needs it.

| Tool | What it's for | Arrives |
|---|---|---|
| The next-word model | A tiny model HAMWE builds from your volumes, to see prediction and sampling | R01, now |
| Models | Ollama on your laptop, its models, and an optional API key with a monthly cap | R02 |
| Prompt lab | A prompt in versions, run side by side, with your verdict | R02, then every rung |
| Eval board | Test cases and checks, run across versions | R07 |
| Training runs | A small model's settings, loss curve and samples | Stage 3 |
| Coach | The study coach inside HAMWE | Stage 4 |
| Spec desk | Specs and tasks for coding agents | Stage 6 |

**Try it.** You want to compare two wordings of the same prompt on the same lesson part. Which tool, and why that one rather than a Try it's Run button?

<details><summary>Answer</summary>

The Prompt lab. It keeps both versions, runs them on the same material and puts the answers side by side with your verdict. A Try it's Run button runs one prompt at a time and keeps only its last few answers.
</details>

### Part 4 · One rule about coding agents (5 min)

**The idea.** Coding agents, AI that writes and changes code for you, wait until Software's partner step, about July 2027, and until the gate: two apps built and shipped by you. Directing them is the last stage of this track. Until then, every line of code in your projects is yours. AI can explain code; it doesn't write it.

### Self-check quiz S1.Q00

1. In an AI lesson, what is the model in a Try it: a helper or the subject?
2. What are the two projects, and which stage builds the study coach's first Python version?
3. Where do you compare two versions of a prompt?
4. When may a coding agent write code in your projects?
5. Can you use Ask AI during Do it cold?

**Done when:** every part is read; S1.Q00 ≥ 80%.

---

## [S1.R01] What a language model does

**Time:** about 2 h in one sitting. **AI:** explains only.
**Practice:** the Prompt lab and the next-word model in HAMWE.

### Why this lesson (5 min)

Everything else in this track rests on one fact: a language model writes text by predicting the next small piece of it, again and again. Once you see that, the rest makes sense: why it is fluent, why it can be fluently wrong, why the same question gives different answers, and why longer prompts cost more. You'll see it on a model you can read end to end, built from your own volumes.

### Part 1 · Text becomes tokens (20 min)

**The idea.** A model doesn't read letters or whole words. Its **tokenizer** first cuts text into **tokens**: common words are one token, rarer words are cut into pieces, and spaces and punctuation travel with them. "the" is one token; "unbelievably" might be "un", "believ", "ably". Each model has a fixed list of tokens it knows, its **vocabulary**, usually tens of thousands to a couple of hundred thousand of them.

Tokens are the unit of everything: how much text fits in one go, how long an answer takes, and what an API charges. A rule of thumb for English: **one token is about three quarters of a word**, so 100 tokens is about 75 words, and 1,000 words is about 1,300 tokens. Swahili and Sheng usually take more tokens per word, because tokenizers are built mostly from English text.

**Worked example.** A Structural lesson part has 900 words. About how many tokens is it?

900 words ÷ 0.75 words per token = **1,200 tokens**. A model reading it, plus a one-line question, uses about 1,200 tokens before it writes anything.

**Try it.** Your study coach will send one whole lesson, about 6,000 words, with every question. About how many tokens is that?

<details><summary>Hint 1</summary>

Words ÷ 0.75 gives tokens.
</details>

<details><summary>Answer</summary>

6,000 ÷ 0.75 = **8,000 tokens**. That's a lot for a small model on a laptop, which is why R06 teaches sending only the part that's needed.
</details>

### Part 2 · Predicting the next token (30 min)

**The idea.** A language model is a function: give it the text so far, and it gives back a **probability for every token in its vocabulary**, the chance that token comes next. Then one token is picked, added to the text, and the whole thing runs again. A 200-word answer is about 270 of these steps.

You can build the simplest version by counting. Read a lot of text, and for each word, count which words come straight after it. Divide each count by the total, and you have probabilities. HAMWE does exactly that with your volumes: the table below a Try it shows, for one word, every word that followed it and how often.

**Worked example.** In the Structural volume, the word "load" is followed by another word 258 times (in Dec 2026). "on" comes 29 times, so its chance is 29 ÷ 258 = **11%**: "load on the beam". "path" comes 10 times, 4%: "load path".

**Try it.** Before you press anything: in the Structural volume, which word do you think most often comes after "the"? Write it down, then show the next words.

```nextword
start: the
from: STR-S1
```

<details><summary>Hint 1</summary>

Think of what the Structural lessons talk about most: "the ___ carries…", "the ___ checker".
</details>

<details><summary>Answer</summary>

The table's top row is the answer. In Dec 2026 it was **beam**, 71 times out of 1,953, about 3.6%. Notice how small even the top chance is: hundreds of different words follow "the", which is why picking needs care (part 3).
</details>

**Try it.** Now pick a word of your own from the Software volume, say "the", "file" or "git", and look at its table. Which of its next words surprised you, and why might it be there?

```nextword
start: file
from: FSE-C00
```

<details><summary>Answer</summary>

There's no single right answer: the point is that every row comes from a real sentence in your volume. A surprising next word usually comes from a code example or a table that the counting can't tell apart from prose.
</details>

### Part 3 · Picking the next word: temperature (25 min)

**The idea.** The model gives probabilities; something still has to pick. Always taking the top token is called **greedy**, and it tends to loop: the same likely phrase comes round again and again. So the pick is usually **sampled**: a weighted draw, like a raffle where a 40% token holds 40% of the tickets.

**Temperature** reshapes the raffle before the draw. Each chance is raised to the power 1 ÷ T, then the chances are shared out again so they add up to 100%.

- **Low temperature (0.1 to 0.3):** the top token takes almost every ticket. Answers are steady and repeat.
- **1.0:** the chances as the model gave them.
- **High temperature (1.5 and up):** the tickets spread out. Answers vary, then wander, then make no sense.

**Worked example.** After "load", suppose only four words could follow: "on" 29, "path" 10, "at" 12, "is" 8 (59 in all). At T = 1, "on" has 29 ÷ 59 = 49%. At T = 0.5, each count is squared first: 841, 100, 144 and 64, total 1,149, so "on" has 841 ÷ 1,149 = **73%**. Lower temperature, a surer pick.

**Try it.** Set the temperature to 0.1 and write 20 words from "the", three times. Predict first: will the three come out the same, and will they make sense?

```nextword
start: the
from: STR-S1
temperature: 0.1
```

<details><summary>Answer</summary>

They come out almost the same every time, and they loop: in Dec 2026 it gave "the beam. 0 m. 0 m. 0 m." Greedy-like picking finds the likeliest path, and the likeliest path goes round in circles. A counting model that looks back only one word can't tell it's repeating itself.
</details>

**Try it.** Now set it to 1.5 and write three times. Predict: more varied or less? More sensible or less?

```nextword
start: the
from: STR-S1
temperature: 1.5
```

<details><summary>Answer</summary>

Much more varied, and less sensible: rare next words get a real share of the tickets, so the text wanders ("the beam carries a length added so its one roller…"). Between the two is where a real model is usually run: about 0.2 to 0.4 for facts and checks, 0.7 to 1.0 for ideas and drafts.
</details>

### Part 4 · From counting to a real model (20 min)

**The idea.** Your counting model looks back one word. A real language model is the same loop, predict, pick, append, with three big differences:

1. **It looks back much further.** Everything in its **context window**, often thousands to hundreds of thousands of tokens, shapes each prediction. "The beam carries a load of 4 kN at…" can be finished with "midspan" because the whole sentence counts, not just "at".
2. **It learns patterns, not just counts.** A neural network with billions of numbers, its **parameters** or **weights**, is trained so that its predictions match a vast amount of text (R03). It can finish sentences it has never seen.
3. **It is tuned to answer.** Extra training turns "continue this text" into "answer this question" (R03).

What it is **not**: it doesn't look facts up, and it has no list of true statements. It writes the most likely-looking text. Most of the time likely text is right; when it isn't, the wrong answer looks just as fluent. That's called a **hallucination**, and R07 is about catching it.

**Try it.** A friend says: "ChatGPT told me the bearing length, so it must have found it in a code book." In your own words, what really happened, and what should your friend do?

<details><summary>Hint 1</summary>

Part 4's last paragraph: does a model look things up?
</details>

<details><summary>Answer</summary>

The model wrote the most likely-looking text for that question. It may match a code book, or it may be a fluent guess. It didn't consult one (unless the app ran a search and showed its sources). Your friend should check the figure in the code itself.
</details>

### Break it (15 min)

Each statement below is about how models work. Say what's wrong with it, then open the check.

1. "Tokens and words are the same thing, so a 1,000-word prompt is 1,000 tokens."

<details><summary>Check 1</summary>

A token is often a piece of a word. In English 1,000 words is about 1,300 tokens; in Swahili, usually more.
</details>

2. "At temperature 0 the model is never wrong."

<details><summary>Check 2</summary>

Temperature 0 makes it pick the likeliest token every time, so it's steady, not right. A likely-but-wrong answer comes out the same way every time.
</details>

3. "The model knows it's making something up, it just doesn't say."

<details><summary>Check 3</summary>

There's no separate store of facts to compare against. It produces likely text; a made-up figure and a true one are produced the same way.
</details>

4. "My counting model wrote nonsense at temperature 1.5, so temperature 1.5 is broken."

<details><summary>Check 4</summary>

It's doing its job: high temperature gives rare words a bigger share. Nonsense at 1.5 is the expected result, especially for a model that looks back only one word.
</details>

5. "The top next word after 'the' is only 3.6% likely, so the model is unsure and should stop."

<details><summary>Check 5</summary>

A low top chance just means many words can follow "the". Prediction works one token at a time; a low chance for one step says little about the answer as a whole.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

| | |
|---|---|
| Token | a piece of text the model reads and writes; in English about 0.75 of a word |
| Vocabulary | the fixed list of tokens a model knows |
| Next-token prediction | text so far in, a probability for every token out |
| The loop | predict, pick, append, repeat |
| Greedy | always the top token: steady, and prone to loops |
| Temperature | reshapes the chances before the pick: low is steady, high is varied |
| Context window | how much text the model looks back over |
| Parameters (weights) | the learned numbers inside the model |
| Hallucination | fluent text that's wrong, made the same way as right text |

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself.

1. About how many tokens is a 2,400-word English document?
2. After "steel", a volume has: "beam" 18 times, "section" 12, "is" 6. What's the chance of "section" at temperature 1?
3. Explain, in two sentences, why a model at temperature 0 can still be wrong.

<details><summary>What you should have</summary>

1. 2,400 ÷ 0.75 = **3,200 tokens**.
2. 12 ÷ 36 = **33%**.
3. Temperature 0 picks the likeliest token every time, so the answer is steady. Likely isn't the same as true, so a likely-looking wrong answer comes out every time.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. It comes back in three days with new numbers.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How does a language model write an answer, and what does temperature change?"* Then note in the pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** About how many tokens are a 450-word email and a 12,000-word volume?
- **Part 2.** After "truss", a volume has "members" 9, "is" 6, "carries" 5. What's the chance of each?
- **Part 3.** For the counts in part 2, find the chance of "members" at temperature 0.5.
- **Part 4.** Explain to someone who has never used AI why a chatbot can give a confident wrong answer.

### Self-check quiz S1.Q01

1. What is a token?
2. Roughly how many tokens are 300 English words?
3. Why do Swahili texts usually take more tokens per word than English?
4. What does a language model give back at each step?
5. Name the three steps of the loop that writes an answer.
6. What is greedy picking, and what does it tend to do?
7. What does a low temperature do to the chances?
8. Which temperature suits checking facts, 0.3 or 1.2?
9. What is a context window?
10. Why can a model's wrong answer sound as sure as a right one?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; S1.Q01 ≥ 80%.

**Then, outside:** Karpathy's *Intro to Large Language Models* and the first hour of *Deep Dive into LLMs like ChatGPT*, on Thu 14 Jan, after R03.

---

## [S1.R02] A model on your laptop

**Time:** about 2 h in one sitting. **AI:** explains only.
**Practice:** the Prompt lab and the next-word model in HAMWE, and the terminal on your laptop.

### Why this lesson (5 min)

From here on, Try its run on a real model, and it's yours: it runs on your laptop, offline, free, and nothing you type leaves the machine. Setting it up uses three Software rungs at once: apt and installing software (R06), processes and ports (R07), and environment variables (R04). By the end, HAMWE's Models page shows a green dot.

### Part 1 · Install Ollama (25 min)

**The idea.** **Ollama** is a program that downloads open models and runs them. It runs as a **service**: a process that starts with the laptop and waits for requests on a **port**, 11434, on **localhost**, which means "this machine only".

Its installer is a script you download and run. A habit worth keeping: read a script before you run it as root.

```bash
curl -fsSL https://ollama.com/install.sh -o ollama-install.sh
less ollama-install.sh
sh ollama-install.sh
```

The script installs the `ollama` program and a systemd service called `ollama`. Then check it:

```bash
ollama --version
systemctl status ollama
```

`systemctl status` should say **active (running)**. Press `q` to leave it.

**Try it.** On your laptop, find out which process is listening on port 11434. Predict first: which program, and on which address?

<details><summary>Hint 1</summary>

Software R07: `ss -ltnp` lists listening ports with their processes. Add `| grep 11434`.
</details>

<details><summary>Answer</summary>

`ss -ltnp | grep 11434` shows `ollama` listening on **127.0.0.1:11434**: localhost only, so nothing else on your network can reach it. (Without sudo, the process name may be hidden; `sudo ss -ltnp | grep 11434` shows it.)
</details>

### Part 2 · Pull a model, and what its size means (30 min)

**The idea.** A model is a file of **weights**, the numbers learned in training. Its size comes from two things:

- **Parameters:** how many weights. "4B" means about 4 billion.
- **Quantisation:** how many bits each weight is stored in. Training uses 16 bits; laptops use about **4 bits**, which shrinks the file to a quarter with a small loss in quality. Names like `Q4_K_M` mean "about 4-bit".

So the rough size is **parameters × bits ÷ 8** bytes. A 4B model at 4 bits is about 4 × 4 ÷ 8 = 2 GB of weights, and the file is somewhat bigger, because some parts are kept at higher precision. To run, the model needs about its file size in memory, plus room for the text it's working on.

Your laptop has 30 GiB of memory and a small graphics card (2 GB), so models of about 3–8B run on the processor, at a few to about ten tokens a second. Bigger models run, slowly.

Pull two models: a 4B one for lessons, and a smaller one to compare against in PR1.

```bash
ollama pull qwen3.5:4b
ollama pull llama3.2:3b
ollama list
```

`qwen3.5:4b` is about 3.4 GB and `llama3.2:3b` about 2 GB. If ollama.com/library lists a newer version of either, use it: the lessons work with any model of about this size.

**Try it.** About how big is the weights file of an 8B model at 4 bits? And the same model at 16 bits?

<details><summary>Hint 1</summary>

Parameters × bits ÷ 8 = bytes. 8 billion × 4 ÷ 8.
</details>

<details><summary>Answer</summary>

8B × 4 ÷ 8 = **4 GB** at 4 bits; 8B × 16 ÷ 8 = **16 GB** at 16 bits. The 4-bit one fits your laptop's memory easily; the 16-bit one fits, but runs four times as much data through the processor for every token, so it's far slower.
</details>

**Try it.** Talk to it in the terminal once:

```bash
ollama run qwen3.5:4b "In one sentence: what is a purlin?"
```

Then, while it's still loaded, run `ollama ps`. Predict: what does `ollama ps` show, and for how long?

<details><summary>Answer</summary>

`ollama ps` lists the loaded model, its size in memory and **UNTIL**: Ollama keeps a model loaded for a few minutes after its last use, then unloads it to free the memory. The first run after that is slower, because the file is read in again.
</details>

### Part 3 · Let HAMWE reach it (25 min)

**The idea.** HAMWE is a web page, and browsers guard what a page can reach. Two guards stand between HAMWE and Ollama:

1. **Ollama's own list of allowed pages.** It answers only web pages whose address, their **origin**, it has been told to trust. You add HAMWE's origin with an environment variable, `OLLAMA_ORIGINS`, set on the service (Software R04: a variable a program reads when it starts).
2. **Chrome's local-network question.** From Chrome 142, a page on the internet that tries to reach your own machine makes Chrome ask you first. You answer once.

Open **AI › Models** in HAMWE. Step 2 shows the exact line with HAMWE's own address. In a terminal:

```bash
sudo systemctl edit ollama.service
```

An editor opens with two comment lines near the top: "Anything between here and the comment below…" and "Edits below this comment will be discarded". Between them, add the two lines Models shows you:

```
[Service]
Environment="OLLAMA_ORIGINS=https://your-address-from-Models"
```

Save and close, then restart the service so it reads the new variable:

```bash
sudo systemctl daemon-reload
sudo systemctl restart ollama
```

Back in Models, press **Check again**, and choose **Allow** when Chrome asks. Step 1 to step 4 turn green, with your two models listed.

One warning, on the same page: Ollama has **no password**. Leave it on localhost. Never set `OLLAMA_HOST=0.0.0.0`, which would let anyone on your network use it.

**Try it.** In Models, press **Test** on both models. Predict first: which one is faster, and by about how much?

<details><summary>Answer</summary>

The 3B model is faster, roughly in proportion to its size: it has fewer weights to run through for every token. Write down both speeds: they set what you can expect from Try its on this laptop. (Your numbers depend on what else the laptop is doing.)
</details>

### Part 4 · First runs (25 min)

**The idea.** A Try it with a prompt runs on the model chosen in Models. Under it you see the answer as it's written, then three numbers: **tokens in** (your prompt), **tokens out** (the answer) and the **time**. Tokens out ÷ time is the speed you tested.

**Try it.** Predict what the model will say, in a sentence. Then run it.

```prompt
temperature: 0.3
max: 120
---
In two sentences, what does a purlin do in a steel roof?
```

<details><summary>Answer</summary>

Something like: purlins are horizontal members that span between the rafters or trusses and carry the roof sheets, passing the roof's load to the frame. Check it against Structural R01, part 3, where purlins carry 1.35 m strips of the carport roof. If the model said something else, that's your first hallucination: note it.
</details>

**Try it.** Run the same prompt three times at temperature 1.0 (change the number beside Run). Predict: how different will the three answers be?

```prompt
temperature: 1.0
max: 120
---
In two sentences, what does a purlin do in a steel roof?
```

<details><summary>Answer</summary>

Different wording each time, mostly the same meaning. Each token is a weighted draw, so the path through the words changes. If one of the three says something wrong and the others don't, that's a clue the wrong one was an unlikely pick: one reason to run a factual prompt at low temperature.
</details>

**Try it.** Press **Open in Prompt lab** under the last Try it. In the lab, make version B with a system prompt: "You explain structural engineering to a student in Nairobi, in plain words." Run A and B, and say which is better and why.

<details><summary>Answer</summary>

Usually B: the system prompt sets who it's talking to, so the answer is plainer and may use local examples. Write your reason in the lab's verdict: that's the habit R04 builds on.
</details>

### Break it (15 min)

Each of these is a setup that goes wrong. Say what's wrong, then open the check.

1. Models says "No answer from localhost:11434" and `systemctl status ollama` says **inactive (dead)**.

<details><summary>Check 1</summary>

The service isn't running. `sudo systemctl start ollama` starts it; `sudo systemctl enable ollama` makes it start with the laptop.
</details>

2. Ollama is running, `curl http://localhost:11434/api/tags` works in a terminal, but HAMWE still finds nothing.

<details><summary>Check 2</summary>

HAMWE's origin isn't in `OLLAMA_ORIGINS`, or the service wasn't restarted after the edit, or Chrome's question was answered Block. Check the line in `systemctl cat ollama`, restart, and check the site's permissions beside the address.
</details>

3. You added `Environment="OLLAMA_ORIGINS=..."` but `systemctl cat ollama` doesn't show it.

<details><summary>Check 3</summary>

The editor wasn't saved, or the lines were written inside the comment block, which is thrown away. Open `sudo systemctl edit ollama.service` again and write them in the editable part at the top.
</details>

4. A Try it answers: "model 'qwen3.5:4b' not found".

<details><summary>Check 4</summary>

The model isn't pulled, or Models has a different default. `ollama list` shows what's there; pull it, or pick another default in Models.
</details>

5. A friend suggests `OLLAMA_HOST=0.0.0.0` "so the phone can use it".

<details><summary>Check 5</summary>

That opens Ollama, which has no password, to everyone on the network. On the phone, use an API key instead (R08).
</details>

### Your one-page summary (10 min)

| | |
|---|---|
| Ollama | a service that runs open models, on localhost:11434 |
| Install | download the script, read it, run it; `systemctl status ollama` |
| A model's size | parameters × bits ÷ 8 bytes, plus some |
| Quantisation | weights stored in fewer bits; 4-bit is the laptop's usual |
| `ollama pull`, `list`, `run`, `ps` | download, list, talk to, see what's loaded |
| `OLLAMA_ORIGINS` | the web pages Ollama will answer |
| Chrome's question | allow once, for HAMWE's address |
| Never | `OLLAMA_HOST=0.0.0.0`: no password |
| Tokens in, out, time | what each run costs; out ÷ time is the speed |

### Do it cold (10 min)

No notes, no AI, no scrolling back.

1. About how big is a 14B model at 4 bits?
2. Write the two commands that apply a change to a service's settings.
3. HAMWE can't find Ollama, but the terminal can. Name two likely causes.

<details><summary>What you should have</summary>

1. 14 × 4 ÷ 8 = **7 GB**, plus some.
2. `sudo systemctl daemon-reload` then `sudo systemctl restart ollama`.
3. HAMWE's origin isn't in `OLLAMA_ORIGINS` (or the service wasn't restarted), or Chrome's local-network question was blocked.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How does HAMWE get an answer from the model on my laptop, and what stops other people using it?"*

### Comeback variants

- **Part 1.** Find the process listening on port 11434, and stop and start the service.
- **Part 2.** Work out the size of a 1.5B model at 4 bits and at 8 bits.
- **Part 3.** Remove `OLLAMA_ORIGINS`, see HAMWE lose the model, and put it back.
- **Part 4.** Run a prompt of your own at temperatures 0.2 and 1.2, three times each, and describe the difference.

### Self-check quiz S1.Q02

1. What is Ollama, and where does it listen?
2. Why read an install script before running it?
3. What does "4B" mean in a model's name?
4. About how big is a 4B model's weights file at 4 bits?
5. What does quantisation trade away for the smaller size?
6. Which command shows the models you've pulled?
7. What does `OLLAMA_ORIGINS` hold?
8. Why must Ollama stay on localhost?
9. What three numbers does a Try it show after a run?
10. Why might the first run after a pause be slower?

**Done when:** Models shows a green dot and two models; every part is read; Do it cold is done in 10 minutes without help; the explain-back is done; S1.Q02 ≥ 80%.

---

## [S1.R03] How models are made

**Time:** about 2 h in one sitting. **AI:** explains only.
**Practice:** the Prompt lab and the next-word model in HAMWE.

### Why this lesson (5 min)

R01 showed what a model does; this one shows where it comes from. The path from raw text to a chat assistant explains most of what you'll meet: why a model follows instructions, why it refuses some things, why it doesn't know last week's news, and why it forgets what you told it yesterday.

### Part 1 · Pre-training: reading to predict (25 min)

**The idea.** A model starts as billions of random numbers. **Pre-training** shows it a huge amount of text, trillions of tokens from books, websites and code, one window at a time, and nudges the numbers after each prediction so the true next token gets a higher chance. Weeks on thousands of graphics cards later, the numbers hold a great deal of language and knowledge, compressed.

The result is a **base model**. It continues text: give it the start of a recipe and it writes the rest. Give it a question, and it may answer, or it may continue as if the question were part of a list of questions.

**Try it.** A base model is given only this: "Write three recall questions about trusses." Predict two things it might plausibly do instead of answering.

<details><summary>Answer</summary>

It might continue the list of tasks ("Write three recall questions about beams. Write three…"), or carry on as if it were an exam paper or a forum post, adding marks, a heading or somebody's reply. It answers only if that's the likeliest continuation. Nothing yet tells it that a question wants an answer.
</details>

### Part 2 · Turning it into an assistant (25 min)

**The idea.** Two more training steps make a chat model:

1. **Instruction tuning.** The base model is trained further on many examples of an instruction followed by a good answer. Now the likeliest continuation of a question is an answer.
2. **Learning from preferences.** People compare pairs of answers and pick the better one; the model is trained towards the kind they prefer. This gives it its manners: helpful, careful, sometimes refusing. (One version of this is called **RLHF**, reinforcement learning from human feedback.)

A chat model's text is wrapped in **roles**: a **system** message (who the model should be, and its rules), **user** messages and **assistant** messages. The app hides this wrapping; the model sees it all as one stream of tokens.

**Try it.** Run this. It's not a question, just the start of a sentence. Predict: will your chat model finish the sentence, or reply to you about it?

```prompt
temperature: 0.3
max: 80
---
The load path of a roof goes from the sheets to the
```

<details><summary>Answer</summary>

A chat model usually treats it as a request and replies: it finishes the sentence and often explains it, or asks what you want. A base model would just carry on the sentence. Instruction tuning is what changed it.
</details>

**Try it.** Now give it a system message that changes who it is, and predict how the answer changes.

```prompt
system: You are a site foreman in Nairobi. You answer in one short sentence, in plain words.
temperature: 0.3
max: 80
---
What does a purlin do?
```

<details><summary>Answer</summary>

Shorter and plainer than without the system message, perhaps with a site flavour. The system message is just more text at the start of the stream, but tuning taught the model to give it weight.
</details>

### Part 3 · What it knows, and when it stopped (20 min)

**The idea.** A model knows only what was in its training text, up to a date called its **knowledge cutoff**. It doesn't read the news, and it doesn't learn from your chats: when a run ends, nothing is kept in the model. A chat app seems to remember because it sends the earlier messages again with each new one.

**Try it.** Predict what your laptop's model will say, then run it.

```prompt
temperature: 0.2
max: 120
---
What is today's date, and what is the latest version of Ollama?
```

<details><summary>Answer</summary>

It can't know either. It may say so, or it may give a date and version from its training time, said with confidence. Nothing on your laptop tells it the date: a model only knows what's in its weights and its prompt. To give it today's date, put the date in the prompt.
</details>

### Part 4 · Training versus running, and the window (25 min)

**The idea.** **Training** changes the weights: weeks, thousands of graphics cards, millions of dollars. **Running** (called **inference**) leaves the weights alone: your laptop just multiplies numbers to predict tokens. Everything a model "learns" during a run lives in its **context window**: the system message, your prompt, any material, and the answer so far, all counted in tokens. The window has a limit. What doesn't fit is cut, or the run fails.

Ollama gives each run a window of a few thousand tokens unless told otherwise. R06 shows how to make it bigger, and what that costs.

**Worked example.** A window holds 8,192 tokens. Your prompt with a lesson part is 3,000 tokens, and you ask for up to 1,000 tokens of answer. 3,000 + 1,000 = 4,000, which fits, with room to spare.

**Try it.** A window holds 4,096 tokens. Your prompt with material is 1,800 tokens, and you ask for up to 3,000 tokens of answer. Does it fit? If not, what are your two simplest fixes?

<details><summary>Hint 1</summary>

Add the prompt and the longest answer, and compare with the window.
</details>

<details><summary>Answer</summary>

1,800 + 3,000 = **4,800 tokens**, more than 4,096, so it doesn't fit: the answer may stop early. Fixes: ask for a shorter answer (up to about 2,000 tokens), or send less material, only the part that's needed. (A third fix, a bigger window, comes in R06.)
</details>

**Try it.** Use the next-word model one last time. Set the source to all four volumes, and look up a word only the AI volume uses, such as "token". Why does the counting model "know" this word now, when it didn't before you had this volume?

```nextword
start: token
```

<details><summary>Answer</summary>

Because this volume is now part of its training text: the counting model is "trained" on whatever volumes it reads, at the moment you open it. A real model's training is fixed at its cutoff; it can't take in new text like this until it's trained again. To give it new knowledge, you put it in the prompt (R06, and Stage 4's coach).
</details>

### Break it (15 min)

1. "I told the model my name yesterday, so it knows it today."

<details><summary>Check 1</summary>

Nothing is kept in the model after a run. An app only seems to remember when it sends the earlier text again, or keeps notes it adds to the prompt.
</details>

2. "This model is from 2026, so it knows what happened in 2026."

<details><summary>Check 2</summary>

Its knowledge stops at its cutoff, which is usually months before release. Give it recent facts in the prompt.
</details>

3. "Running the model a lot on my laptop will make it smarter."

<details><summary>Check 3</summary>

Running doesn't change the weights. Only training does.
</details>

4. "A base model is just a worse chat model."

<details><summary>Check 4</summary>

It's a different tool: it continues text instead of answering. Every chat model starts as one, and base models are still used to generate text in a given style.
</details>

5. "The system message is a secret instruction the model has to obey."

<details><summary>Check 5</summary>

It's just text at the start of the stream. Training taught the model to weigh it, but a user's text can pull against it, which is why R07 and Stage 4 cover prompt injection.
</details>

### Your one-page summary (10 min)

| | |
|---|---|
| Pre-training | predict the next token over trillions of tokens; gives a base model |
| Base model | continues text |
| Instruction tuning | trains on instruction and answer pairs: now it answers |
| Preferences (RLHF) | trains towards the answers people prefer: its manners |
| Roles | system, user, assistant: all one stream of tokens to the model |
| Knowledge cutoff | the date its training text stops |
| Training vs running | training changes the weights; running only uses them |
| Context window | everything a run can see: system, prompt, material, answer |

### Do it cold (10 min)

No notes, no AI, no scrolling back.

1. Name the three steps from random numbers to a chat model.
2. Why does a chat app seem to remember your earlier messages?
3. A window holds 8,192 tokens. Prompt 5,500, answer up to 3,000. Does it fit?

<details><summary>What you should have</summary>

1. Pre-training, instruction tuning, learning from preferences.
2. It sends the earlier messages again with each new one; the model itself keeps nothing.
3. 5,500 + 3,000 = **8,500**, more than 8,192: no. Shorten the answer or the material.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How is a chat model made, and why doesn't it know about yesterday?"*

### Comeback variants

- **Part 1.** Explain what a base model does with "Dear Sir," and with "What is a truss?".
- **Part 2.** Write a system message that makes the model answer like a careful engineer, and run it.
- **Part 3.** Ask your model about something from last month, and explain its answer.
- **Part 4.** A window of 16,384 tokens; material 12,000; prompt 300; answer up to 5,000. Does it fit? Fix it.

### Self-check quiz S1.Q03

1. What does pre-training teach a model to do?
2. What does a base model do with a question?
3. What does instruction tuning add?
4. What do people do in learning from preferences?
5. Name the three roles in a chat.
6. What is a knowledge cutoff?
7. Does a model learn from your chats while you use it?
8. What's the difference between training and running?
9. What counts towards the context window?
10. A prompt and its answer don't fit the window. Name one fix.

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; S1.Q03 ≥ 80%.

**Then, outside:** Karpathy's *Intro to Large Language Models* and the first hour of *Deep Dive into LLMs like ChatGPT*, on Thu 14 Jan.

---

## Answer key

<details><summary><b>S1.Q00</b></summary>

1. The subject: you predict what it does, run it and judge it.
2. The study coach and a Kenyan-market AI product. Stage 2 builds the coach's first Python version.
3. In the Prompt lab.
4. After Software's partner step (about July 2027) and the gate: two apps built and shipped by you. Directing agents is the last stage.
5. No. Using it is recorded and counts as needed help.
</details>

<details><summary><b>S1.Q01</b></summary>

1. A piece of text the model reads and writes: a word, part of a word, or punctuation.
2. About 300 ÷ 0.75 = **400 tokens**.
3. Tokenizers are built mostly from English text, so Swahili words are cut into more pieces.
4. A probability for every token in its vocabulary: the chance each one comes next.
5. Predict, pick, append (then repeat).
6. Always taking the likeliest token. It tends to repeat itself and loop.
7. It sharpens them: the likeliest token gets an even bigger share.
8. **0.3**.
9. How much text the model looks back over when it predicts.
10. Right and wrong answers are produced the same way, as likely text; there's no separate check against facts.
</details>

<details><summary><b>S1.Q02</b></summary>

1. A service that downloads and runs open models; it listens on localhost (127.0.0.1), port 11434.
2. It runs with root's power; reading it shows what it will change.
3. About 4 billion parameters (weights).
4. About 4 × 4 ÷ 8 = **2 GB** of weights; the file is somewhat bigger.
5. A little quality, from storing each weight less precisely.
6. `ollama list`.
7. The web addresses (origins) Ollama will answer.
8. It has no password; on the network anyone could use it.
9. Tokens in, tokens out and the time.
10. Ollama unloads a model a few minutes after its last use; the first run reads the file into memory again.
</details>

<details><summary><b>S1.Q03</b></summary>

1. To predict the next token across a huge amount of text.
2. It continues the text; it may answer, or carry on as if the question were part of a document.
3. It makes the likeliest continuation of an instruction a good answer.
4. They compare answers and pick the better one; the model is trained towards their choices.
5. System, user, assistant.
6. The date its training text stops.
7. No. Running doesn't change the weights.
8. Training changes the weights; running only uses them to predict tokens.
9. The system message, the prompt and any material, and the answer as it's written.
10. Ask for a shorter answer, send less material, or (R06) use a bigger window.
</details>
