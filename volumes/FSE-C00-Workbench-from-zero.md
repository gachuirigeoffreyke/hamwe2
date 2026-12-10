# FSE-C00 · Workbench from zero

**Full-Stack Development & Engineering Playbook · Software track · Pilot**

| Field | Value |
|---|---|
| Version / date | 0.5 · 10 Dec 2026 (batch 3: R05 and R06, built into HAMWE 2 0.15) |
| Replaces | The start of C01.M01, and C01.M02–M03. The old M01 becomes the last rung of this ramp, R12 |
| Prerequisites | None. Assumes you have never used a terminal |
| Hour budget | Lesson zero 0.5 h · R01 3.5 h · R02 3 h · R03 3 h · R04 3 h · full lesson zero 1.5 h · R05 3 h · R06 2 h (R07–R12 arrive in later batches) |
| AI | Explains only. See lesson zero, part 4 |

## 0. About this volume

### 0.1 Why this volume exists

C01.M01 lost you at its first reading. That wasn't your fault. It was written for someone coming back to the work, it installed five toolchains in one lesson, and it leaned on about a dozen ideas it never taught. This volume starts from zero and climbs in rungs, one idea at a time. The old M01, including its six-fault drill, comes back at the top as the final test.

Your laptop already has everything M01 installed. Those tools are not wasted. Each rung opens one of them up and explains it.

### 0.2 The ramp

The rungs alternate with *Python from zero* (FSE-C02): a workbench rung, then a Python rung. The dates assume about 2.5 hours a day on weekdays; outside practice goes on a Saturday, a few weeks behind on purpose (spaced practice). Dates move if you go faster or slower; the order doesn't.

| Rung | The one idea | Prepares you for (old M01 drill fault) | Planned | Then, outside |
|---|---|---|---|---|
| R01 | The shell: moving around and handling files and folders by typing | Everything after it | done Mon 7 Dec | Shotts, ch. 1–4 · Sun 13 Dec. ALX "Shell, basics" · Sat 2 Jan |
| R02 | Text and pipes: reading, searching and joining commands | Reading logs and errors | Fri 11 – Mon 14 Dec | Shotts, ch. 6 · Sun 20 Dec. ALX "Shell, I/O Redirections and filters" · Sat 16 Jan |
| R03 | Who can do what: users, groups, permissions, `sudo` | Fault 4: Docker "permission denied" after `usermod` | Wed 16 Dec | Shotts, ch. 9 · Sun 20 Dec. ALX "Shell, permissions" · Sat 2 Jan |
| R04 | Where commands come from: PATH, variables, `~/.bashrc`, scripts | Fault 3 (wrong Node) and "open a new terminal" | Fri 18 Dec | Shotts, ch. 11 · Sun 27 Dec. ALX "Shell, init files, variables and expansions" · Sat 30 Jan |
| L01 | Lesson zero, full: the learning system | — | Mon 21 Dec | *Succeed in the Age of AI*, Episode 2, if bought |
| R05 | Git and GitHub, the basics | ALX's checker; everything kept from here on | Wed 23 Dec | ALX shell projects start (Sat 2 Jan) |
| R06 | Installing software: `apt`, packages, sources, versions | Why Docker comes from Docker's own source | Mon 28 Dec | Shotts, ch. 14 · Sun 3 Jan |
| R07 | Programs running: processes, signals, ports, localhost | Fault 6: port 5432 open on office Wi-Fi | Wed 30 Dec | Shotts, ch. 10 · Sun 3 Jan. ALX "Processes and signals" · Sat 13 Feb |
| R08 | Python on your machine: interpreter, packages, environments, uv | Faults 1 and 5: pip refused, wrong Python | Mon 4 – Tue 5 Jan | *100 Days of Code*, Day 15 · Sat 6 Feb |
| R09 | Editor and debugger | The debugger quick-start | Wed 6 – Thu 7 Jan | *100 Days of Code*, Day 13 · Sat 23 Jan |
| R10 | Git workflow: branches, pull requests, `gh` | — | Fri 8 – Mon 11 Jan | *100 Days of Code*, Day 70 · Sat 20 Feb |
| R11 | Containers: image, container, volume; PostgreSQL in Docker | Fault 2: PostgreSQL 18's data path | Mon 11 – Wed 13 Jan | Chama's own Compose file |
| R12 | Capstone: rebuild the workbench without help, then the old drill cold (the old C01.M01) | All six faults | Fri 15 – Tue 19 Jan | — |

Stage 1 ends with the capstone and the Stage 1 check, around Tue 19 Jan 2027. Node and fnm leave this ramp; they return with JavaScript in Stage 4. Chama runs on Django and htmx with no Node toolchain.

**About ALX's shell projects.** ALX's checker reads your answers as small script files in a GitHub repository, so the projects need scripts, permissions and Git. Git comes in R05, so ALX's shell projects start the Saturday after it (2 Jan) and then follow the rungs, as extra practice with a checker. If your ALX intranet access has ended, skip them; nothing later depends on them.

### 0.3 The batches so far

**Batch 1 (Thu 10 – Wed 16 Dec).** About 2.5 hours a day, workbench and Python rungs alternating:

| Day | Do |
|---|---|
| Thu 10 Dec | P01 Values and names (in *Python from zero*) |
| Fri 11 Dec | R02: why, parts 1–4 |
| Sat 12 Dec | Outside: *100 Days of Code*, Days 1–2 |
| Sun 13 Dec | Optional: Shotts, chapters 1–4 (R01's reference reading) |
| Mon 14 Dec | R02: parts 5–6, Break it, summary, Do it cold, end check · P02 starts |
| Tue 15 Dec | P02 Decisions |
| Wed 16 Dec | R03 Who can do what |

**Batch 2 (Thu 17 – Tue 22 Dec).** Built into HAMWE 2 0.13.

| Day | Do |
|---|---|
| Thu 17 Dec | P03 Lists and loops (in *Python from zero*) |
| Fri 18 Dec | R04 Where commands come from |
| Sat 19 Dec | Outside: *100 Days of Code*, Days 3–5 |
| Sun 20 Dec | Optional: Shotts, chapters 6 and 9. Structural's first Sunday is the same day |
| Mon 21 Dec | L01 Lesson zero, full (every track) |
| Tue 22 Dec | P04 Functions (in *Python from zero*) |

**Batch 3 (Wed 23 – Tue 29 Dec).** Built into HAMWE 2 0.15. Structural's batch 2 runs on the same days.

| Day | Do |
|---|---|
| Wed 23 Dec | R05 Git and GitHub, the basics (part 6 on the laptop needs github.com) |
| Thu 24 Dec | P05 Dictionaries, sets, tuples (in *Python from zero*) |
| Fri 25 Dec | Off |
| Sat 26 Dec | Outside: *100 Days of Code*, Days 6–8 |
| Sun 27 Dec | Optional: Shotts, chapter 11 |
| Mon 28 Dec | R06 Installing software |
| Tue 29 Dec | P06 Files and errors (in *Python from zero*) |

Batch 4 (R07, P07, R08, P08) arrives before Wed 30 Dec. Comebacks keep coming back in Today's practice three days after a part that needed help.

**From R05 on, the practice shell has Git,** with a pretend GitHub that needs no key: `push` and `clone` work against it, and its refusals are GitHub's. **From R06 on, it has apt and dpkg,** with a small copy of Ubuntu 26.04's catalogue and no internet. Both were checked line by line against the real programs: Git's output against Git itself (commit ids included, for the same name, email and time), apt's against apt's own source.

### 0.4 The pilot log (the most useful thing you'll send back)

The pilot showed the design works, so it carries on through Stage 1 in both volumes. At the foot of each part, HAMWE asks how it went:

- **Clear** opens the next part.
- **Shaky** or **Lost** first asks where: the exact sentence or command. Then Enter (or Next) opens the next part.

It notes how long each part really took by itself. After each rung, open the lesson's page and press **Copy the log to send**. It decides how the next batch is written.

### 0.5 Using it in HAMWE

The rungs come built in, in plan order, so **Start lesson** on Software's Learn opens the next one. Each part opens on its own page, with the practice shell inside the Try its, your notebook beside it (Split) and the pilot log at the foot of each part. Time spent reading is logged to the lesson by itself.

From HAMWE 2 0.11:

- **Check, not Answer.** Write your answer in the box first; then the last button reads **Check my answer**. Mark **I had it** or **I didn't**. Only "I didn't", or opening the answer before writing anything, counts as needed help.
- **Done carries the mark.** When the output didn't match your prediction word for word, Done becomes **Right**, **Partly** or **Wrong**: one tap.
- **Break it goes one fault at a time.** Marking a fault (Got it, Partly, Missed) opens the next.
- Each lesson's practice shell holds that lesson's files: R02's shell already has `~/rung2`.

From HAMWE 2 0.13, the practice shell knows R04's ideas: variables and `export`, `PATH`, `which` and `type`, aliases, `source` and `~/.bashrc`. `bash` starts a new shell inside it, which reads `~/.bashrc` as a new terminal does. R04's shell already has `~/rung4`.

---

## [C00.L00] How these lessons work (lesson zero, short version)

**Time:** 25 min. **AI:** not needed.

This is the short version, enough to run the pilot. The full version, for every track, is L01 (Mon 21 Dec).

### Part 1 · The shape of every lesson (5 min)

Every lesson has the same five steps.

1. **Why.** One screen: what this lesson lets you do, and where you'll need it.
2. **Parts, one idea each.** Each part takes 10 to 20 minutes and does four things:
   - explains the idea in plain words
   - shows a worked example, done in full in front of you
   - gives you a **Try it** exercise
   - asks you to **predict** each result before you run it
3. **Break it.** You cause each common fault on purpose, read what the computer says, and fix it.
4. **End check.** It uses only words the lesson has taught.
5. **A one-page summary** to keep. Make it yours by adding a line in your own words under each item.

A lesson is **mastered** when you can do three things without help:

- **do it**
- **explain it** in plain words
- **diagnose it**: find the fault when it goes wrong

### Part 2 · Predict, then run (5 min)

Before you press Enter on anything new, write down what you expect to see. One line in the **Predict** box is enough. It locks when you run the command. Then compare.

Being wrong is useful. The gap between what you expected and what happened is exactly what you didn't understand yet, and now you know where it is. Running commands without predicting is how C01.M01 installed everything and taught nothing.

### Part 3 · When you're stuck: the hint ladder (5 min)

Every **Try it** has up to three closed boxes: **Hint 1**, **Hint 2** and **Answer**. The rules:

- Give it two honest tries before opening Hint 1.
- Open one box at a time. Try again after each.
- Once you've written your answer, the last box becomes **Check my answer**. Open it and mark whether you had it. Hints, and a check you got right, don't count as needed help.
- If you open the answer **before** writing one, or the check shows you didn't have it, the exercise counts as **needed help**. That's fine; it is information, not failure. HAMWE records it, and three days later that part's **comeback variant** (listed at the end of the lesson) comes back in **Today's practice**, to do cold.

### Part 4 · Where AI fits (5 min)

For now there are three rules. L01, part 4, sets out the AI modes in full.

| Where you are | AI |
|---|---|
| Reading a part | **Explain this** is allowed. Ask for plain words and an everyday example. |
| After you've finished a part | **Quiz me** is good practice. |
| A Try it or Break it | Hints first. Use **Explain this** only after you've opened the Answer, to understand why it's right. Never paste the exercise in to have it done. |
| End check, Do it cold, explain-back | No AI and no notes. Ask AI stays on the screen, but using it is recorded and counts as needed help. |

AI building whole things for you (as with Chama) belongs to products, not to lessons.

### Part 5 · Keeping what you learn (5 min)

- **Retrieval beats re-reading.** Pulling an answer out of your own head makes it stick far better than reading it again. That's why the end check's questions become cards that come back on a schedule.
- **The explain-back.** At the end of a lesson, explain its idea out loud for two minutes, as if to a friend who has never seen a terminal. Wherever you stall is the part to re-read.
- **Short and often** beats long and rare. An hour a day for five days does more than five hours on Saturday.

### Self-check quiz C00.Q00

1. What do you do before pressing Enter on a command you haven't run before?
2. You opened Hint 1, Hint 2 and then the Answer. What do you record, and what happens three days later?
3. During the end check, may you use AI or your notes?
4. Name the three things you must be able to do without help before a lesson counts as mastered.
5. Why does pulling an answer from memory beat reading it again?

**Done when:** every part is read; Q00 ≥ 80%.

---

## [C00.R01] The shell: moving around your computer by typing

**Time:** about 3.5 h over four or five sittings. **AI:** explains only (lesson zero, part 4).
**You need:** your Ubuntu laptop. Nothing to install. You won't use `sudo` in this lesson.
**Practice:** the practice shell in HAMWE, then your laptop's terminal.

**Learning outcomes.** By the end, without help, you can:

1. **Say** what the terminal, the shell, a command, an option and an argument are.
2. **Find** where you are, look around, and move anywhere with absolute and relative paths.
3. **Make, copy, move, rename and delete** files and folders, and name the two commands that cannot be undone.
4. **Read** a file three ways, and get out of a file viewer.
5. **Diagnose** the seven error messages you'll meet most, from the message alone.

### Why this lesson (5 min)

Almost everything in the Software track is done by typing commands: Python, uv, Git, Docker, and Chama's server once it's live. Structural's calculations (`strlib`) run the same way, and so do AI's tools. When the shell is foggy, every lesson after it is foggy too. That's what happened at C01.M01's first reading.

After this lesson, a line like `cd ~/code/hello-fse && uv run python main.py` stops being noise. You'll know where `~/code/hello-fse` is and what `cd` does to get you there. The rest of that line comes in later rungs.

Your laptop is the lab. Several parts open up things C01.M01 left there, so you'll see what they actually were.

### Part 1 · The terminal, the shell and a command (15 min)

**The idea.** The **terminal** is a window for typing. Inside it runs the **shell**, a program that reads what you type, carries it out, and shows you the result. On Ubuntu the shell is called **bash**. Think of the terminal as a phone line and the shell as the clerk on the other end: the clerk only acts on exact instructions, and says so when it doesn't understand.

Open a terminal with **Ctrl + Alt + T**. You'll see a line like this:

```
you@laptop:~$
```

That's the **prompt**. Read it left to right:

- `you` is your user name
- `laptop` is the computer's name
- `~` is where you are standing (part 2 explains it)
- `$` means "ready for your next instruction"

A **command** is one line you type and send with Enter. It has up to three kinds of pieces, separated by spaces:

```
ls      -l       /etc
│       │        └── argument: what to work on
│       └── option: how to do it (starts with -)
└── program: what to run
```

**Worked example.** Here are three commands and what each one printed:

```
you@laptop:~$ whoami
you
you@laptop:~$ date
Mon Dec  7 06:02:11 EAT 2026
you@laptop:~$ echo Habari yako
Habari yako
```

- `whoami` prints your user name.
- `date` prints the date and time. Its layout depends on your language settings.
- `echo` prints back whatever arguments you give it. It's the simplest program there is, which makes it useful for seeing how the shell splits a line into pieces.

After each one, the prompt came back. **The prompt coming back means the command has finished.** Many commands print nothing at all when they work. Silence means success.

**Try it.** Predict each result in the Predict box, then run it.

1. `whoami`
2. `hostname`
3. `echo` followed by your own name
4. `echo one    two` (four spaces between the words). How many spaces will come out?

<details><summary>Answer to 4</summary>

`one two`, with one space. The shell splits the line at spaces into separate arguments, `one` and `two`, and `echo` prints its arguments with a single space between them. Extra spaces just separate pieces. They are never passed on. Part 5 shows why this matters when a name contains a space.
</details>

### Part 2 · Where am I? The file tree (10 min)

**The idea.** Everything on your computer is a **file**, kept in **folders**. Linux usually says **directory**, and the shell's messages always do, but it means the same thing as folder. Folders sit inside folders, and together they make an upside-down tree. The top of the tree is called **root** and is written `/`.

```
/                     root: the top
├── etc/              settings for the whole system
├── home/
│   └── you/          your home folder, written ~
│       ├── code/
│       │   └── hello-fse/    made by C01.M01, step 3
│       ├── Documents/
│       └── Downloads/
└── usr/
    └── bin/          where most programs live
```

Your **home folder**, `/home/you`, is your own space. `~` is its nickname.

The shell always stands in exactly one folder, called the **working directory**. `pwd` (print working directory) tells you which one.

A **path** is a file's address: the folder names from the top, joined by `/`. So `/home/you/code/hello-fse` means: start at root, go into `home`, then `you`, then `code`, then `hello-fse`. Notice that `/` has two jobs. On its own at the start it means root; between names it separates them.

**Worked example.** In a new terminal:

```
you@laptop:~$ pwd
/home/you
```

A new terminal always starts in your home folder. That's why the prompt shows `~`.

**Try it.**

1. Predict, then run `pwd`.
2. Using the tree above, write the full path of the folder that holds most programs.

<details><summary>Answer to 2</summary>

`/usr/bin`
</details>

### Part 3 · Looking around: `ls` (20 min)

**The idea.** `ls` lists what's in a folder. On its own, it lists the folder you're in. Give it a path and it lists that folder instead, without moving you.

Two options you'll use all the time:

- `-l` (long) gives one line per item with details. The **first letter** tells you what it is: `d` for a folder, `-` for a file. The **name** comes last. You'll learn the letters in between in R03.
- `-a` (all) also shows **hidden** items, whose names start with a dot. Tools keep their settings in these "dotfiles" and dot-folders: `.bashrc` holds the shell's settings, `.local` holds programs installed just for you.

You can join options: `ls -la` means `-l` and `-a` together.

In `ls -a` you'll always see two odd names: `.` means **this folder**, and `..` means **the folder above it**.

**Worked example 1.** Where C01.M01 put uv:

```
you@laptop:~$ ls ~/.local/bin
env  env.fish  pre-commit  uv  uvx
```

Step 3 of C01.M01 ran uv's installer, which put these here:
- `uv` and `uvx` are uv itself.
- `pre-commit` arrived with `uv tool install pre-commit`.
- The two `env` files are small helpers the installer wrote.

Yours may differ a little. R04 explains how typing `uv` anywhere finds this hidden folder.

**Worked example 2.** A command is just a program file:

```
you@laptop:~$ ls -l /usr/bin/ls
-rwxr-xr-x 1 root root 142312 Aug 25 15:09 /usr/bin/ls
```

The line starts with `-`, so it's a file (your size and date will differ). The `ls` you've been typing is this file, which lives in `/usr/bin`. When you type `ls`, the shell finds this file and runs it.

**Try it.** Predict before each one.

1. `ls /`. Which names do you recognise from the tree in part 2?
2. `ls -l ~`. Which items are folders? (Look at the first letter.)
3. `ls -a ~`. Find `.bashrc`.
4. `ls -a ~/code/hello-fse`. Write down every name that starts with a dot. Each one is a file or folder a tool wrote when you ran C01.M01. You'll meet `.python-version` in part 6, and `.venv` and `.git` in later rungs.

<details><summary>Hint 1 for 2</summary>

Each line of `ls -l` is one item. Look only at the very first character of the line.
</details>

<details><summary>Answer to 2</summary>

Every line that starts with `d` is a folder (for example `Documents`, `Downloads`, `code`). Lines starting with `-` are files. The first line, `total …`, is a size summary, not an item.
</details>

### Part 4 · Moving: `cd` and paths (20 min)

**The idea.** `cd` (change directory) moves you to another folder. It prints nothing; the prompt changes to show where you now are.

There are two ways to write the place you're going:

- An **absolute path** starts at the top: `/` or `~`. It works the same from anywhere. Example: `cd /usr/bin`
- A **relative path** starts from where you are standing. Example: from `~`, `cd code` goes into `~/code`

Four shortcuts:

| Type | Goes to |
|---|---|
| `cd ..` | the folder above |
| `cd` or `cd ~` | home |
| `cd -` | back to where you just were (it prints that place) |
| `cd ../..` | up two folders |

**Tab completion.** Type the first few letters of a name and press **Tab**: the shell finishes it. If nothing happens, press Tab twice to see the choices. Tab saves you from typos, which part 7 shows are the most common cause of errors.

**Worked example.** Watch the prompt change:

```
you@laptop:~$ cd code
you@laptop:~/code$ cd hello-fse
you@laptop:~/code/hello-fse$ pwd
/home/you/code/hello-fse
you@laptop:~/code/hello-fse$ cd ..
you@laptop:~/code$ cd /etc
you@laptop:/etc$ cd -
/home/you/code
you@laptop:~/code$ cd
you@laptop:~$
```

**Try it.**

1. From home, reach `/usr/bin` in one command. Then come back home three different ways.
2. You're in `~/code/hello-fse`. Write one `cd` command, with a **relative** path, that takes you to `~/Documents`. Predict the prompt you'll see, then run it.

<details><summary>Hint 1 for 2</summary>

How many folders up do you have to climb before you can step down into `Documents`?
</details>

<details><summary>Hint 2 for 2</summary>

Each `..` climbs one level. From `hello-fse`, one `..` reaches `code`, and a second reaches your home folder.
</details>

<details><summary>Answer to 2</summary>

`cd ../../Documents`. The prompt becomes `you@laptop:~/Documents$`. (`cd ~/Documents` also works, but it's absolute, because it starts at `~`.)
</details>

### Part 5 · Making, copying, moving and deleting (25 min)

**The idea.** Six commands, each doing one job:

| Command | Job |
|---|---|
| `mkdir name` | make a folder. `mkdir -p a/b/c` makes the whole chain at once |
| `touch name` | make an empty file |
| `cp from to` | copy a file. Copying a folder needs `cp -r` |
| `mv from to` | move a file or folder. **Renaming is moving** to a new name in the same place |
| `rm name` | delete a file. `rm -r name` deletes a folder and everything in it |
| `rmdir name` | delete a folder, only if it's empty |

**Three warnings:**

- **`rm` is final.** There is no recycle bin.
- **`cp` and `mv` replace silently.** If something with the target name already exists, it's replaced without a word. Add `-i` and they ask first.
- **A space splits a name.** `mkdir my notes` makes two folders, `my` and `notes`. Either quote the name (`mkdir "my notes"`) or avoid spaces (`my-notes`). Most developers avoid spaces.

**Worked example.** Build a practice tree, one command at a time. `tree` draws the result (C01.M01 step 2 installed it):

```
you@laptop:~$ mkdir rung1
you@laptop:~$ cd rung1
you@laptop:~/rung1$ mkdir -p chama/loans notes
you@laptop:~/rung1$ touch chama/members.txt chama/loans/rates.txt notes/day1.txt
you@laptop:~/rung1$ tree
.
├── chama
│   ├── loans
│   │   └── rates.txt
│   └── members.txt
└── notes
    └── day1.txt
```

`tree` also prints a line counting folders and files. Versions differ on whether the top folder counts, so ignore that line.

Now copy, move, rename and delete. Predict the tree after each line:

```
you@laptop:~/rung1$ cp notes/day1.txt notes/day2.txt
you@laptop:~/rung1$ mv notes/day2.txt chama/
you@laptop:~/rung1$ mv chama/day2.txt chama/minutes.txt
you@laptop:~/rung1$ tree
.
├── chama
│   ├── loans
│   │   └── rates.txt
│   ├── members.txt
│   └── minutes.txt
└── notes
    └── day1.txt
you@laptop:~/rung1$ rm chama/minutes.txt
```

Line by line:
1. `cp` made a second copy of `day1.txt`, called `day2.txt`.
2. `mv` moved `day2.txt` into `chama`. A folder as the target means "put it in there, same name".
3. `mv` renamed it to `minutes.txt`: same folder, new name.
4. `rm` deleted it.

**Try it.** Inside `~/rung1`, build this, then check it with `tree practice`:

```
practice
├── fse
│   └── c00
│       └── r01.txt
└── str
    └── v01.txt
```

Then, in this order:
1. Rename `v01.txt` to `statics.txt`.
2. Copy `r01.txt` into `str`.
3. Delete the whole `fse` folder.

Predict the final tree before you run `tree practice`.

<details><summary>Hint 1</summary>

`mkdir -p` can make `practice/fse/c00` and `practice/str` in one command: give it both paths.
</details>

<details><summary>Hint 2</summary>

Renaming is `mv old new`. Deleting a folder that has things inside needs `rm -r`.
</details>

<details><summary>Answer</summary>

```
mkdir -p practice/fse/c00 practice/str
touch practice/fse/c00/r01.txt practice/str/v01.txt
mv practice/str/v01.txt practice/str/statics.txt
cp practice/fse/c00/r01.txt practice/str/
rm -r practice/fse
tree practice
```

```
practice
└── str
    ├── r01.txt
    └── statics.txt
```
</details>

### Part 6 · Reading files (20 min)

**The idea.** There are four ways to read a file, each for a different size or need:

| Command | Use it for |
|---|---|
| `cat file` | short files. Prints the whole thing at once |
| `less file` | long files. Opens a viewer you scroll through |
| `head -n 5 file` | the first 5 lines |
| `tail -n 5 file` | the last 5 lines |

Without `-n`, `head` and `tail` show 10 lines.

**Inside `less`:**

- the arrow keys and Space move through the file
- `/word` then Enter searches for `word`; `n` jumps to the next match
- **`q` quits**
- `(END)` at the bottom means you've reached the end of the file

An empty file prints nothing at all, and that's still success.

**Worked example 1.** Which Ubuntu is this?

```
you@laptop:~$ cat /etc/os-release
PRETTY_NAME="Ubuntu 26.04 LTS"
NAME="Ubuntu"
VERSION_ID="26.04"
…
```

(Your lines may differ slightly, for example a point release.)

**Worked example 2.** One of the mystery files from C01.M01:

```
you@laptop:~$ cat ~/code/hello-fse/.python-version
3.14
```

That's the whole file: one line. When `uv run` works in this folder, it reads this line to decide which Python to use. That's why the old drill's fault 5 (the wrong Python) starts with "check `.python-version`". R08 picks this up.

**Try it.** Predict first.

1. `tail -n 5 ~/.bashrc`. The last lines of this file are often ones that installers added. Do you see anything mentioning `fnm` or `.local/bin`?
2. `less ~/.bashrc`, then type `/fnm` and Enter. Find the line C01.M01 step 4 talked about. Press `q` to leave. **Don't change this file yet**; R04 explains every line.
3. `head -n 3 /etc/passwd`. This is the list of user accounts on the machine. Each line is one account, with its details separated by `:`. R03 uses it.

<details><summary>Answer to 2</summary>

You'll find a short block starting `# fnm`, which fnm's installer added. Inside it is a line that runs `fnm env`. The installer writes it as `eval "$(fnm env --shell bash)"`. C01.M01 wanted it to read `eval "$(fnm env --use-on-cd --shell bash)"`.

Which one do you have? Write it in your Pilot log. If `--use-on-cd` is missing, you've just found the cause of the old drill's fault 3 (`node -v` not matching `.node-version`) by reading a file. R04 explains it and fixes it properly. Don't change anything now.
</details>

### Part 7 · Help, and reading the shell's complaints (15 min)

**The idea.** You'll never remember every option, and you don't need to. You need to know where to look and how to read an error.

**Getting help:**

- `man ls` opens the manual page for `ls` in the same viewer as `less`. The same keys work, so `/` searches and `q` quits.
- `ls --help` prints a shorter summary straight into the terminal. Scroll up to see its top.

**Four keys that save time:**

| Key | Does |
|---|---|
| **Up arrow** | brings back earlier commands, to edit and run again |
| **Tab** | completes names (part 4) |
| **Ctrl + C** | stops a running command |
| **Ctrl + L** (or `clear`) | clears the screen |

In the terminal, **Ctrl + C does not copy**. Use **Ctrl + Shift + C** to copy and **Ctrl + Shift + V** to paste.

**Reading an error.** Most errors share one shape: who complained, about what, and why.

```
cat: notes.txt: No such file or directory
│    │          └── why
│    └── what it was working on
└── which program complained
```

Messages about `cd` start with `bash:`, because `cd` is built into the shell itself. These seven cover most of what you'll meet:

| Message | Usually means |
|---|---|
| `No such file or directory` | wrong name, wrong case, or you're in a different folder than you think |
| `command not found` | the program's name is misspelled, or it isn't installed |
| `Is a directory` | you gave a folder to something that wants a file |
| `Not a directory` | you gave a file to something that wants a folder |
| `File exists` | something with that name is already there |
| `Directory not empty` | `rmdir` only deletes empty folders |
| `Permission denied` | that place isn't yours to change (R03 explains who owns what) |

**Worked example.** Decode `rm: cannot remove 'chama': Is a directory`. The program `rm` was working on `chama`, which is a folder, and plain `rm` only deletes files. Fix: `rmdir` if the folder is empty, `rm -r` if it isn't (after checking you mean it).

**Try it.** Run `man mkdir`, search for `-p` (type `/-p`, then Enter), and write in your own words what it does. Then press `q`.

### Break it (30 min)

Cause each fault **on purpose**. For each one, write three lines in the box under it:

- what the shell said
- why
- the fix

Then fix it and open the check. Work inside `~/rung1` unless a fault says otherwise.

1. `cd ~/rung1/Notes` (capital N)

<details><summary>Check 1</summary>

`bash: cd: /home/you/rung1/Notes: No such file or directory`. The shell cares about capital letters: `Notes` and `notes` are different names. Fix: `cd ~/rung1/notes`. Tab completion avoids this. Notice the message shows `~` expanded into the full path.
</details>

2. Go home (`cd`), then run `cat day1.txt`

<details><summary>Check 2</summary>

`cat: day1.txt: No such file or directory`. The file exists, but not in the folder you're standing in, and a relative name is looked up from where you stand. Fix: `cat rung1/notes/day1.txt`, or `cd rung1/notes` first. Check with `pwd` whenever a file "vanishes". (It prints nothing even then: it's an empty file.)
</details>

3. Inside `~/rung1`, run `mkdir meeting minutes`, then `ls`

<details><summary>Check 3</summary>

No error, which makes this the sneaky kind. `ls` shows two new folders, `meeting` and `minutes`, because the space split the name into two arguments. Fix: `rmdir meeting minutes`, then `mkdir meeting-minutes` (or `mkdir "meeting minutes"`).
</details>

4. `pwdd`

<details><summary>Check 4</summary>

On Ubuntu you'll likely see `Command 'pwdd' not found, did you mean:` followed by `command 'pwd' from deb coreutils`. A plainer shell just says `pwdd: command not found`. Either way, it's a typo: there's no program called `pwdd`. Fix: `pwd`. When the program really isn't installed, this same message is how you find out (R06).
</details>

5. Run `mkdir old` and `touch old/x.txt`. Then try `rm old`, then `rmdir old`, then `rm -r old`

<details><summary>Check 5</summary>

- `rm: cannot remove 'old': Is a directory`: plain `rm` only deletes files.
- `rmdir: failed to remove 'old': Directory not empty`: `rmdir` only deletes empty folders.
- `rm -r old` works, and deletes the folder with everything in it, for good.

Before any `rm -r`, run `pwd` and read the path twice.
</details>

6. `cat chama`

<details><summary>Check 6</summary>

`cat: chama: Is a directory`. `cat` reads files, and `chama` is a folder. Fix: `ls chama` to see what's inside.
</details>

7. `cd notes/day1.txt`

<details><summary>Check 7</summary>

`bash: cd: notes/day1.txt: Not a directory`. `cd` only goes into folders. Fix: `cd notes`, then read the file with `cat day1.txt`.
</details>

8. `touch /etc/hello`

<details><summary>Check 8</summary>

`touch: cannot touch '/etc/hello': Permission denied`. `/etc` belongs to the system, and your user isn't allowed to write there. The fix is **not** to force it; make your files in your home folder. R03 explains who owns what, and why `sudo` exists and when it's the right tool.
</details>

9. `sleep 1000`

<details><summary>Check 9</summary>

Nothing happens and the prompt doesn't come back: `sleep` is waiting 1000 seconds, exactly as asked. A terminal that "froze" usually has a command still running. Fix: **Ctrl + C** stops it, and the prompt returns.
</details>

10. The silent one: `cp -i notes/day1.txt chama/members.txt`. When it asks a question, type `n` and Enter.

<details><summary>Check 10</summary>

`cp: overwrite 'chama/members.txt'?` Without `-i`, `cp` would have replaced `members.txt` with no message at all. A mistake that makes no error message is the hardest kind to find. When the target might already exist, use `-i`.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Where am I, and what's here**

| | |
|---|---|
| `pwd` | where am I |
| `ls` · `ls -l` · `ls -a` | what's here · with details (`d` = folder) · including hidden |
| `~` · `/` · `.` · `..` | home · root · this folder · the folder above |
| `cd path` · `cd ..` · `cd` · `cd -` | go there · up one · home · back |
| absolute or relative | starts at `/` or `~` · starts from where you are |

**Change things**

| | |
|---|---|
| `mkdir` (`-p`) · `touch` | make a folder (with the whole chain) · make an empty file |
| `cp` (`-r`, `-i`) | copy (folders, ask first) |
| `mv` (`-i`) | move or rename (ask first) |
| `rm` · `rm -r` · `rmdir` | delete a file · a folder and its contents · an empty folder. **No undo** |

**Read things**

| | |
|---|---|
| `cat` · `less` · `head -n` · `tail -n` | all of it · scroll it (`q` quits) · the top · the bottom |
| `man cmd` · `cmd --help` | the manual · a short summary |
| Up · Tab · Ctrl+C · Ctrl+Shift+C/V | history · complete · stop · copy/paste |

**Three habits**

1. Predict, then run.
2. Silence is success; the prompt coming back means done.
3. Read an error from the left: who complained, about what, and why.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself.

1. Starting from home, build this:

```
cold
├── hamwe
│   ├── learn
│   │   └── r01.txt
│   └── plan.txt
└── archive
```

2. Move `plan.txt` into `archive`.
3. Rename `r01.txt` to `shell.txt`.
4. Run `tree cold` and compare it with the answer below.
5. Delete `cold`. Run `pwd` first, and read your command twice before pressing Enter.

<details><summary>What tree should show at step 4</summary>

```
cold
├── archive
│   └── plan.txt
└── hamwe
    └── learn
        └── shell.txt
```

`tree` sorts names alphabetically, so `archive` comes first.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a tree of your own design.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How do I find my way around my computer from the terminal, and what do I do when it complains?"* Then note in your Pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** What does `echo a   b    c` print? How many arguments did `echo` get?
- **Part 2.** Write the full path of your `Downloads` folder, then check it with `pwd` after going there.
- **Part 3.** List what's inside `~/.local`, hidden items included. Which of them are folders?
- **Part 4.** From `/usr/bin`, go to `~/code/hello-fse` with one absolute path. Then go to `~/rung1/notes` from there with one relative path.
- **Part 5.** In `~/rung1`, make `a/b/c.txt`, copy `c.txt` to `a/d.txt`, rename `b` to `e`, then delete `a`. Predict the tree at each step.
- **Part 6.** Show the first 2 lines of `/etc/os-release`, then the last 2. Open `/etc/os-release` in `less`, search for `VERSION`, and quit.
- **Part 7.** Make each of these errors on purpose: `File exists`, `Not a directory`, `Is a directory`. Write the command that caused each.

### Self-check quiz C00.Q01

1. In `ls -l /etc`, which piece is the program, which is the option, and which is the argument?
2. What does `~` stand for, and what does `..` stand for?
3. You're in your home folder. Give an absolute path and a relative path that both lead to `rung1/notes`.
4. If no `x` folder exists yet, how many folders does `mkdir -p x/y/z` create?
5. You're in `~/rung1/chama/loans` and run `cd ../..`. What does `pwd` print?
6. `cd Notes` says "No such file or directory", but `ls` shows `notes`. Why?
7. You meant to make one folder and typed `mkdir chama files`. What happened, and what should you have typed?
8. `rm loans` says "Is a directory". What does it mean, and what are your two options?
9. The terminal shows a file's text with `(END)` at the bottom, and your commands don't work. What happened, and how do you get out?
10. `touch /etc/hello` says "Permission denied". What does that tell you, and where should you make the file instead?
11. Which command cannot be undone, and which two can replace a file without warning?
12. A command has been running for a minute and the prompt hasn't come back. Which keys stop it?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q01 ≥ 80%.

**Then, outside:** William Shotts, *The Linux Command Line*, free online edition at linuxcommand.org, chapters 1–4, on Sun 13 Dec. Read it **after** this lesson, as reference, not before; it covers the same ground in more depth. ALX's project "Shell, basics" comes on Sat 2 Jan, after R05 sets up Git for its checker. Both are HAMWE plan items with those dates.

---

## [C00.R02] Text and pipes: reading, searching and joining commands

**Time:** about 3 h over three or four sittings. **AI:** explains only (lesson zero, part 4).
**You need:** R01. Nothing to install, and no `sudo`.
**Practice:** the practice shell in HAMWE, which already has this lesson's files in `~/rung2`. Then your laptop's terminal.

**Learning outcomes.** By the end, without help, you can:

1. **Count** a file's lines, words and characters with `wc`.
2. **Send** a command's output into a file with `>`, add to a file with `>>`, and say which one wipes what was there.
3. **Sort** lines alphabetically, by number and backwards, and **count** repeats with `uniq -c`, knowing why it needs `sort` first.
4. **Find** lines with `grep`: ignoring capitals, numbering them, counting them, or keeping the ones that don't match.
5. **Join** commands with `|` into a pipeline, built and checked one piece at a time.
6. **Diagnose** eight mistakes from this lesson, four of which give no error at all.

### Why this lesson (5 min)

R01 moved you around and handled files. This rung reads what's inside them. Most of what a developer reads in a terminal is text: logs, lists, settings, errors. When Chama the app goes live on 8 January, its log is how you'll learn what went wrong at 2 a.m.

The big idea is the **pipe**. Each of this lesson's commands does one small job well, and `|` joins them, so the output of one becomes the input of the next. Five small commands joined that way can answer a question none of them can answer alone: *who came to the most meetings?*

**This lesson's files.** The practice shell already has them, in `~/rung2`:

| File | What's in it |
|---|---|
| `members.txt` | the chama's 8 members, one name a line |
| `attendance.txt` | who came to the last few meetings, one name per attendance |
| `amounts.txt` | this month's contributions in shillings, one a line |
| `app.log` | a morning of Chama the app's log, one event a line |

To make the same files on your laptop, copy this whole block and paste it into a terminal **once** with Ctrl + Shift + V. (Don't paste it into the practice shell: it already has them.) `printf` is `echo`'s more careful cousin, and every other piece of it is explained by the end of part 2.

```
mkdir -p ~/rung2
cd ~/rung2
printf '%s\n' Wanjiku Otieno Akinyi Kamau Chebet Mwangi Njeri Ouma > members.txt
printf '%s\n' Wanjiku Otieno Kamau Chebet Wanjiku Akinyi Kamau Mwangi Otieno Wanjiku Kamau Njeri Chebet Wanjiku Otieno Kamau Wanjiku > attendance.txt
printf '%s\n' 500 1000 150 2000 300 20 500 1000 > amounts.txt
printf '%s\n' '2026-12-08 09:00:01 INFO Server started on port 8000' '2026-12-08 09:00:14 INFO GET /members 200' '2026-12-08 09:01:02 INFO POST /contributions 201' '2026-12-08 09:01:40 WARNING Slow page: /reports took 1.8 s' '2026-12-08 09:02:11 ERROR Payment callback failed: timeout' '2026-12-08 09:02:15 INFO GET /members 200' '2026-12-08 09:03:30 ERROR Payment callback failed: timeout' '2026-12-08 09:04:02 INFO GET /reports 200' '2026-12-08 09:05:47 ERROR Database connection refused' '2026-12-08 09:06:10 INFO GET /members 200' '2026-12-08 09:06:55 WARNING Disk 85% full' '2026-12-08 09:07:20 ERROR Payment callback failed: timeout' '2026-12-08 09:08:00 INFO POST /contributions 201' '2026-12-08 09:09:12 INFO GET /loans 200' '2026-12-08 09:10:45 INFO GET /loans/7 404' '2026-12-08 09:11:03 INFO Backup finished with 0 errors' '2026-12-08 09:12:30 ERROR Payment callback failed: timeout' '2026-12-08 09:13:02 INFO GET /members 200' > app.log
```

### Part 1 · Counting: `wc` (15 min)

**The idea.** A text file is a list of **lines**. Almost every tool in this lesson works one line at a time.

`wc` (word count) counts three things in a file: lines, words and characters (strictly, bytes; for plain English text they're the same). On its own it prints all three, then the file's name. Options pick one:

| Option | Counts |
|---|---|
| `-l` | lines |
| `-w` | words (anything between spaces) |
| `-c` | characters (bytes) |

Give it several files and it adds a line for each, then a `total`.

**Worked example.**

```
you@laptop:~$ cd rung2
you@laptop:~/rung2$ ls
amounts.txt  app.log  attendance.txt  members.txt
you@laptop:~/rung2$ wc members.txt
 8  8 53 members.txt
you@laptop:~/rung2$ wc -l members.txt
8 members.txt
you@laptop:~/rung2$ wc -l app.log attendance.txt
  18 app.log
  17 attendance.txt
  35 total
```

`members.txt` has 8 lines and 8 words (one name per line) and 53 characters. The line ends count as characters too: every line ends with an invisible "new line" character.

**Try it.** Predict before each one.

1. `cat members.txt`. How many names are there? Check your count with `wc -l members.txt`.
2. How many words are in `app.log`? Predict whether the number is more or less than 100 before you run it.
3. Count the lines of all four files with one command.

<details><summary>Answer to 2</summary>

`wc -w app.log` prints `119 app.log`: 18 lines of about 6 or 7 words each.
</details>

<details><summary>Hint 1 for 3</summary>

`wc -l` takes as many file names as you give it.
</details>

<details><summary>Answer to 3</summary>

`wc -l members.txt attendance.txt amounts.txt app.log`, or with the shortcut `wc -l *` (`*` stands for every name in the folder). It prints one line per file and a `total` of 51.
</details>

### Part 2 · Sending output into a file: `>` and `>>` (20 min)

**The idea.** Normally a command's output goes to the screen. `>` sends it into a file instead:

| Write | Does |
|---|---|
| `command > file` | puts the output in `file`. If `file` exists, **what was in it is wiped first** |
| `command >> file` | adds the output to the end of `file`. Makes it if it doesn't exist |

`echo` plus `>` is the quickest way to write a line into a file.

**Warning.** `>` wipes without asking, like `cp` and `mv` in R01. When in doubt, use `>>`.

`>` catches only the normal output. Error messages travel on a separate channel and still come to the screen. That's on purpose: you see what went wrong even when the output is going into a file.

**Worked example.**

```
you@laptop:~/rung2$ echo Habari yako > hello.txt
you@laptop:~/rung2$ cat hello.txt
Habari yako
you@laptop:~/rung2$ echo Habari ya asubuhi >> hello.txt
you@laptop:~/rung2$ cat hello.txt
Habari yako
Habari ya asubuhi
you@laptop:~/rung2$ echo Mpya > hello.txt
you@laptop:~/rung2$ cat hello.txt
Mpya
you@laptop:~/rung2$ ls -l > listing.txt
you@laptop:~/rung2$ cat listing.txt
total 20
-rw-rw-r-- 1 you you  34 Dec  9 07:30 amounts.txt
-rw-rw-r-- 1 you you 889 Dec  9 07:30 app.log
-rw-rw-r-- 1 you you 119 Dec  9 07:30 attendance.txt
-rw-rw-r-- 1 you you   5 Dec 14 09:30 hello.txt
-rw-rw-r-- 1 you you   0 Dec 14 09:30 listing.txt
-rw-rw-r-- 1 you you  53 Dec  9 07:30 members.txt
```

Line by line:

1. `>` made `hello.txt` and put one line in it.
2. `>>` added a second line.
3. `>` again: the file was wiped and now holds only `Mpya`. No warning.
4. `ls -l > listing.txt` saved the listing instead of showing it. Notice `listing.txt` is in its own listing, empty: the shell makes the file **before** the command runs. Part 5's Break it shows why that matters.

Your dates and some sizes will differ.

**Try it.** In `~/rung2`, predict before each one.

1. Make a file `agenda.txt` with three lines: `Opening prayer`, `Contributions`, `Any other business`. Use one `>` and two `>>`. Check it with `cat`, then `wc -l`.
2. Run `ls nope > out.txt`. Predict: what appears on the screen, and what is in `out.txt`?

<details><summary>Answer to 1</summary>

```
echo Opening prayer > agenda.txt
echo Contributions >> agenda.txt
echo Any other business >> agenda.txt
cat agenda.txt
wc -l agenda.txt
```

`wc -l` prints `3 agenda.txt`.
</details>

<details><summary>Answer to 2</summary>

The error `ls: cannot access 'nope': No such file or directory` appears on the screen, because errors aren't caught by `>`. `out.txt` exists but is empty (`wc -c out.txt` prints `0 out.txt`): the shell made it before `ls` ran, and `ls` had nothing normal to put in it.
</details>

### Part 3 · Sorting and counting repeats: `sort` and `uniq` (20 min)

**The idea.** `sort` prints a file's lines in order. It doesn't change the file.

| Option | Sorts |
|---|---|
| (none) | alphabetically, as text |
| `-n` | by number |
| `-r` | backwards (reversed) |
| `-u` | and keeps only one of each repeated line |

Options join as in R01: `sort -rn` is biggest number first.

Without `-n`, numbers sort as **text**, character by character, so `1000` comes before `150` (both start with `1`, and `0` comes before `5`).

`uniq` removes repeated lines, but only repeats that sit **next to each other**. That's why it nearly always comes after `sort`, which puts repeats together. `uniq -c` also counts each one.

**Worked example.**

```
you@laptop:~/rung2$ sort amounts.txt
1000
1000
150
20
2000
300
500
500
you@laptop:~/rung2$ sort -n amounts.txt
20
150
300
500
500
1000
1000
2000
you@laptop:~/rung2$ sort attendance.txt > att-sorted.txt
you@laptop:~/rung2$ uniq -c att-sorted.txt
      1 Akinyi
      2 Chebet
      4 Kamau
      1 Mwangi
      1 Njeri
      3 Otieno
      5 Wanjiku
```

`uniq -c` puts each count in front of its line. Wanjiku came to five meetings. (Part 5 does the same without the in-between file.)

**Try it.** Predict before each one.

1. `sort members.txt`, then `sort -r members.txt`. Which name comes first in each?
2. `sort -rn amounts.txt`. What are the first and last lines?
3. Run `uniq attendance.txt` (without sorting). Predict: will it remove the repeats? Then explain what you see.

<details><summary>Answer to 1</summary>

`Akinyi` first, then `Wanjiku` first.
</details>

<details><summary>Answer to 2</summary>

`2000` first and `20` last: biggest number first.
</details>

<details><summary>Hint 1 for 3</summary>

Read down `cat attendance.txt`. Is any name ever directly under the same name?
</details>

<details><summary>Answer to 3</summary>

It prints all 17 names unchanged. No name appears twice in a row in `attendance.txt`, and `uniq` only compares each line with the one just before it. Sort first.
</details>

### Part 4 · Finding lines: `grep` (20 min)

**The idea.** `grep word file` prints only the lines of `file` that contain `word`. The word to look for is called the **pattern**. It matches anywhere in a line, even inside a longer word.

| Option | Does |
|---|---|
| `-i` | ignores capitals: `error` also matches `ERROR` and `Error` |
| `-n` | puts each line's number in front |
| `-c` | prints only how many lines matched |
| `-v` | the opposite: prints the lines that **don't** match |

Capitals matter by default, as with file names in R01. If the pattern has a space in it, put it in quotes: `grep "Payment callback" app.log`. Without quotes, the shell splits it into two arguments (R01, part 5).

On your laptop, `grep` colours the matching part of each line red. The practice shell shows plain lines.

**Worked example.**

```
you@laptop:~/rung2$ grep ERROR app.log
2026-12-08 09:02:11 ERROR Payment callback failed: timeout
2026-12-08 09:03:30 ERROR Payment callback failed: timeout
2026-12-08 09:05:47 ERROR Database connection refused
2026-12-08 09:07:20 ERROR Payment callback failed: timeout
2026-12-08 09:12:30 ERROR Payment callback failed: timeout
you@laptop:~/rung2$ grep -c ERROR app.log
5
you@laptop:~/rung2$ grep -i error app.log
2026-12-08 09:02:11 ERROR Payment callback failed: timeout
2026-12-08 09:03:30 ERROR Payment callback failed: timeout
2026-12-08 09:05:47 ERROR Database connection refused
2026-12-08 09:07:20 ERROR Payment callback failed: timeout
2026-12-08 09:11:03 INFO Backup finished with 0 errors
2026-12-08 09:12:30 ERROR Payment callback failed: timeout
```

With `-i`, the backup line matched too: it contains `errors`. Patterns match inside longer words.

**Try it.** Predict before each one.

1. `grep -n WARNING app.log`. How many lines, and which line numbers?
2. `grep -v INFO app.log`. What kinds of line are left?
3. How many times did Kamau come to a meeting? Answer with one `grep` command that prints only a number.
4. Find the lines about a page that wasn't found: they end in `404`.

<details><summary>Answer to 1</summary>

Two lines, numbers 4 and 11:

```
4:2026-12-08 09:01:40 WARNING Slow page: /reports took 1.8 s
11:2026-12-08 09:06:55 WARNING Disk 85% full
```
</details>

<details><summary>Answer to 2</summary>

Only the 7 `WARNING` and `ERROR` lines. `-v` is a quick way to hide the normal noise in a log.
</details>

<details><summary>Answer to 3</summary>

`grep -c Kamau attendance.txt` prints `4`.
</details>

<details><summary>Answer to 4</summary>

`grep 404 app.log` prints one line: `2026-12-08 09:10:45 INFO GET /loans/7 404`.
</details>

### Part 5 · Joining commands: the pipe `|` (25 min)

**The idea.** `|` (the pipe, Shift + `\` on most keyboards) sends one command's output into the next command as its input, instead of to the screen:

```
sort attendance.txt | uniq -c
```

`sort` sorts, and instead of printing, hands its lines to `uniq -c`, which counts them. Every command in this lesson can read from a pipe: when it's given no file name, it works on whatever arrives through `|`. A line of commands joined this way is a **pipeline**.

**Build a pipeline one piece at a time.** Run the first command, look at its output, then add `| next` and run again. When the result is wrong, you'll know exactly which piece did it.

You can end a pipeline with `>` to keep its result in a file.

**Worked example.** Who came to the most meetings? Built up one piece at a time:

```
you@laptop:~/rung2$ sort attendance.txt | uniq -c
      1 Akinyi
      2 Chebet
      4 Kamau
      1 Mwangi
      1 Njeri
      3 Otieno
      5 Wanjiku
you@laptop:~/rung2$ sort attendance.txt | uniq -c | sort -rn
      5 Wanjiku
      4 Kamau
      3 Otieno
      2 Chebet
      1 Njeri
      1 Mwangi
      1 Akinyi
you@laptop:~/rung2$ sort attendance.txt | uniq -c | sort -rn | head -n 3
      5 Wanjiku
      4 Kamau
      3 Otieno
```

1. Sort, so repeats sit together, then count them: the same as part 3, with no in-between file.
2. Sort the counted lines by number, biggest first. (The three with 1 come out in reverse alphabetical order: `-r` reverses the tie-break too.)
3. Keep the top three with `head` from R01.

This pipeline, *sort, count, sort by count*, is one of the most useful in the trade. It works on any list: names, error messages, pages visited.

Two more short ones:

```
you@laptop:~/rung2$ ls | wc -l
4
you@laptop:~/rung2$ grep ERROR app.log | grep -v timeout
2026-12-08 09:05:47 ERROR Database connection refused
```

`ls | wc -l` counts the files in a folder. (Through a pipe, `ls` writes one name a line, so `wc -l` counts names.) The second pipeline keeps the errors, then drops the timeouts, leaving the one error that's different.

**Try it.** Build each one a piece at a time, predicting each time.

1. How many lines in `app.log` are errors? Use `grep` and `wc` joined with a pipe.
2. Which is the biggest contribution in `amounts.txt`? One pipeline, printing only the number.
3. How many **different** people came to meetings? (Not how many attendances.)
4. Save the problem lines (everything that isn't `INFO`) into `problems.txt`, then count them.

<details><summary>Answer to 1</summary>

`grep ERROR app.log | wc -l` prints `5`. (`grep -c ERROR app.log` gives the same, without the pipe.)
</details>

<details><summary>Hint 1 for 2</summary>

Sort them by number, then keep one line from the right end.
</details>

<details><summary>Answer to 2</summary>

`sort -n amounts.txt | tail -n 1` prints `2000`. Or `sort -rn amounts.txt | head -n 1`.
</details>

<details><summary>Hint 1 for 3</summary>

First get each name once (part 3 has an option for that, and so does `uniq`), then count the lines.
</details>

<details><summary>Answer to 3</summary>

`sort -u attendance.txt | wc -l` prints `7` (Ouma came to none). `sort attendance.txt | uniq | wc -l` gives the same.
</details>

<details><summary>Answer to 4</summary>

```
grep -v INFO app.log > problems.txt
wc -l problems.txt
```

`wc -l` prints `7 problems.txt`.
</details>

### Part 6 · Reading a log (15 min)

**The idea.** A log is a program's diary: one line per event, each starting with a date and time, then a level (`INFO`, `WARNING`, `ERROR`), then the message. Reading one is a short routine:

1. **How bad is it?** Count the errors: `grep -c ERROR app.log`.
2. **What kinds?** Look at them: `grep ERROR app.log`.
3. **Is one cause behind most of them?** Count each kind, or drop the most common to see what's left: `grep ERROR app.log | grep -v timeout`.
4. **When did it start?** The first error: `grep ERROR app.log | head -n 1`.

Errors from a command in a pipeline still come to the screen, as with `>`. So does an error from a misspelt file name, while the rest of the pipeline carries on with nothing:

```
you@laptop:~/rung2$ cat nope | wc -l
cat: nope: No such file or directory
0
```

`wc` counted the nothing it was sent. When a pipeline's answer looks too small, check the screen for an error first.

**Try it.** Answer each question about this morning's `app.log` with one command or pipeline.

1. How many of the errors were payment callback timeouts, and what was the other error?
2. When did the first payment callback fail?
3. How many requests did `/members` get? (They're the `GET /members` lines.)

<details><summary>Answer to 1</summary>

`grep -c "Payment callback" app.log` prints `4`. `grep ERROR app.log | grep -v "Payment callback"` shows the other: `Database connection refused`, at 09:05:47.
</details>

<details><summary>Answer to 2</summary>

`grep "Payment callback" app.log | head -n 1`: at 09:02:11.
</details>

<details><summary>Answer to 3</summary>

`grep -c "GET /members" app.log` prints `4`. `grep GET app.log | grep -c members` gives the same.
</details>

### Break it (30 min)

Cause each fault **on purpose**, in `~/rung2`. For each one, write three lines in the box under it:

- what the shell said, or what went wrong
- why
- the fix

Then open the check. Faults 1, 2, 3 and 6 give no error at all.

1. Make a copy first: `cp members.txt m.txt`. Then sort it "in place": `sort m.txt > m.txt`, then `cat m.txt`.

<details><summary>Check 1</summary>

No error, and `m.txt` is now **empty**. The shell empties the file for `>` before `sort` starts, so `sort` reads an empty file. Never redirect into the file you're reading. Fix: `sort members.txt > sorted.txt`, then `mv sorted.txt members.txt` if you really want to replace it.
</details>

2. `uniq -c amounts.txt`

<details><summary>Check 2</summary>

No error, but every count is 1, though `500` and `1000` each appear twice. `uniq` only spots repeats next to each other. Fix: `sort amounts.txt | uniq -c`.
</details>

3. `sort amounts.txt | head -n 1`, to find the smallest contribution.

<details><summary>Check 3</summary>

It prints `1000`, not `20`. Without `-n`, `sort` sorts numbers as text. Fix: `sort -n amounts.txt | head -n 1`.
</details>

4. `grep Wanjiku Kamau attendance.txt`, meaning to find both names.

<details><summary>Check 4</summary>

`grep: Kamau: No such file or directory`, then Wanjiku's lines, each starting `attendance.txt:`. `grep` takes the **first** argument as the pattern and everything after it as files, so it looked for a file called `Kamau`. Fix: one name per `grep`, or `grep -c` each one. (Matching either of two words is a later rung.)
</details>

5. `ls | attendance.txt`

<details><summary>Check 5</summary>

`attendance.txt: command not found`. After `|` must come a **command**, which reads the text. To put output into a file, use `>`. Fix: `ls > list.txt`.
</details>

6. `grep Error app.log`

<details><summary>Check 6</summary>

Nothing at all, and no error. The log writes `ERROR` in capitals, and `grep` is case-sensitive. "Nothing found" and "wrong pattern" look exactly the same. Fix: `grep -i error app.log`, or check how the file spells it with `head`.
</details>

7. `cat app.log | grep`

<details><summary>Check 7</summary>

`Usage: grep [OPTION]... PATTERNS [FILE]...` and `Try 'grep --help' for more information.` A **usage** message means the command line has the wrong shape: here, `grep` was given no pattern. Fix: `cat app.log | grep ERROR` (or just `grep ERROR app.log`).
</details>

8. `echo hi > reports/today.txt`

<details><summary>Check 8</summary>

`bash: reports/today.txt: No such file or directory`. It starts with `bash:` because the shell itself opens the file for `>`, before `echo` runs. `>` makes a file but not the folders above it. Fix: `mkdir reports` first.
</details>

9. `wc -l` on its own, then press Enter. (In the practice shell, read the note it prints.)

<details><summary>Check 9</summary>

On your laptop, nothing happens and the prompt doesn't come back: with no file and no pipe, `wc` waits for you to type the text. Same with `sort`, `grep ERROR` and `uniq`. **Ctrl + C** stops it. A pipe or a file name is what these commands expect.
</details>

10. `echo hi > /etc/notes.txt`

<details><summary>Check 10</summary>

`bash: /etc/notes.txt: Permission denied`. As in R01's fault 8, `/etc` isn't yours to write in. And as in fault 8 here, the message starts with `bash:` because the shell opens the file. R03 explains who owns what.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Reading text**

| | |
|---|---|
| `wc` · `-l` · `-w` · `-c` | count lines, words, characters · just lines · just words · just characters |
| `sort` · `-n` · `-r` · `-u` | in order · by number · backwards · once each |
| `uniq` · `uniq -c` | drop repeats **next to each other** · and count them. Sort first |
| `grep word file` · `-i` · `-n` · `-c` · `-v` | lines containing word · any capitals · numbered · how many · those without |

**Joining**

| | |
|---|---|
| `a > file` | output into file, **wiping it first** |
| `a >> file` | output added to the end of file |
| `a \| b` | `a`'s output becomes `b`'s input |
| errors | still come to the screen, through `>` and `\|` |

**The pipeline to remember**

`sort file | uniq -c | sort -rn | head -n 3`: the three most common lines.

**Three habits**

1. Build a pipeline one piece at a time, looking at each output.
2. Never `>` into the file you're reading.
3. No output isn't proof of nothing: check the pattern's spelling and capitals.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. Work in `~/rung2`.

1. Make `visitors.txt` with these five lines, using `echo` with `>` and `>>`: `Kamau`, `Achieng`, `Kamau`, `Baraka`, `Kamau`.
2. Print how many lines it has.
3. Print each name once, with how many times it appears, most frequent first.
4. Save that result into `top.txt` and check it with `cat`.
5. From `app.log`, print only the number of `WARNING` lines.

<details><summary>What steps 3 and 5 should show</summary>

```
you@laptop:~/rung2$ sort visitors.txt | uniq -c | sort -rn
      3 Kamau
      1 Baraka
      1 Achieng
you@laptop:~/rung2$ grep -c WARNING app.log
2
```

Step 2: `wc -l visitors.txt` prints `5 visitors.txt`. Step 4: `sort visitors.txt | uniq -c | sort -rn > top.txt`.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days on a list of your own.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"What does a pipe do, and how would you find the most common line in a file?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** How many characters are in `amounts.txt`, and how many lines? One command each, predicted first.
- **Part 2.** Make `todo.txt` with three lines using `>` and `>>`. Then wipe it down to one line with a single command. Predict `wc -l` after each step.
- **Part 3.** Sort `amounts.txt` biggest first, as numbers, keeping each amount only once.
- **Part 4.** Print the numbered lines of `app.log` that mention `loans`, then count how many lines don't mention `GET`.
- **Part 5.** Find the least common name in `attendance.txt` with one pipeline. (There's a tie: say what the tie means.)
- **Part 6.** Using `app.log`, say how many errors there were, how many were timeouts, and the time of the last error, with one command or pipeline each.

### Self-check quiz C00.Q02

1. What three numbers does `wc` print, and which option prints only the first?
2. What is the difference between `>` and `>>`?
3. After `ls nope > out.txt`, where does the error go, and what's in `out.txt`?
4. Why does `sort` put `1000` before `150`, and how do you sort them as numbers?
5. Why does `uniq -c` usually come after `sort`?
6. What does `grep -v INFO app.log` print?
7. `grep error app.log` finds one line; `grep -i error app.log` finds six. Why the difference?
8. In `grep Payment callback app.log`, what does `grep` take `callback` to be? How do you search for the two words together?
9. What does `|` do?
10. Write a pipeline that prints how many different names are in `attendance.txt`.
11. What happens to `m.txt` after `sort m.txt > m.txt`, and why?
12. `wc -l` was run with no file and the prompt hasn't come back. What is it doing, and how do you get out?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q02 ≥ 80%.

**Then, outside:** *The Linux Command Line* (Shotts), chapter 6, "Redirection", on Sun 20 Dec, as reference after this lesson. ALX's project "Shell, I/O Redirections and filters" comes on Sat 16 Jan, once R05 has set up Git and GitHub for its checker. Both are HAMWE plan items with those dates.

---

## [C00.R03] Who can do what: users, groups, permissions, `sudo`

**Time:** about 3 h over three or four sittings. **AI:** explains only (lesson zero, part 4).
**You need:** R01 and R02. Your laptop password, for part 6 on the laptop.
**Practice:** the practice shell in HAMWE, then your laptop's terminal. In the practice shell, `sudo`'s password is `practice`.

**Learning outcomes.** By the end, without help, you can:

1. **Say** who you are to the computer: your user, your groups, and where each is written down.
2. **Read** the ten letters at the start of an `ls -l` line, and say who may read, change or run that file or folder.
3. **Change** permissions with `chmod`, in letters (`u+x`) and in numbers (`755`, `644`, `600`).
4. **Run** your own file as a program, and say why it needs `x` and `./`.
5. **Use** `sudo` for one command as the administrator, and say when it's the wrong tool.
6. **Diagnose** "Permission denied" in its four common forms, and the old drill's fault 4: Docker refusing after you were added to its group.

### Why this lesson (5 min)

R01's Break it ended with `touch /etc/hello` and "Permission denied". Ubuntu is built for many users sharing one computer, so every file records **who owns it** and **who may do what** with it. That's why you can't damage the system by accident from your home folder, and why some commands need `sudo`.

C01.M01 used `sudo` a dozen times, and its fault 4 was exactly this lesson: Docker said "permission denied" even after you'd been added to the `docker` group. By the end of this rung you'll see why, and why logging out and back in fixed it.

### Part 1 · Who am I? Users and groups (15 min)

**The idea.** You log in as a **user**, here `you`. Each user has a number too: yours is 1000, because the first person account on Ubuntu gets 1000.

A **group** is a named set of users. Groups let a file be shared with some people but not everyone. Ubuntu gives every user a group of their own name, and puts the first user in a few more. The one that matters most is **`sudo`**: its members may act as the administrator.

There is also one special user, **root**, the administrator, number 0. Root may do anything to any file.

Two text files are the records:

- `/etc/passwd`: one line per user (despite its name, no passwords in it)
- `/etc/group`: one line per group, ending with the users in it

**Worked example.**

```
you@laptop:~$ whoami
you
you@laptop:~$ id
uid=1000(you) gid=1000(you) groups=1000(you),4(adm),24(cdrom),27(sudo),30(dip),46(plugdev),100(users),114(lpadmin)
you@laptop:~$ groups
you adm cdrom sudo dip plugdev users lpadmin
you@laptop:~$ grep you /etc/passwd
you:x:1000:1000:You,,,:/home/you:/bin/bash
you@laptop:~$ grep sudo /etc/group
sudo:x:27:you
```

- `id` gives the numbers: user 1000, main group 1000, and every group you're in.
- `groups` gives the same list as names.
- In `/etc/passwd`, the parts between `:` are: name, `x` (the password is kept elsewhere), user number, group number, a description, home folder, shell.
- `sudo:x:27:you`: the `sudo` group is number 27, and `you` is in it.

On your laptop the list may differ a little, and if `docker` is in it, C01.M01 put it there.

**Try it.** Predict before each one.

1. `whoami`, then `groups`. Is `sudo` one of your groups?
2. Use R02's `grep` to find the line for `root` in `/etc/passwd`. What is root's user number, and its home folder?

<details><summary>Answer to 2</summary>

`grep root /etc/passwd` prints `root:x:0:0:root:/root:/bin/bash`: user number 0, home folder `/root`.
</details>

### Part 2 · Reading permissions in `ls -l` (25 min)

**The idea.** R01 used only the first letter of an `ls -l` line. Here are all ten, and the two names after them:

```
-rw-r--r-- 1 you you 0 Dec 14 09:30 notes.txt
│└┬┘└┬┘└┬┘   └┬┘ └┬┘
│ │  │  │     │   └── the file's group
│ │  │  │     └── its owner
│ │  │  └── others: everyone else
│ │  └── group: members of the file's group
│ └── user: the owner
└── type: - file, d folder
```

After the type come three sets of three letters, always in the order **r w x**. A letter means "allowed"; a `-` in its place means "not allowed".

| Letter | On a file | On a folder |
|---|---|---|
| `r` read | see what's inside | list the names inside (`ls`) |
| `w` write | change it | add, rename or delete things inside |
| `x` execute | run it as a program | go into it (`cd`), and reach anything inside |

To find what **you** may do: if you're the owner, read the first set. If not, but you're in the file's group, the second. Otherwise, the third. Only one set applies.

To see a folder's own line, not its contents, add `-d`: `ls -ld folder`.

**Worked example.**

```
you@laptop:~$ ls -ld ~ /tmp /root
drwxr-x--- 14 you  you  4096 Dec  5 18:40 /home/you
drwx------  2 root root 4096 Nov 16 09:20 /root
drwxrwxrwt  2 root root 4096 Nov 16 09:20 /tmp
you@laptop:~$ ls -l /etc/shadow
-rw-r----- 1 root shadow 112 Nov 16 09:20 /etc/shadow
```

- Your home folder: you may do everything (`rwx`); your group may list and enter it (`r-x`); others nothing (`---`). Other people on this laptop can't look in.
- `/root`, the administrator's home: only root, so `ls /root` fails for you.
- `/tmp` is for anyone's temporary files: everyone may write (the `t` at the end stops people deleting each other's files).
- `/etc/shadow` is where passwords are kept, scrambled: root may read and write, the `shadow` group may read, and others, including you, nothing.

**Try it.**

1. Run `ls -l /etc/passwd`. Who owns it? Can you read it? Can you change it? Say which set of three letters you used to decide.
2. Run `ls -ld /etc`. You saw "Permission denied" making a file in it in R01. Which letter, missing for you, explains that?
3. Run `cat /etc/shadow`. Predict the message from the line above.

<details><summary>Answer to 1</summary>

`-rw-r--r-- 1 root root … /etc/passwd`. Owner root. You aren't root and aren't in group root, so the third set applies: `r--`. You can read it (`cat` works) but not change it.
</details>

<details><summary>Answer to 2</summary>

`drwxr-xr-x … root root … /etc`: the others set is `r-x`, with no `w`. Making a file inside a folder needs `w` on the folder.
</details>

<details><summary>Answer to 3</summary>

`cat: /etc/shadow: Permission denied`. You fall in "others", and others have `---`.
</details>

### Part 3 · Changing permissions: `chmod` (25 min)

**The idea.** `chmod` (change mode) changes a file's permissions. Only its owner (or root) may. There are two ways to say what you want.

**In letters**: who, then `+` add, `-` take away or `=` set exactly, then which permissions.

| Who | | Example | Means |
|---|---|---|---|
| `u` | user (owner) | `chmod u+x f` | the owner may now run it |
| `g` | group | `chmod g-w f` | the group may no longer change it |
| `o` | others | `chmod o-r f` | others may no longer read it |
| `a` | all three | `chmod a+r f` | everyone may read it |

**In numbers**: one digit for each of user, group and others, made by adding **r = 4, w = 2, x = 1**.

| Number | Letters | Typical use |
|---|---|---|
| `644` | `rw-r--r--` | a normal file: you change it, everyone reads it |
| `600` | `rw-------` | a private file: only you |
| `755` | `rwxr-xr-x` | a program, or a folder others may look in |
| `700` | `rwx------` | a private program or folder |

So `7` is `4 + 2 + 1` (rwx), `6` is `4 + 2` (rw-), `5` is `4 + 1` (r-x), `4` is r--, `0` is nothing.

New files you make start as `rw-rw-r--` (664) and new folders as `rwxrwxr-x` (775). That's Ubuntu's choice for your account.

**Worked example.**

```
you@laptop:~$ mkdir rung3
you@laptop:~$ cd rung3
you@laptop:~/rung3$ touch notes.txt
you@laptop:~/rung3$ ls -l
total 0
-rw-rw-r-- 1 you you 0 Dec 14 09:30 notes.txt
you@laptop:~/rung3$ chmod 600 notes.txt
you@laptop:~/rung3$ ls -l
total 0
-rw------- 1 you you 0 Dec 14 09:30 notes.txt
you@laptop:~/rung3$ chmod go+r notes.txt
you@laptop:~/rung3$ ls -l notes.txt
-rw-r--r-- 1 you you 0 Dec 14 09:30 notes.txt
```

`600` made it private. `go+r` then gave read back to group and others, which is the same as `644`.

**Try it.** In `~/rung3`, predict the ten letters before each `ls -l`.

1. `chmod u+x notes.txt`, then `ls -l notes.txt`.
2. Write the number for `rwxr-x---`, and the letters for `640`.
3. Make `diary.txt` that only you can read or change, then check it.

<details><summary>Answer to 1</summary>

`-rwxr--r--`: only the owner's set changed.
</details>

<details><summary>Hint 1 for 2</summary>

Add up each set of three on its own: `rwx` is 4 + 2 + 1.
</details>

<details><summary>Answer to 2</summary>

`rwxr-x---` is `750` (7, 5, 0). `640` is `rw-r-----` (6 = rw, 4 = r, 0 = nothing).
</details>

<details><summary>Answer to 3</summary>

`touch diary.txt`, then `chmod 600 diary.txt` (or `chmod go-rw diary.txt`). `ls -l diary.txt` starts `-rw-------`.
</details>

### Part 4 · Running your own file: `x` and `./` (20 min)

**The idea.** A **script** is a text file of commands, which the shell can run as a program. R04 is about scripts; here it's just the simplest file to test `x` on. Two things make a file runnable:

1. It needs **`x`** for you. Without it: "Permission denied", even though you own it.
2. You run it by its **path**: `./hello.sh` means "the file `hello.sh` in this folder" (`.` is this folder, from R01). Typed as plain `hello.sh`, the shell looks for a command called that and says "command not found". R04 explains where the shell looks.

The first line, `#!/bin/bash`, says which program should run the file: here, bash.

**Worked example.** Making the file with R02's `>` and `>>`:

```
you@laptop:~/rung3$ echo '#!/bin/bash' > hello.sh
you@laptop:~/rung3$ echo "echo Habari from my first script" >> hello.sh
you@laptop:~/rung3$ cat hello.sh
#!/bin/bash
echo Habari from my first script
you@laptop:~/rung3$ ./hello.sh
bash: ./hello.sh: Permission denied
you@laptop:~/rung3$ ls -l hello.sh
-rw-rw-r-- 1 you you 45 Dec 14 09:30 hello.sh
you@laptop:~/rung3$ chmod u+x hello.sh
you@laptop:~/rung3$ ls -l hello.sh
-rwxrw-r-- 1 you you 45 Dec 14 09:30 hello.sh
you@laptop:~/rung3$ ./hello.sh
Habari from my first script
```

The first line uses single quotes on purpose. On your laptop, `!` inside double quotes means something special to bash (a shortcut into your history) and breaks the line. Single quotes keep everything exactly as typed.

**Try it.**

1. Add a third line to `hello.sh` that runs `whoami`, then run the script again. Predict both lines of output.
2. Make `when.sh`, a script that runs `date`. Make it runnable by you, and readable but not runnable by anyone else. Check with `ls -l`, then run it.

<details><summary>Answer to 1</summary>

`echo whoami >> hello.sh`, then `./hello.sh` prints:

```
Habari from my first script
you
```

It's still runnable: changing what's in a file doesn't change its permissions.
</details>

<details><summary>Hint 1 for 2</summary>

Two lines with `echo`, `>` and `>>`, as in the example. Then you want `rwxr--r--`: which number is that?
</details>

<details><summary>Answer to 2</summary>

```
echo '#!/bin/bash' > when.sh
echo date >> when.sh
chmod 744 when.sh
ls -l when.sh
./when.sh
```

`744` is `rwxr--r--`. (`chmod u+x when.sh` followed by `chmod g-w when.sh` gets there too.)
</details>

### Part 5 · Permissions on a folder (15 min)

**The idea.** On a folder, the three letters mean different things (part 2's table):

- **`w`** decides whether you may **make, rename or delete** things inside it. Deleting a file depends on the folder's `w`, not the file's.
- **`x`** decides whether you may **go in** (`cd`) or reach anything inside, even a file you know the name of.
- **`r`** decides whether you may list the names.

**Worked example.**

```
you@laptop:~/rung3$ mkdir box
you@laptop:~/rung3$ touch box/a
you@laptop:~/rung3$ chmod u-w box
you@laptop:~/rung3$ ls -ld box
dr-xrwxr-x 2 you you 4096 Dec 14 09:30 box
you@laptop:~/rung3$ touch box/b
touch: cannot touch 'box/b': Permission denied
you@laptop:~/rung3$ rm box/a
rm: cannot remove 'box/a': Permission denied
you@laptop:~/rung3$ chmod u+w box
you@laptop:~/rung3$ chmod u-x box
you@laptop:~/rung3$ cd box
bash: cd: box: Permission denied
you@laptop:~/rung3$ cat box/a
cat: box/a: Permission denied
you@laptop:~/rung3$ chmod 755 box
```

Notice the group set kept its `w` while yours lost it. Only one set applies to you, and as owner it's the first, so the group's `w` doesn't help you.

**Try it.**

1. In `~/rung3`, make a folder `shared` that everyone may enter and list, but only you may add to. Which number? Check with `ls -ld shared`.
2. Predict: if a file has `rw-rw-rw-` but its folder has `r-xr-xr-x`, can you delete the file? Then test it with a folder and file of your own.

<details><summary>Answer to 1</summary>

`mkdir shared`, then `chmod 755 shared`. `ls -ld shared` starts `drwxr-xr-x`.
</details>

<details><summary>Answer to 2</summary>

No. Deleting changes the folder's list of names, so it needs `w` on the folder, whatever the file allows. `rm` says `Permission denied`. Put `w` back with `chmod u+w` on the folder.
</details>

### Part 6 · `sudo`: one command as the administrator (25 min)

**The idea.** `sudo command` runs that one command as **root**. Before it does, it asks for **your own** password (not root's), to check it's really you at the keyboard. Only members of the `sudo` group may use it.

On Ubuntu 26.04 the question looks like this, and each character you type shows as `*`. (Older Ubuntu showed nothing at all while you typed, which made many beginners think the keyboard had stopped.) In the practice shell, the password is `practice`.

```
[sudo: authenticate] Password: ********
```

`sudo` then remembers you for about 15 minutes, so the next `sudo` doesn't ask.

**When `sudo` is right:** changing the system itself. Installing software (R06), editing files in `/etc`, managing users and groups.

**When it's wrong:** anything in your home folder. If "Permission denied" appears in `~`, something has gone wrong (often an earlier `sudo`), and forcing it with `sudo` makes it worse: anything `sudo` makes belongs to root. Break it shows that.

**`sudo` and `>`.** In `sudo echo hi > /etc/file`, `sudo` covers only `echo`. The `>` is done by your own shell, as you, before `sudo` even starts. To write into a root-owned file, pipe into `tee`, a command that writes what it receives into a file (and to the screen): `echo hi | sudo tee /etc/file`.

**Worked example.**

```
you@laptop:~/rung3$ cat /etc/shadow
cat: /etc/shadow: Permission denied
you@laptop:~/rung3$ sudo head -n 1 /etc/shadow
[sudo: authenticate] Password: ********
root:*:20400:0:99999:7:::
you@laptop:~/rung3$ whoami
you
you@laptop:~/rung3$ sudo whoami
root
you@laptop:~/rung3$ sudo touch /etc/hello
you@laptop:~/rung3$ ls -l /etc/hello
-rw-r--r-- 1 root root 0 Dec 14 09:30 /etc/hello
```

The second `sudo` didn't ask for the password: it remembered. `/etc/hello` belongs to root, because root made it.

**Try it.** Predict before each one.

1. `ls /root`, then `sudo ls -a /root`. What changes?
2. Put the line `chama notes` into `/etc/hello` (it belongs to root, so you can't write it yourself). Check with `cat /etc/hello`.

<details><summary>Answer to 1</summary>

`ls /root` says `ls: cannot open directory '/root': Permission denied`. `sudo ls -a /root` lists it (in the practice shell, only `.` and `..`; on your laptop, a few hidden files).
</details>

<details><summary>Hint 1 for 2</summary>

`sudo echo chama notes > /etc/hello` fails: your shell opens the file, not `sudo`. Which command, run with `sudo` after a pipe, writes into a file?
</details>

<details><summary>Answer to 2</summary>

`echo chama notes | sudo tee /etc/hello`. `tee` also prints the line to the screen. `cat /etc/hello` then shows `chama notes`.
</details>

### Part 7 · Groups, and the Docker fault (15 min)

**The idea.** Joining a group needs `sudo`:

```
sudo usermod -aG docker you
```

`usermod` changes a user; `-aG docker` means **a**dd to the **G**roup docker, keeping the others. Always the two together: `-G` without `-a` **replaces** all your groups, taking you out of `sudo` too.

The catch: your groups are read **when you log in**, and every program you start afterwards, including each new terminal window, gets that list. Adding yourself to a group changes `/etc/group` straight away, but not the session you're already in. So:

- `groups` (no name) shows **this session's** groups: still without docker
- `groups you` reads **the file**: with docker
- until you log out and back in, anything needing the new group says "permission denied"

That's the old drill's fault 4. Docker lets in only members of `docker`; C01.M01 added you, but the running session didn't know yet. Logging out and in (or restarting) fixed it. `newgrp docker` is a shortcut that starts a new shell with the group active, in that one terminal only.

**Worked example.**

```
you@laptop:~/rung3$ sudo usermod -aG docker you
you@laptop:~/rung3$ groups
you adm cdrom sudo dip plugdev users lpadmin
you@laptop:~/rung3$ groups you
you : you adm cdrom sudo dip plugdev users lpadmin docker
you@laptop:~/rung3$ grep docker /etc/group
docker:x:984:you
```

The file has it; the session doesn't. (Docker's group number varies between computers.)

**Try it.**

1. In the practice shell: run `newgrp docker`, then `groups`. What changed?
2. On your laptop: run `groups`. Is `docker` there? If it is, C01.M01's `usermod` worked and you've logged in since. Explain, in your pilot log, why it wouldn't have shown before you logged out.

<details><summary>Answer to 1</summary>

`docker` now appears in `groups`, in this terminal only. Any other window still has the old list until you log out and back in.
</details>

### Break it (30 min)

Cause each fault **on purpose**, in `~/rung3` unless it says otherwise. For each one, write three lines in the box under it:

- what the shell said
- why
- the fix

Then open the check.

1. Make `try.sh` with `echo '#!/bin/bash' > try.sh` and `echo "echo it ran" >> try.sh`, then run `./try.sh`.

<details><summary>Check 1</summary>

`bash: ./try.sh: Permission denied`. You own it, but it has no `x`, so it can't be run. Fix: `chmod u+x try.sh`. (Many people try `sudo ./try.sh` here; it isn't a permission you lack as a person, it's a permission the file lacks.)
</details>

2. Now run it as `try.sh`, without `./`.

<details><summary>Check 2</summary>

`try.sh: command not found`. Without a path, the shell looks for a command by that name in a fixed list of folders, and `~/rung3` isn't one of them. Fix: `./try.sh`. R04 explains the list (`PATH`).
</details>

3. `sudo echo hi > /etc/motd-note`

<details><summary>Check 3</summary>

`bash: /etc/motd-note: Permission denied`, from `bash`, not `sudo`. Your own shell handles `>` before `sudo` runs, and you can't write in `/etc`. Fix: `echo hi | sudo tee /etc/motd-note`.
</details>

4. `sudo mkdir locked`, then `touch locked/x`

<details><summary>Check 4</summary>

`touch: cannot touch 'locked/x': Permission denied`, in your own home folder. `ls -l` shows why: `locked` belongs to `root root` with `rwxr-xr-x`, because root made it. Fix: `sudo chown you:you locked` gives it back to you (`chown` changes the owner, and only root may give a file away). Better still: never use `sudo` in your home folder.
</details>

5. Run `sudo -k` (forget the password), then `sudo whoami`, and type a wrong password once, then the right one.

<details><summary>Check 5</summary>

`sudo: Authentication failed, try again.` and the question comes back. After three wrong tries in a row, `sudo` gives up and you run it again. On your laptop it's your login password; nothing appears on the screen apart from the `*`s.
</details>

6. `chmod 644 /etc/passwd`

<details><summary>Check 6</summary>

`chmod: changing permissions of '/etc/passwd': Operation not permitted`. Only a file's owner (or root) may change its permissions, and `/etc/passwd` is root's. "Operation not permitted" is the owner rule; "Permission denied" is the r/w/x rule. Fix: leave it; there's no reason to change it.
</details>

7. `mkdir den`, `chmod u-x den`, then `cd den`

<details><summary>Check 7</summary>

`bash: cd: den: Permission denied`. A folder needs `x` to be entered. Fix: `chmod u+x den` (or `chmod 755 den`).
</details>

8. `usermod -aG docker you` (without `sudo`)

<details><summary>Check 8</summary>

`usermod: Permission denied.` and `usermod: cannot lock /etc/passwd; try again later.` Changing users changes files in `/etc` that only root may write. Fix: `sudo usermod -aG docker you`. The second line sounds like the file is busy, but the first line is the real reason: read errors from the top when there are several.
</details>

9. `sudo usermod -aG docker you`, then `groups`

<details><summary>Check 9</summary>

No error, and no `docker` in the list. The session's groups were read at login. `groups you` shows the file has it. Fix: log out and back in (on the laptop), or `newgrp docker` for this terminal only. This is the old drill's fault 4.
</details>

10. The silent one: `chmod 777 notes.txt`, then `ls -l notes.txt`

<details><summary>Check 10</summary>

No error: `-rwxrwxrwx`. Every user on the machine, and any program running as them, may now change or delete what's in it, and run it. `777` is what people type when they're tired of "Permission denied", and it's how files get damaged and servers broken into. Fix: `chmod 644 notes.txt`, and find out which permission was actually missing.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Who**

| | |
|---|---|
| `whoami` · `id` · `groups` | your user · with numbers and groups · just the groups (this session) |
| `/etc/passwd` · `/etc/group` | the users · the groups and who's in them |
| root | the administrator, user 0, may do anything |

**What**

| | |
|---|---|
| `-rwxr-xr--` | type, then user, group, others: read, write, execute |
| `r` `w` `x` on a folder | list · make/delete inside · go in |
| `chmod u+x f` · `chmod 644 f` | in letters · in numbers (r 4, w 2, x 1) |
| `644` `600` `755` `700` | normal file · private file · program or open folder · private |
| `./script.sh` | run a file here; it needs `x` |

**Root, for one command**

| | |
|---|---|
| `sudo command` | as root, after your password; remembered about 15 minutes |
| `echo x \| sudo tee file` | write into a root-owned file (`sudo` doesn't cover `>`) |
| `sudo usermod -aG grp you` | join a group; takes effect at the next login |
| `sudo chown you:you f` | give a file back to yourself |

**Three habits**

1. Read "Permission denied" as a question: who owns it, which set of three is mine, which letter is missing?
2. No `sudo` in your home folder.
3. Never `chmod 777`.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself.

1. From home, make a folder `cold3`, and go into it.
2. Make a script `report.sh` that prints `Report` and then the date. Make it runnable only by you, and unreadable to anyone else.
3. Make `shared.txt` that everyone may read but only you may change.
4. Make `secret.txt` that only you may read or change.
5. Predict the first ten characters of each line, then check with `ls -l`. Run `./report.sh`.

<details><summary>What ls -l should start with</summary>

```
-rwx------ … report.sh
-rw------- … secret.txt
-rw-r--r-- … shared.txt
```

`report.sh` is `700`, `secret.txt` is `600`, `shared.txt` is `644`. `report.sh` was made with `echo '#!/bin/bash' > report.sh`, `echo echo Report >> report.sh` and `echo date >> report.sh`.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a design of your own.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"When the computer says 'Permission denied', how do you work out why, and when is `sudo` the right fix?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** Find your user number and the number of the `sudo` group, two ways each.
- **Part 2.** Read `drwxr-x---` aloud as sentences: who may list it, who may enter it, who may make things in it.
- **Part 3.** Give the numbers for `rw-rw-r--`, `rwx------` and `r--r--r--`, then the letters for `750`.
- **Part 4.** Make a script that prints your name and the folder you're in (`pwd`), and run it. Then take away its `x` and say what happens.
- **Part 5.** Make a folder you may enter but not list (`chmod 300`), and see what `ls` and `cd` each do.
- **Part 6.** Write a line into a root-owned file without `sudo echo … >`. Then say why the obvious way fails.
- **Part 7.** Explain, in three sentences, why Docker said "permission denied" right after `sudo usermod -aG docker you`.

### Self-check quiz C00.Q03

1. What do `whoami`, `id` and `groups` each show?
2. Which file lists the groups and their members?
3. In `-rw-r----- 1 root shadow … /etc/shadow`, who may read the file, and who may change it?
4. On a folder, what do `w` and `x` each allow?
5. What permission letters do `644` and `750` give?
6. Write a `chmod` in letters that lets the group change a file but stops others reading it.
7. `./hello.sh` says "Permission denied", and you own the file. What's missing, and how do you add it?
8. Why does typing `hello.sh` (without `./`) say "command not found"?
9. Whose password does `sudo` ask for, and how long does it remember it?
10. Why does `sudo echo hi > /etc/x` still say "Permission denied", and what works instead?
11. You used `sudo mkdir` in your home folder, and now `touch` inside it is refused. Why, and what's the fix?
12. After `sudo usermod -aG docker you`, `groups` doesn't list docker. Why, and what fixes it?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q03 ≥ 80%.

**Then, outside:** Shotts, chapter 9, "Permissions", on Sun 20 Dec, as reference. ALX's project "Shell, permissions" comes on Sat 2 Jan, after R05 (it needs Git for the checker), together with "Shell, basics" for R01. Both are HAMWE plan items with those dates.

---

## [C00.R04] Where commands come from: variables, `PATH`, `~/.bashrc`

**Time:** about 3 h over three or four sittings. **AI:** explains only (lesson zero, part 4).
**You need:** R01 to R03.
**Practice:** the practice shell in HAMWE, which already has this lesson's files in `~/rung4`. Then your laptop's terminal.

**Learning outcomes.** By the end, without help, you can:

1. **Make** a variable in the shell, use its value with `$`, and say what double and single quotes do to it.
2. **Say** what an environment variable is, list them, and use `export` so that a script can see one.
3. **Explain** how the shell finds the program for a command, using `PATH`, and check it with `which` and `type`.
4. **Make** your own command: a script you can run by name from any folder.
5. **Keep** a setting in `~/.bashrc`, and say which terminals get it and when.
6. **Diagnose** "command not found" after an edit, a broken `PATH`, the wrong copy of a program running, and a variable a script can't see. Two of these are the old drill's fault 3 and its "open a new terminal".

### Why this lesson (5 min)

R03's Break it ended with `try.sh: command not found`, and R01 promised to explain how typing `uv` finds a program hidden in `~/.local/bin`. Both come down to one list of folders, called `PATH`.

C01.M01 told you three times to "open a new terminal", and its fault 3 was the wrong Node running. Both are this lesson too. A terminal reads its settings once, when it starts, so a change you save doesn't reach a terminal that's already open.

After this rung you can read the last ten lines of your `~/.bashrc` and say what each one does, and you can make commands of your own.

### Part 1 · Variables: a name for a value (15 min)

**The idea.** The shell can keep a value under a name, like Python does. Three rules:

- Make one with `name=value`, with **no spaces** around `=`.
- Use it with `$name`. The `$` means "the value of". Write `${name}` when letters follow straight after the name.
- A name that was never set gives nothing at all, not an error.

Quotes decide whether `$` works:

| Written | `$name` inside | Example, with `chama=Umoja` |
|---|---|---|
| `"double quotes"` | replaced by the value | `"Welcome to $chama"` gives `Welcome to Umoja` |
| `'single quotes'` | kept exactly as typed | `'Welcome to $chama'` gives `Welcome to $chama` |

A value with spaces needs quotes when you set it: `meeting="Saturday 10am"`.

**Worked example.**

```
you@laptop:~$ chama=Umoja
you@laptop:~$ echo $chama
Umoja
you@laptop:~$ echo "Welcome to $chama"
Welcome to Umoja
you@laptop:~$ echo 'Welcome to $chama'
Welcome to $chama
you@laptop:~$ echo "$chamas" "${chama}s"
 Umojas
you@laptop:~$ meeting="Saturday 10am"
you@laptop:~$ echo "Next meeting: $meeting"
Next meeting: Saturday 10am
```

`$chamas` asked for a variable called `chamas`, which doesn't exist, so it gave nothing. That's why the last line but two starts with a space. `${chama}s` asked for `chama`, then added an `s`.

**Try it.** Predict each line, then run it.

1. Run these three, one at a time:
```
place=Nakuru
echo "Meeting in $place"
echo 'Meeting in $place'
```
2. Make a variable `members` holding `12`, and print the line `Umoja has 12 members` using both `$chama` and `$members`.

<details><summary>Answer to 1</summary>

```
Meeting in Nakuru
Meeting in $place
```
</details>

<details><summary>Hint 1 for 2</summary>

`members=12`, then one `echo` with double quotes around the whole line.
</details>

<details><summary>Answer to 2</summary>

```
members=12
echo "$chama has $members members"
```

If you closed the shell since the example, set `chama=Umoja` again first: a variable lasts only as long as the shell that made it.
</details>

### Part 2 · The environment: variables every program gets (20 min)

**The idea.** Some variables are set before you type anything. Five you'll meet often:

| Variable | Holds |
|---|---|
| `HOME` | your home folder, `/home/you` (`~` is short for it) |
| `USER` | your user name |
| `PWD` | the folder you're in (it's what `pwd` prints) |
| `SHELL` | your shell, `/bin/bash` |
| `PATH` | where to look for commands (part 3) |

These are **environment variables**. Every program the shell starts gets a copy of them, which is how a program knows your home folder or your language. `env` lists them, one `NAME=value` a line; `printenv NAME` prints one.

A variable you make yourself, like `chama`, stays inside **this shell**. Programs you start, including your own scripts, don't get it. `export` adds it to the environment, and from then on every program started from this shell gets a copy.

A script runs in a **new** bash, which starts with only the environment. That's why it can't see a plain variable. By habit, environment variables have names in capitals.

**Worked example.** `~/rung4/show.sh` prints one variable:

```
you@laptop:~$ cd ~/rung4
you@laptop:~/rung4$ cat show.sh
#!/bin/bash
echo "chama is: $chama"
you@laptop:~/rung4$ ./show.sh
chama is: 
you@laptop:~/rung4$ export chama
you@laptop:~/rung4$ ./show.sh
chama is: Umoja
you@laptop:~/rung4$ printenv chama
Umoja
```

The first run printed nothing after the colon. `chama` existed in your shell (part 1 made it), but the script's new bash never got it. After `export`, it did.

`export chama=Umoja` makes and exports in one step.

**Try it.**

1. Predict, then run `echo "$USER lives in $HOME"`.
2. Run `env`. Find `HOME`, `USER` and `PATH` in the list. How many lines is it? (R02's `wc -l` can count them for you.)
3. Run `chama=Harambee ./show.sh`, then `echo $chama`. Predict both first.

<details><summary>Answer to 1</summary>

`you lives in /home/you`
</details>

<details><summary>Answer to 2</summary>

`env | wc -l` counts them. In the practice shell it's about ten. On your laptop it's a few dozen: the desktop adds many of its own.
</details>

<details><summary>Answer to 3</summary>

`./show.sh` prints `chama is: Harambee`, and then `echo $chama` still prints `Umoja`. A `NAME=value` written in front of a command applies to that one command only.
</details>

### Part 3 · `PATH`: where the shell looks for commands (20 min)

**The idea.** A command is a program, and a program is a file (R01, part 3). When you type a name like `ls`, the shell has to find the file. It does it like this:

1. If the name has a `/` in it (`./try.sh`, `/usr/bin/ls`), that's the file. No search.
2. If it's built into bash (`cd`, `echo`, `export`), bash does it itself. There is no file.
3. Otherwise it looks in each folder listed in `PATH`, **in order**, and runs the **first** file of that name it finds.
4. If no folder has it: "command not found".

`PATH` is one line of folders joined by `:`.

Two commands tell you what a name will run:

- `which NAME` prints the file the search finds. It knows only files, so for `cd` it prints nothing.
- `type NAME` says what bash will really do: a builtin, an alias (a short name for a longer command, part 6), or a file.

Bash also **remembers** where it found each command, so it doesn't search again every time. `type` then says the command is "hashed".

**Worked example.**

```
you@laptop:~/rung4$ cd
you@laptop:~$ echo $PATH
/home/you/.local/share/fnm:/home/you/.local/bin:/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin:/usr/games:/usr/local/games:/snap/bin
you@laptop:~$ which ls
/usr/bin/ls
you@laptop:~$ which uv
/home/you/.local/bin/uv
you@laptop:~$ type cd
cd is a shell builtin
you@laptop:~$ type ls
ls is aliased to `ls --color=auto'
you@laptop:~$ which cd
you@laptop:~$
```

Read `PATH` left to right: fnm's folder, then `~/.local/bin`, then the system's folders. On your laptop it starts with one more folder that fnm makes for each terminal (`/run/user/1000/fnm_multishells/…`); the rest should match.

That answers R01's question. uv's installer put `uv` in `~/.local/bin`, and that folder is in `PATH`, so `uv` works from anywhere. It also answers R03's: `~/rung3` isn't in `PATH`, so `try.sh` is "not found", and `./try.sh` works because the `/` turns off the search.

On Ubuntu `/bin` is a link to `/usr/bin`, so `which -a ls` (`-a`: all, not just the first) finds the same file twice:

```
you@laptop:~$ which -a ls
/usr/bin/ls
/bin/ls
```

**Try it.** Predict before each one.

1. `which python3 grep`. Where do both live?
2. `type echo`, then `which echo`. Why do they give different answers?
3. How many folders are in your `PATH`? Count the `:`s.

<details><summary>Answer to 1</summary>

`/usr/bin/python3` and `/usr/bin/grep`: the system's folder for programs.
</details>

<details><summary>Answer to 2</summary>

`type echo` says `echo is a shell builtin`; `which echo` prints `/usr/bin/echo`. Both exist. Bash uses its builtin first, so the file is only used when something other than bash runs `echo`. `which` doesn't know about builtins, so it shows the file. That's why `type` is the one to trust.
</details>

<details><summary>Answer to 3</summary>

Eleven in the practice shell: ten colons, so eleven folders. On your laptop, one more (fnm's per-terminal folder).
</details>

### Part 4 · Your own commands (20 min)

**The idea.** Put a runnable script in a folder that's on `PATH`, and its name becomes a command you can type anywhere. `~/.local/bin` is already on your `PATH`, so it's the place for small tools of your own.

Three habits for commands:

- No `.sh` on the end. Command names are short words: `habari`, not `habari.sh`.
- Use a name nothing else uses. `which name` should print nothing before you start.
- Make the file with **single quotes** around any line that has a `$`, so the `$` is written into the file and the value is looked up when the script runs. With double quotes, the shell would put today's value in instead.

A script can take words after its name, like any command: `$1` is the first word, `$2` the second.

**Worked example.**

```
you@laptop:~$ which habari
you@laptop:~$ echo '#!/bin/bash' > ~/.local/bin/habari
you@laptop:~$ echo 'echo "Habari, $1. You are in $PWD"' >> ~/.local/bin/habari
you@laptop:~$ chmod u+x ~/.local/bin/habari
you@laptop:~$ cd /tmp
you@laptop:/tmp$ habari Akinyi
Habari, Akinyi. You are in /tmp
you@laptop:/tmp$ which habari
/home/you/.local/bin/habari
you@laptop:/tmp$ cd
```

`which habari` printed nothing first: the name was free. The script needed `x` (R03) and a folder on `PATH`; then `habari` worked from `/tmp`. `$PWD` came from the environment, which is why the script knew where you were.

**Try it.**

1. Run `habari` with no name after it. Predict the line first.
2. Make a command `members` that prints the lines in `~/rung2/members.txt` if your practice shell still has R02's files; if not, make it print `Umoja: 12 members`. Run it from `/tmp`, then check it with `which members`.

<details><summary>Answer to 1</summary>

`Habari, . You are in /home/you`. `$1` is empty when no word follows the command.
</details>

<details><summary>Hint 1 for 2</summary>

Three lines, as in the example: `echo '#!/bin/bash' > ~/.local/bin/members`, then a line with the command, then `chmod u+x`.
</details>

<details><summary>Answer to 2</summary>

```
echo '#!/bin/bash' > ~/.local/bin/members
echo 'echo "Umoja: 12 members"' >> ~/.local/bin/members
chmod u+x ~/.local/bin/members
cd /tmp
members
which members
```

`which members` prints `/home/you/.local/bin/members`. With R02's file, the second line is `echo 'cat ~/rung2/members.txt' >> ~/.local/bin/members`.
</details>

### Part 5 · Two programs, one name: the first on `PATH` wins (20 min)

**The idea.** Two folders on `PATH` can hold a program with the same name: two versions of Node, or of Python. The shell runs the one in the folder that comes **first**. To make a folder win, put it at the **front** of `PATH`, keeping the rest:

```
export PATH="$HOME/some/folder:$PATH"
```

Read it right to left: take the current `PATH`, put the new folder and a `:` in front, and store that as the new `PATH`. Leaving out `:$PATH` throws the old list away (Break it shows what happens). Use `$HOME`, not `~`: inside double quotes `~` stays a plain `~`, which isn't a folder.

`~/rung4` has two versions of a pretend tool, `chama-report`, in `v1` and `v2`.

**Worked example.**

```
you@laptop:~$ cd ~/rung4
you@laptop:~/rung4$ chama-report
chama-report: command not found
you@laptop:~/rung4$ export PATH="$HOME/rung4/v1:$PATH"
you@laptop:~/rung4$ chama-report
chama-report 1.0
you@laptop:~/rung4$ export PATH="$HOME/rung4/v2:$PATH"
you@laptop:~/rung4$ chama-report
chama-report 2.0, with loans
you@laptop:~/rung4$ which -a chama-report
/home/you/rung4/v2/chama-report
/home/you/rung4/v1/chama-report
```

Both are still on `PATH`; `v2` won because it's now first. `which -a` lists them in the order the shell finds them. When the wrong version of something runs, `which -a` (or `type -a`) is the first thing to type.

This change lasts only while this shell is open. Part 6 keeps a setting for good.

**Try it.**

1. Predict what `type chama-report` says now, then run it.
2. Without closing the shell, make `v1` win again. Check with `chama-report`.

<details><summary>Answer to 1</summary>

`chama-report is hashed (/home/you/rung4/v2/chama-report)`. Bash found it in `v2` on the last run and remembered the place.
</details>

<details><summary>Hint 1 for 2</summary>

Put `v1` in front again. Bash forgets the places it remembered whenever `PATH` changes.
</details>

<details><summary>Answer to 2</summary>

`export PATH="$HOME/rung4/v1:$PATH"`, then `chama-report` prints `chama-report 1.0`. `v1` is now on `PATH` twice, which does no harm: the first copy is the one that counts.
</details>

### Part 6 · Making it last: `~/.bashrc` (25 min)

**The idea.** Everything you've set so far disappears when the terminal closes. When a terminal starts, its bash first runs the lines in **`~/.bashrc`**, a script of settings in your home folder. A setting written there reaches every terminal you open **afterwards**.

It doesn't reach a terminal that's already open: that one read `~/.bashrc` when it started. To use a new line in an open terminal, do one of these:

| Do | What happens |
|---|---|
| open a new terminal (Ctrl + Alt + T) | a new bash reads `~/.bashrc` from the start |
| `source ~/.bashrc` | this shell runs the file's lines again, now |
| `exec bash` | this shell is swapped for a new one, which reads it |

`source` runs a file's lines in **this** shell, not in a new one as `./script` does, so its variables stay. `.` (a dot) is short for `source`.

The end of your `~/.bashrc` already has lines that tools added:

```
you@laptop:~/rung4$ cd
you@laptop:~$ tail -n 10 ~/.bashrc
alias l='ls -CF'

. "$HOME/.local/bin/env"

# fnm
FNM_PATH="/home/you/.local/share/fnm"
if [ -d "$FNM_PATH" ]; then
  export PATH="$FNM_PATH:$PATH"
  eval "$(fnm env --shell bash)"
fi
```

- `alias l='ls -CF'` makes `l` short for `ls -CF`. Ubuntu's `~/.bashrc` sets a few: `ll` is the useful one (`ls -alF`).
- `. "$HOME/.local/bin/env"` was added by uv's installer. It sources a small file that puts `~/.local/bin` in front of `PATH`, unless it's already there. That's how `uv` got on your `PATH`, and why C01.M01 said "open a new terminal" after installing it.
- The `fnm` lines were added by fnm's installer. They put fnm's folder in front of `PATH`, and then run what `fnm env` prints: more settings, including fnm's own folder for this terminal. (The practice shell skips that last line.)

Yours may differ a little.

**Adding a line.** Add with `>>`, never `>`: one `>` would replace the whole file with your one line. Use single quotes, so `$` is written into the file as typed. On your laptop you can also edit it in **nano**: `nano ~/.bashrc`, arrow down to the end, type, then Ctrl + O and Enter to save, Ctrl + X to leave. The practice shell has no editor, so use `echo`.

**Worked example.**

```
you@laptop:~$ echo 'export CHAMA_NAME="Umoja"' >> ~/.bashrc
you@laptop:~$ echo "alias rung4='cd ~/rung4'" >> ~/.bashrc
you@laptop:~$ tail -n 2 ~/.bashrc
export CHAMA_NAME="Umoja"
alias rung4='cd ~/rung4'
you@laptop:~$ echo "[$CHAMA_NAME]"
[]
you@laptop:~$ source ~/.bashrc
you@laptop:~$ echo "[$CHAMA_NAME]"
[Umoja]
you@laptop:~$ rung4
you@laptop:~/rung4$
```

The lines were in the file, but this shell hadn't read them until `source`. The alias line used double quotes outside because the line itself has single quotes inside; there's no `$` in it, so that's safe.

**In the practice shell,** `bash` on its own starts a new shell inside the current one, which reads `~/.bashrc` the way a new terminal does; `exit` goes back. On your laptop, open a new terminal instead.

**The old drill's fault 3.** "Inside a project whose `.node-version` says `24`, `node -v` prints `v22.x`." fnm chooses which Node is first on `PATH`. With `--use-on-cd` on its `~/.bashrc` line (`eval "$(fnm env --use-on-cd --shell bash)"`), it switches whenever you `cd` into a folder with a `.node-version`. The line in the practice shell's `~/.bashrc` has no `--use-on-cd`, so there fnm would never switch; check yours with `tail ~/.bashrc`. And a fixed line still does nothing in a terminal that was open before the change. The fix: correct the line, then `exec bash` (or a new terminal), then `cd` into the folder again. Node itself comes back in Stage 4; the lesson for now is how settings reach a shell.

**Try it.**

1. Type `bash`. In the new shell, predict `echo $CHAMA_NAME` and `type rung4`. Then `exit`.
2. Run `colour=green`, then `bash`, then `echo "[$colour]"`. Predict first. Then `exit`.
3. Add a line to `~/.bashrc` that puts `~/rung4/v2` in front of `PATH`. Check it in a new shell with `chama-report`.

<details><summary>Answer to 1</summary>

`Umoja`, then:

```
rung4 is aliased to `cd ~/rung4'
```

The new shell read `~/.bashrc` when it started.
</details>

<details><summary>Answer to 2</summary>

`[]`. The new shell starts from the environment and `~/.bashrc`, and `colour` was a plain variable of the first shell. Try `echo $chama` in a new shell too: you exported it in part 2, so it comes through. That's the difference `export` makes.
</details>

<details><summary>Hint 1 for 3</summary>

The line is part 5's `export` line. Wrap it in single quotes and add it with `echo … >> ~/.bashrc`.
</details>

<details><summary>Answer to 3</summary>

```
echo 'export PATH="$HOME/rung4/v2:$PATH"' >> ~/.bashrc
bash
chama-report
exit
```

The new shell prints `chama-report 2.0, with loans`.
</details>

### Break it (30 min)

Cause each fault **on purpose** in the practice shell. Press **Reset** before you start, to begin from a fresh shell. For each fault, write three lines in the box under it:

- what the shell said (or did)
- why
- the fix

Then open the check.

1. `name = Wanjiku`

<details><summary>Check 1</summary>

`name: command not found`. With spaces, the shell reads `name` as a command and `=` and `Wanjiku` as its arguments. Fix: `name=Wanjiku`, no spaces.
</details>

2. `echo 'Habari, $USER'`

<details><summary>Check 2</summary>

No error: it prints `Habari, $USER`. Single quotes keep `$` as typed. Fix: `echo "Habari, $USER"`.
</details>

3. `amount=500`, then `echo "Total: $amountKSh"`

<details><summary>Check 3</summary>

No error: it prints `Total: `. The shell read the name as `amountKSh`, which doesn't exist, so it gave nothing. Fix: `echo "Total: ${amount}KSh"`, or a space: `"Total: $amount KSh"`.
</details>

4. `cd ~/rung4`, `chama=Umoja`, then `./show.sh`

<details><summary>Check 4</summary>

No error: `chama is: ` with nothing after it. The script runs in a new bash, which gets only the environment, and `chama` wasn't exported. Fix: `export chama`, then run it again.
</details>

5. `export PATH=~/rung4/v1`, then `ls`

<details><summary>Check 5</summary>

```
Command 'ls' is available in the following places
 * /bin/ls
 * /usr/bin/ls
The command could not be located because '/bin:/usr/bin' is not included in the PATH environment variable.
ls: command not found
```

Without `:$PATH` the old list was thrown away, so only `~/rung4/v1` is searched. Every program is "not found", while builtins like `cd` and `echo` still work. Ubuntu notices the program exists and says which folders are missing.

Fix, for this terminal: `export PATH=/usr/bin:/bin:$PATH`. (`/usr/bin/ls` also works meanwhile: with a `/`, there's no search.) On your laptop, closing this terminal and opening a new one also fixes it, because the change was never saved. `bash` or `exec bash` don't: a shell started from this one copies this one's broken `PATH`.
</details>

6. Press **Reset**. Then `export PATH="~/rung4/v1:$PATH"` and `chama-report`

<details><summary>Check 6</summary>

`chama-report: command not found`. Inside double quotes `~` isn't replaced: `echo $PATH` shows a folder literally called `~/rung4/v1` at the front, which doesn't exist. Fix: `export PATH="$HOME/rung4/v1:$PATH"`.
</details>

7. Press **Reset**. Run `echo 'export CHAMA_NAME="Umoja"' >> ~/.bashrc`, then `echo $CHAMA_NAME` straight away.

<details><summary>Check 7</summary>

An empty line. The line is in the file, but this shell read `~/.bashrc` when it started, before you added it. This is C01.M01's "open a new terminal". Fix: `source ~/.bashrc` (or `exec bash`, or a new terminal).
</details>

8. `cp ~/.bashrc ~/rung4/test-rc`, then `echo "export PATH=$HOME/tools:$PATH" >> ~/rung4/test-rc`, then `tail -n 1 ~/rung4/test-rc`

<details><summary>Check 8</summary>

No error, but the line in the file is the whole of today's `PATH`, written out in full: `export PATH=/home/you/tools:/home/you/.local/share/fnm:…`. With double quotes, `$HOME` and `$PATH` were replaced before `echo` ran. A `PATH` frozen like that stops following changes made earlier in the file, and grows a copy each time it's sourced. Fix: single quotes, `echo 'export PATH="$HOME/tools:$PATH"' >> …`. That's why this one used a copy: on your laptop you'd open `~/.bashrc` in nano and delete the bad line.
</details>

9. Make part 4's `habari` command again if Reset removed it, then run `sudo habari`

<details><summary>Check 9</summary>

`sudo: habari: command not found`, even though `habari` works without `sudo`. `sudo` doesn't use your `PATH`: it searches its own fixed list of system folders, so commands in `~/.local/bin` aren't found. Fix: don't use `sudo` for your own scripts. If one really needs root, give its path: `sudo ~/.local/bin/habari`.
</details>

10. Press **Reset**. `cd ~/rung4`, `export PATH="$HOME/rung4/v1:$PATH"`, `export PATH="$HOME/rung4/v2:$PATH"`, `chama-report`, then `rm v2/chama-report`, then `chama-report` again.

<details><summary>Check 10</summary>

`bash: /home/you/rung4/v2/chama-report: No such file or directory`, though `v1`'s copy is still on `PATH`. Bash remembered where it found `chama-report` last time, and went straight back there. Fix: `hash -r` makes bash forget the places it remembered; then `chama-report` finds `v1`'s copy. A new terminal also starts with nothing remembered. This one bites after you uninstall or move a program.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Variables**

| | |
|---|---|
| `name=value` | make one; no spaces around `=` |
| `$name` · `${name}s` | its value · its value, then letters |
| `"…$name…"` · `'…$name…'` | replaced · kept as typed |
| `export NAME` | into the environment: programs and scripts get a copy |
| `env` · `printenv NAME` | list the environment · one variable |

**Finding commands**

| | |
|---|---|
| `PATH` | the folders searched for commands, in order; the first match wins |
| a `/` in the name | no search: that file is run |
| `which -a name` | every file of that name on `PATH`, in order |
| `type name` | what bash will really run: builtin, alias or file |
| `export PATH="$HOME/x:$PATH"` | put a folder in front, keeping the rest |
| `hash -r` | forget where commands were found |

**Settings that last**

| | |
|---|---|
| `~/.bashrc` | run by every new terminal, when it starts |
| `source ~/.bashrc` | run it again in this shell, now |
| `exec bash` · a new terminal | a fresh shell that reads it |
| `~/.local/bin` | your own commands; it's on `PATH` already |
| `alias ll='ls -alF'` | a short name for a longer command |

**Three habits**

1. After editing `~/.bashrc`: `source` it, or open a new terminal. Old terminals don't change.
2. Add to `~/.bashrc` with `>>` and single quotes, never `>`.
3. When the wrong version runs, ask `which -a` before anything else.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. Press **Reset** first.

1. Make a command `chama-hi` in `~/.local/bin` that prints `Habari from Umoja, Akinyi` when run as `chama-hi Akinyi`, taking the chama's name from a variable `CHAMA_NAME` and the person's from the word after the command.
2. Make `CHAMA_NAME=Umoja` visible to it, and run it from `/tmp`.
3. Make the variable permanent, and prove it in a new shell (`bash`), from `/tmp`.
4. Say, without running anything, what `type chama-hi` will print in that new shell.

<details><summary>One way to do it</summary>

```
echo '#!/bin/bash' > ~/.local/bin/chama-hi
echo 'echo "Habari from $CHAMA_NAME, $1"' >> ~/.local/bin/chama-hi
chmod u+x ~/.local/bin/chama-hi
export CHAMA_NAME=Umoja
cd /tmp
chama-hi Akinyi
echo 'export CHAMA_NAME=Umoja' >> ~/.bashrc
bash
cd /tmp
chama-hi Akinyi
```

In the new shell, `type chama-hi` prints `chama-hi is /home/you/.local/bin/chama-hi`. It says "hashed" only after the command has run once in that shell.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a command of your own.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"When I type a command's name, how does the shell find the program, and why does a fix sometimes need a new terminal?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** Set `town=Kisumu`, then print `Kisumu's market` and `Kisumu market` from it. Then print the line `$town is a variable` exactly.
- **Part 2.** Show that a script can't see a plain variable and can see an exported one, with a two-line script of your own.
- **Part 3.** For `cd`, `ls`, `uv` and `ll`, say what `type` will print, then check.
- **Part 4.** Make a command `today` that prints `Today is` and then the date. Run it from `/tmp`.
- **Part 5.** Make a folder `~/mine` with your own `chama-report` that prints `mine`, and make it win over `v1` and `v2`. Prove it with `which -a`.
- **Part 6.** Add an alias `cdc` for `cd ~/code` to `~/.bashrc`, and use it in this terminal without opening a new one.

### Self-check quiz C00.Q04

1. Why does `name = Wanjiku` fail, and what's the fix?
2. With `chama=Umoja`, what do `echo "$chama"` and `echo '$chama'` print?
3. What does `echo "$chamas"` print with only `chama` set, and how do you print `Umojas`?
4. What's the difference between a plain variable and an environment variable?
5. Your script prints an empty value for a variable you set a moment ago. What's the likely cause, and the fix?
6. What is `PATH`, and in what order is it searched?
7. Why does `try.sh` say "command not found" when `./try.sh` works?
8. `which cd` prints nothing. Why? Which command would tell you what `cd` is?
9. Write the line that puts `~/tools` in front of `PATH` without losing anything.
10. You added a line to `~/.bashrc`, but your open terminal doesn't have it. Why, and name two ways to fix it.
11. After `export PATH=~/tools`, `ls` says "command not found". What happened, and how do you get `ls` back in this terminal?
12. The wrong version of a program runs. What do you type first, and what are you looking for?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q04 ≥ 80%.

**Then, outside:** Shotts, chapter 11, "The Environment", on Sun 27 Dec, as reference. ALX's project "Shell, init files, variables and expansions" comes on Sat 30 Jan. It also asks for arithmetic with `$(( ))` and a few other expansions this rung doesn't cover; Shotts' chapter 7 has them. Both are HAMWE plan items with those dates.

---

## [C00.L01] Lesson zero, full: how to learn here, for every track

**Time:** about 1.5 h over one or two sittings. **AI:** explains only, except where part 4 says otherwise.
**You need:** a week or two of rungs behind you, so the rules below describe things you've already met.

**Learning outcomes.** By the end, without help, you can:

1. **Explain** why pulling an answer from memory, spread out over days, beats reading it again, and why being wrong first helps.
2. **Say** what each step of a lesson is for, and what HAMWE needs for each level, Familiar to Mastered.
3. **Use** the hint ladder, and say what counts as needed help and what happens next.
4. **Choose** the right AI mode for a task, in a lesson or in a product, and name the work you never hand over.
5. **Write** cards that are worth reviewing, and review them well.
6. **Run** an explain-back and score it.
7. **Plan** a week that keeps the habits going when a day goes wrong.

This lesson is the full version of lesson zero (C00.L00). It replaces C01.M03, and it serves every track: Software, Structural, AI, Entrepreneurship, Hazina.

### Why this lesson (5 min)

The short lesson zero gave you the rules for the pilot. You've now used them for two weeks: predicting, hints, needed help, comebacks, the pilot log. This lesson says why each rule is there, so you can keep them when nobody's checking, and so you can judge new material (a course, a book, a video) by the same standard.

C01.M01 failed for two reasons: the lesson was too steep, and the learning system was taught after the lesson that needed it. The ramps fix the first. This fixes the second.

### Part 1 · How memory works, in one page (15 min)

**The idea.** Five findings from learning science, each with strong evidence, run through everything in HAMWE.

| Finding | What it means | Where HAMWE uses it |
|---|---|---|
| **Retrieval** | Pulling an answer out of your own head strengthens it far more than reading it again. | Predict before you run, the end check, cards, Do it cold |
| **Spacing** | The same practice spread over days lasts much longer than in one block. Recalling something just as it starts to fade works best. | Comebacks after three days, cards on a schedule, outside practice weeks after the rung |
| **Trying first** | Having a go before you're shown, even wrongly, makes the answer stick better when it comes, as long as it does come. | Predict, Estimate first, hints before the answer |
| **Mixing** | Practice that mixes kinds of problem teaches you to tell them apart. | Reviews from several lessons in one sitting, Break it |
| **Explaining** | Putting an idea in your own words shows you where it's thin. | The explain-back, your lines in the one-page summary |

The trap is that the methods that work **feel** worse. Re-reading feels smooth because the page is familiar; recall feels hard because it is. That ease is the **illusion of knowing**: it's how you can read a lesson twice and still fail its quiz. A hard recall that half-works teaches more than an easy re-read.

Two more facts matter for planning. Sleep is when a day's learning is consolidated, so a late night before an end check costs more than it gains. And memory fades fastest in the first days after learning, which is why the first comeback comes after three days, not three weeks.

**Worked example.** Three ways to spend four hours on one rung:

- **A:** read it four times on Saturday.
- **B:** do the parts on Monday and Tuesday, Do it cold on Thursday, cards over the next weeks.
- **C:** read it once on Saturday, then do the end check straight after.

A month later, B keeps the most by far: its recall is spread out, and each recall came after some forgetting. A feels the most thorough, and keeps the least. C's end check is retrieval, but all in one sitting, so it fades quickly after.

**Try it.**

1. Think of the rung you know best so far and the one you know least well. For each, write how you spent your time on it, using the five findings. What does the difference suggest?

<details><summary>Answer to 1</summary>

There's no single right answer. Most people find the one they know best had more recall in it (predicting, Do it cold, a comeback) and more days between sittings, and the weaker one was read once or twice in a block. If yours says the opposite, note it in the pilot log: it's useful.
</details>

### Part 2 · A lesson, end to end (15 min)

**The idea.** Every lesson has the same steps, and each one is there for one of the three things mastery needs: **do it**, **explain it**, **diagnose it**.

| Step | For | What it does |
|---|---|---|
| Why | — | what this lets you do, and where you'll need it |
| Parts | do | one idea each: the idea, a worked example, a Try it |
| Break it | diagnose | each common fault, caused on purpose and fixed |
| One-page summary | explain | the lesson on a page, with your own line under each item |
| Do it cold | do | the whole skill, from memory, timed |
| Explain-back | explain | two minutes out loud, no notes |
| End check | explain | questions in words the lesson taught; they become cards |
| Comebacks | do | parts that needed help, three days later, cold |

A **worked example** comes before the Try it on purpose: when an idea is new, seeing it done in full teaches more than struggling with it unaided. Once you can follow the example, you try it yourself.

**Levels.** HAMWE shows each lesson's level on its page, with what's needed for the next:

| Level | Needs |
|---|---|
| Started | you've opened it |
| Familiar | every part done; the end check passed |
| Proficient | Break it: every fault caused and fixed; reviews mostly Good |
| Mastered | Do it cold without help; the explain-back done; reviews holding at three weeks or more; the stage check passed |

Mastered takes weeks on purpose: it needs reviews that hold after a gap, and the stage check at the end of a stage.

**Try it.**

1. Open R03's page: the link **The lesson's page: record and pilot log**, under its parts list. Write down its level, and what it says you need for the next one.
2. Which steps of a lesson test **diagnose**? Why does that one need its own steps?

<details><summary>Answer to 2</summary>

Break it, and the stage check. Knowing how something works and recognising why it's broken are different skills: you can do a task many times and still freeze at an error message you've never seen. Break it gives you the error messages before they turn up for real, in the old drill or on Chama's server.
</details>

### Part 3 · Trying, hints and needed help (10 min)

**The idea.** In every Try it:

1. **Predict** first, in a line. It locks when you run. On Structural's numbers, the same idea is **Estimate first**.
2. **Two honest tries** before Hint 1.
3. **One box at a time**: Hint 1, try again; Hint 2, try again; then the answer.
4. Once you've written an answer, the last box is **Check my answer**. Mark honestly whether you had it.

**Needed help** is recorded when you open the answer before writing one, mark the check as "I didn't", or use AI in a Try it, Break it, Do it cold or the end check. Hints alone don't count.

Needed help isn't a mark against you. It's a note to your future self: that part's **comeback variant** turns up in **Today's practice** three days later, to do cold. It retires after two clean runs.

Two ways to spoil the record, and so the system:

- Opening the answer "just to check" before trying. You lose the try-first benefit, and the comeback that would have caught the gap.
- Marking "I had it" when you nearly had it. The comeback never comes, and the gap stays.

**Try it.**

1. You wrote an answer, opened Hint 1, rewrote it, then opened Check my answer: your answer matched. Is that needed help? What happens in three days?

<details><summary>Answer to 1</summary>

No. Hints don't count, and the check showed you had it, so nothing comes back from this one. If the check had shown you didn't have it, it would count, and the part's comeback would be in Today's practice in three days.
</details>

### Part 4 · Where AI fits (20 min)

**The idea.** AI can teach, and it can do the work for you. In learning, the second costs you the learning. So the question is always: **which part of this task must I own?** Four modes give the answer.

| Mode | AI does | You own | Use it for |
|---|---|---|---|
| **0** | nothing | everything | end checks, Do it cold, explain-backs, the stage checks, your own first builds |
| **1** | explains, quizzes, reviews | every line you write | reading lessons, after a Try it's answer, checking your work |
| **2** | writes code you asked for | reading every line, the tests, an explain-back before it ships | product work once a skill is yours |
| **3** | builds whole pieces from your spec | the spec, the review, the tests, security, the deploy | products on a deadline, like Chama now |

**In lessons**, you're in Mode 0 or 1. Ask AI has three buttons:

- **Explain this part**: plain words, an everyday example. Fine while reading.
- **Quiz me on it**: after a part. It's retrieval, so it's good practice.
- **Check my work**: after you've written an answer, never before.

In a Try it or Break it, hints come first, and AI only after the answer, to understand why. In the end check, Do it cold and the explain-back, using AI is recorded and counts as needed help. Never paste an exercise in to have it done: you'd be practising pasting.

**In products**, the mode can go up, but some work is never handed over: **money and access**. That means ledger posting and balances, reconciliation rules, sign-in and who may see what (permissions, tenant isolation), secrets and payment credentials, data protection, migrations and restores of real data. For Chama, money and access code gets your own hand checks where you can, plus a review by a separate AI agent that didn't write the code.

**Software only:** for the first six to eight months, you build your own things alone (Mode 0 or 1), so the skills stick. Partnering with AI on your own builds comes after that.

**Try it.**

1. Give the mode, and what you must own, for each:
   - a. P04's Do it cold
   - b. asking why `chmod 755` gives `rwxr-xr-x`, while reading R03
   - c. an agent building Chama's member-list screen from your spec
   - d. Chama's contribution-posting function
   - e. Structural's R01 end check
   - f. Quiz me after R04's part 3

<details><summary>Answer to 1</summary>

- a. **Mode 0.** You own all of it; AI use is recorded as needed help.
- b. **Mode 1.** AI explains; you then do the Try it yourself.
- c. **Mode 3.** You own the spec, the review, the tests, and an explain-back of what ships.
- d. **Money**, so never fully handed over. At most Mode 2, with your own hand check of every line and a separate agent's review.
- e. **Mode 0.**
- f. **Mode 1.** It's retrieval, so it's practice, not help.
</details>

### Part 5 · Cards and reviews (15 min)

**The idea.** A card is a question you answer from memory, again and again, further apart each time. The end check's questions become cards by themselves; you add your own from the notebook (**Make cards from page**).

**Reviewing.** Answer in your head first, then reveal it, then rate it honestly:

| Rate | When | Then |
|---|---|---|
| **Again** | you didn't have it | it comes back in this sitting |
| **Hard** | you had it, slowly or partly | a little further out |
| **Good** | you had it | further out |
| **Easy** | instant | much further out |

Up to ten new cards a day, and every card that's due. Due reviews come first in Today's practice, as a nudge. Ten minutes a day beats an hour on Sunday: a backlog of more than two days is the first sign the week is slipping.

**Writing a good card.** Five rules:

1. **One idea.** Not "everything about permissions".
2. **Ask for a reason or a prediction**, not a list to recite: "Why does…", "What does … print?".
3. **One clear answer**, the same every time.
4. **Short lists only**: three items at most.
5. **Your words, the same day.** A card someone else wrote, including AI, skips the work that makes it stick.

**Worked example.** Weak cards, rewritten:

| Weak | Better |
|---|---|
| List the steps to make a script runnable. | Why does `./hello.sh` say "Permission denied" when you own the file? |
| What is PATH? | You type `uv`. In what order does the shell look for it? |
| Explain `for` loops. | What does `for x in [4, 5, 6]:` give `x` the second time round? |
| Everything about `return`. | What does a function with no `return` give back? |

**Try it.**

1. Rewrite this weak card: *"List the five findings from part 1."*
2. Open your notebook page for R04 and make three cards of your own with **Make cards from page**: one "why", one "what does this print", one about an error message.

<details><summary>Answer to 1</summary>

Several good cards, not one: for example, *"Why does recall beat re-reading, when re-reading feels better?"*, and *"Why does the first comeback come after three days, not three weeks?"* Each asks for a reason, and each has one answer.
</details>

### Part 6 · Notes, the summary and the explain-back (10 min)

**The idea.** Notes are for **thinking**, not copying. In the notebook:

- Drag an excerpt across when you want the exact words; it keeps its link to where it came from.
- Under it, write in your own words what it means, or draw it.
- Mark what confused you with a question, and come back to it.

The **one-page summary** at the end of each lesson is the lesson's own notes. It only works when you add your line under each item: that's the explaining.

The **explain-back** is two minutes out loud, no notes, no screen, as if to a friend who's never seen the topic. Record it on your phone if you can, and listen once. Score it on four questions, a tick or a cross each:

1. **What it is for**: the problem it solves.
2. **How it works**: the steps, in order.
3. **How it goes wrong**: at least one fault and what you'd see.
4. **How you'd check it**: a test, a command, a number to compare.

Every cross is the part to re-read, and a good card to write.

**Try it.**

1. Do an explain-back of R04's idea: *"How does the shell find a command?"* Score it on the four questions, and write the score in your pilot log.

<details><summary>Answer to 1</summary>

A full-marks version covers: **for**: so you can type a name instead of a file's full path; **how**: a `/` means that file, builtins first, then each folder in `PATH` in order, first match wins; **wrong**: "command not found" when the folder isn't on `PATH`, or the wrong copy when another folder comes first, or an old terminal that never read the change; **check**: `which -a`, `type`, `echo $PATH`.
</details>

### Part 7 · Your week (10 min)

**The idea.** The plan assumes a steady rhythm, and each part of it has a job:

| When | What | Why there |
|---|---|---|
| Weekdays | rungs: about 2.5 h Software, 2 h Structural | short and often |
| Each day, first | Today's practice: comebacks and due cards, 10 to 20 min | recall before new material |
| Saturday | Software's outside practice (*100 Days of Code*, ALX) | a gap after the rung, without AI |
| Sunday | Structural's outside practice and field log; optional reading | the same, for Structural |
| After each rung | the pilot log, copied and sent | it shapes the next batch |

**Outside courses** follow three rules: after the rung that teaches the idea, never before; without AI; and a few weeks behind on purpose, so they're recall, not new material. If a course uses something no rung has taught, skip that part and note it.

**When a day goes wrong,** drop things in this order: first the optional reading, then move outside practice to the next weekend, then slow the rungs by a day. Keep Today's practice going, even ten minutes of it: it's the part that loses most when skipped, because the schedule depends on it.

**Angela Yu's *Succeed in the Age of AI*,** if you buy it: Episode 2, on learning faster, goes well with this lesson. Where it differs from HAMWE's rules, HAMWE's rules win, and note the difference in your pilot log.

**Try it.**

1. Look at next week in HAMWE (Path, or the calendar). Write which days your rungs fall on, which Saturday and Sunday items are due, and the first thing you'd drop if Wednesday is lost.

<details><summary>Answer to 1</summary>

Your own week, so no single answer. Check two things: Today's practice is on every day you study, even the short ones; and what you'd drop first is reading, not reviews.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**What makes learning stick**

| | |
|---|---|
| retrieval | pull it from memory: predict, end check, cards, Do it cold |
| spacing | spread it over days; the first gap is three days |
| trying first | guess before you're shown, then get the answer |
| the illusion of knowing | re-reading feels like learning and isn't |

**In HAMWE**

| | |
|---|---|
| Familiar | parts done, end check passed |
| Proficient | Break it done, reviews mostly Good |
| Mastered | Do it cold, explain-back, reviews at three weeks, stage check |
| needed help | answer opened first, "I didn't", or AI in a Try it or check |
| comeback | that part, cold, three days later; retires after two clean runs |

**AI**

| | |
|---|---|
| Mode 0 · 1 | none · explains: lessons |
| Mode 2 · 3 | writes code · builds pieces: products, with you owning review and tests |
| never handed over | money and access |

**Cards and explain-backs**

| | |
|---|---|
| a good card | one idea, a reason or a prediction, your words, the same day |
| Again · Hard · Good · Easy | rate honestly; ten new a day, every due one |
| explain-back | for, how, wrong, check: two minutes, no notes |

### Explain-back (5 min)

Out loud, two minutes, no notes: *"Why does HAMWE make me predict, wait three days, and review cards, when reading the lesson again feels faster?"* Then note in your pilot log where you stalled.

### Self-check quiz C00.Q90

1. Why does recall beat re-reading, and why does re-reading feel better?
2. Why does the first comeback come after three days?
3. What does predicting do for you, even when the prediction is wrong?
4. Which steps of a lesson are for diagnosing, and why do they need their own steps?
5. What does Proficient need, beyond Familiar?
6. Name the three ways a Try it is marked needed help.
7. What happens to a comeback after two clean cold runs?
8. In which mode is an end check done, and what happens if you use AI in it?
9. What must you own when an agent builds a feature from your spec (Mode 3)?
10. Name three kinds of work that are never fully handed to AI.
11. Rewrite this card: "Explain variables."
12. What are the four questions an explain-back is scored on?

**Done when:** every part is read; the cards from part 5 are made; the explain-back is done; Q90 ≥ 80%.

**Then, outside:** *Succeed in the Age of AI*, Episode 2, if you buy the course. It's optional.

---

## [C00.R05] Git and GitHub, the basics: `init`, `add`, `commit`, `log`, `diff`, `.gitignore`, `push`

**Time:** about 3 h over three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** R01 to R04.
**Practice:** the practice shell in HAMWE, which has this lesson's files in `~/rung5` and a pretend GitHub. Then your laptop's terminal and github.com, for part 6.

**Learning outcomes.** By the end, without help, you can:

1. **Tell** Git who you are, once per laptop, and read the settings back.
2. **Make** a folder into a repository, and read `git status` in each of its states.
3. **Save** a version with `git add` and `git commit`, with a message that says what changed, and read the history with `git log`.
4. **See** what changed with `git diff`, before and after `git add`, and **undo** a change with `git restore`.
5. **Keep** secrets and clutter out with `.gitignore`, and say what to do when a secret was already committed.
6. **Put** a repository on GitHub over SSH, push to it, and clone it back.
7. **Diagnose** "not a git repository", "nothing to commit", a commit message split into pathspecs, an ignored file, a tracked secret, no push destination, "Repository not found", and lost uncommitted work.

### Why this lesson (5 min)

So far, saving a file replaces what was there. Nothing remembers yesterday's version, who changed it, or why.

**Git** keeps every saved version of a project folder: a **commit**, with who made it, when, and a short message saying why. You can see what changed between any two, and go back. **GitHub** keeps a copy of those commits online, so they survive a broken laptop and others can see them.

From here on, everything you build lives in Git: hello-fse, Chama, ALX's projects. ALX's checker reads your answers from a GitHub repository, which is why ALX's shell projects wait for this rung. This rung and R10 replace C01.M02.

Your laptop already has Git: C01.M01 installed it, and `uv init` made hello-fse a repository. This rung explains what that means.

### Part 1 · Tell Git who you are (15 min)

**The idea.** Every commit records a name and an email. Git asks for them once per laptop and keeps them in `~/.gitconfig`, a text file in your home folder. `--global` means "for every repository on this laptop".

Three settings to make once:

| Setting | What it's for |
|---|---|
| `user.name` | your name, as it appears in every commit |
| `user.email` | the email on every commit; GitHub uses it to link commits to your account |
| `init.defaultBranch main` | new repositories start on a branch called `main`, as GitHub expects. (A branch is a line of commits; R10 explains branches. Until then you work on one, `main`.) |

`git config NAME` reads one setting back; `git config --global --list` shows them all.

**Your email is public in every commit you push.** GitHub gives you a private address for this. On github.com: your picture, **Settings**, **Emails**. Tick **Keep my email addresses private**, and use the address it shows, which looks like `12345678+gashug@users.noreply.github.com`.

**Worked example.** In the practice shell, use any name and email; on your laptop, use your own.

```
you@laptop:~$ git --version
git version 2.51.0
you@laptop:~$ git config --global user.name "Gashu"
you@laptop:~$ git config --global user.email "gashu@example.com"
you@laptop:~$ git config --global init.defaultBranch main
you@laptop:~$ git config --global core.editor nano
you@laptop:~$ git config --global --list
user.name=Gashu
user.email=gashu@example.com
init.defaultbranch=main
core.editor=nano
you@laptop:~$ cat ~/.gitconfig
[user]
	name = Gashu
	email = gashu@example.com
[init]
	defaultBranch = main
[core]
	editor = nano
```

Each `git config` line printed nothing: it only wrote the file. `--list` shows the keys in lower case. `core.editor nano` matters on the laptop: when Git needs you to write a longer message, it opens nano rather than vim, which beginners find hard to leave. (Part 3 shows why you rarely need it.)

**Try it.** Predict first.

1. `git config user.name`
2. `git config --global user.email`
3. Which line of `~/.gitconfig` would `git config --global user.name "G. Gachuiri"` change? Don't run it; say what the file would look like afterwards.

<details><summary>Answer to 1 and 2</summary>

```
you@laptop:~$ git config user.name
Gashu
you@laptop:~$ git config --global user.email
gashu@example.com
```
</details>

<details><summary>Answer to 3</summary>

The `name = Gashu` line under `[user]`. It becomes `name = G. Gachuiri`; nothing else in the file changes.
</details>

**On your laptop.** Run `git config --global --list` first. C01.M01 may have set some of these already. Set any that are missing, with your GitHub private email.

### Part 2 · A repository: `init` and `status` (20 min)

**The idea.** A **repository** (repo) is a project folder whose history Git keeps. `git init` makes one: it adds a hidden folder, `.git`, where every version will live. Never edit `.git` by hand.

Git sees three places:

| Place | What it holds | You move things in with |
|---|---|---|
| the **working folder** | the files as they are now, the ones you edit | your editor, `echo`, `cp` |
| the **staging area** (also called the index) | the changes you've picked for the next commit | `git add` |
| the **history** | every commit, for good | `git commit` |

`git status` tells you where everything stands. Run it often: before and after every other Git command.

A file Git has never been told about is **untracked**. Git sees it but doesn't keep it.

**Worked example.** `~/rung5/chama-notes` has two files, but isn't a repository yet. (On your laptop, make the same folder with the paste block at the end of this part.)

```
you@laptop:~$ cd ~/rung5/chama-notes
you@laptop:~/rung5/chama-notes$ ls -a
.  ..  members.txt  README.md
you@laptop:~/rung5/chama-notes$ git status
fatal: not a git repository (or any of the parent directories): .git
you@laptop:~/rung5/chama-notes$ git init
Initialized empty Git repository in /home/you/rung5/chama-notes/.git/
you@laptop:~/rung5/chama-notes$ ls -a
.  ..  .git  members.txt  README.md
you@laptop:~/rung5/chama-notes$ ls .git
branches  config  description  HEAD  hooks  info  objects  refs
you@laptop:~/rung5/chama-notes$ git status
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	README.md
	members.txt

nothing added to commit but untracked files present (use "git add" to track)
```

The first `git status` failed: Git looked in this folder and every folder above it for a `.git`, and found none. After `git init`, `.git` exists and the folder is a repository on branch `main`, with no commits yet. Both files are untracked.

**Try it.** `uv init` made hello-fse a repository when C01.M01 set it up.

1. Predict, then run: `cd ~/code/hello-fse`, then `git status`. Which files are untracked?
2. hello-fse has a `.venv` folder (`ls -a` shows it). Why isn't it in the list? (Part 5 explains; guess first.)

<details><summary>Answer to 1</summary>

```
you@laptop:~/rung5/chama-notes$ cd ~/code/hello-fse
you@laptop:~/code/hello-fse$ git status
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore
	.python-version
	README.md
	main.py
	pyproject.toml

nothing added to commit but untracked files present (use "git add" to track)
```

All five files are untracked: `uv init` made the repository but never committed anything.
</details>

<details><summary>Answer to 2</summary>

hello-fse's `.gitignore` has a line `.venv`. Git leaves out whatever a `.gitignore` names. `.venv` holds a copy of Python and its packages, which can be rebuilt from `pyproject.toml` at any time, so it's never kept.
</details>

**On your laptop.** Make the same files:

```
mkdir -p ~/rung5/chama-notes
cd ~/rung5/chama-notes
printf '# Chama notes\n\nNotes and lists for the Umoja chama.\n' > README.md
printf 'Wanjiku\nOtieno\nAkinyi\nKamau\n' > members.txt
```

Then `git init` and `git status`, as above.

### Part 3 · Saving a version: `add` and `commit` (25 min)

**The idea.** Saving a version takes two steps:

1. `git add FILE` puts the file, as it is right now, into the staging area. `git add .` adds everything in the folder that has changed.
2. `git commit -m "message"` saves everything in the staging area as one commit in the history.

Why two steps? So that one commit holds one change. If you fixed a typo in one file and started something new in another, you add and commit the typo fix alone.

**A good message** says what the commit does, in a few words, starting with a verb: `Add the member list`, `Fix Otieno's spelling`. Not `update` or `changes`: in six months, the message is all you'll have.

Each commit gets an **id**, 40 letters and digits worked out from its contents, its time and its author. Git usually shows the first seven. **Your ids will differ from the ones here**, because your commits are made at a different time.

`git log` shows the history, newest first. `git log --oneline` shows one line each.

**Worked example.**

```
you@laptop:~/code/hello-fse$ cd ~/rung5/chama-notes
you@laptop:~/rung5/chama-notes$ git add README.md
you@laptop:~/rung5/chama-notes$ git status
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   README.md

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	members.txt

you@laptop:~/rung5/chama-notes$ git commit -m "Add the README"
[main (root-commit) e3fc233] Add the README
 1 file changed, 3 insertions(+)
 create mode 100644 README.md
you@laptop:~/rung5/chama-notes$ git status
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	members.txt

nothing added to commit but untracked files present (use "git add" to track)
you@laptop:~/rung5/chama-notes$ git add members.txt
you@laptop:~/rung5/chama-notes$ git commit -m "Add the member list"
[main 0a32c67] Add the member list
 1 file changed, 4 insertions(+)
 create mode 100644 members.txt
you@laptop:~/rung5/chama-notes$ git log
commit 0a32c67b78462d6ae44ad8692c69bff532eb58a9 (HEAD -> main)
Author: Gashu <gashu@example.com>
Date:   Wed Dec 23 10:25:00 2026 +0300

    Add the member list

commit e3fc233c8b69f1264ac12f0254f97610ab2eb8fb
Author: Gashu <gashu@example.com>
Date:   Wed Dec 23 10:22:00 2026 +0300

    Add the README
you@laptop:~/rung5/chama-notes$ git log --oneline
0a32c67 (HEAD -> main) Add the member list
e3fc233 Add the README
```

After `git add README.md`, the README sat in **Changes to be committed** (the staging area) while `members.txt` was still untracked. The commit took only what was staged. `(root-commit)` marks the very first commit. `HEAD -> main` in the log marks where you are: the latest commit on `main`.

`3 insertions(+)` counts lines: the README's three lines (one of them blank) were new.

**Try it.**

1. Make a file with two lines: `echo "Opening prayer" > agenda.txt`, then `echo "Contributions" >> agenda.txt`. Predict what `git status` will say about it, then check.
2. Commit it with a good message, then predict how many lines `git log --oneline` will show.

<details><summary>Hint 1 for 2</summary>

Two commands: `git add`, then `git commit -m` with a message starting with a verb.
</details>

<details><summary>Answer to 1 and 2</summary>

```
you@laptop:~/rung5/chama-notes$ echo "Opening prayer" > agenda.txt
you@laptop:~/rung5/chama-notes$ echo "Contributions" >> agenda.txt
you@laptop:~/rung5/chama-notes$ git status
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	agenda.txt

nothing added to commit but untracked files present (use "git add" to track)
you@laptop:~/rung5/chama-notes$ git add agenda.txt
you@laptop:~/rung5/chama-notes$ git commit -m "Add the agenda"
[main 9304cf3] Add the agenda
 1 file changed, 2 insertions(+)
 create mode 100644 agenda.txt
you@laptop:~/rung5/chama-notes$ git log --oneline
9304cf3 (HEAD -> main) Add the agenda
0a32c67 Add the member list
e3fc233 Add the README
```

Three commits, newest first.
</details>

### Part 4 · Seeing and undoing changes: `diff` and `restore` (25 min)

**The idea.** Once a file is tracked, Git notices every change to it.

| Command | Compares | Shows |
|---|---|---|
| `git diff` | working folder with the staging area | changes you haven't added yet |
| `git diff --staged` | staging area with the last commit | what the next commit will hold |
| `git restore FILE` | — | throws away a file's changes, back to the last add or commit |
| `git restore --staged FILE` | — | takes a file out of the staging area; its changes stay in the folder |

How to read a diff: lines starting with `-` were taken away, lines starting with `+` were added, and lines starting with a space are unchanged context around the change. `@@ -2,3 +2,4 @@` means "from line 2, 3 lines before became 4 lines after". Git adds the nearest line above that starts with a letter, to help you find the place.

**`git restore FILE` can't be undone.** The changes it throws away were never committed, so Git never had a copy. Use it only when you're sure.

**Worked example.**

```
you@laptop:~/rung5/chama-notes$ echo Baraka >> members.txt
you@laptop:~/rung5/chama-notes$ git status
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   members.txt

no changes added to commit (use "git add" and/or "git commit -a")
you@laptop:~/rung5/chama-notes$ git diff
diff --git a/members.txt b/members.txt
index 6c4a329..1ae70c8 100644
--- a/members.txt
+++ b/members.txt
@@ -2,3 +2,4 @@ Wanjiku
 Otieno
 Akinyi
 Kamau
+Baraka
you@laptop:~/rung5/chama-notes$ git add members.txt
you@laptop:~/rung5/chama-notes$ git diff
you@laptop:~/rung5/chama-notes$ git diff --staged
diff --git a/members.txt b/members.txt
index 6c4a329..1ae70c8 100644
--- a/members.txt
+++ b/members.txt
@@ -2,3 +2,4 @@ Wanjiku
 Otieno
 Akinyi
 Kamau
+Baraka
you@laptop:~/rung5/chama-notes$ git commit -m "Add Baraka"
[main 42fe7db] Add Baraka
 1 file changed, 1 insertion(+)
you@laptop:~/rung5/chama-notes$ echo Chebet > members.txt
you@laptop:~/rung5/chama-notes$ cat members.txt
Chebet
you@laptop:~/rung5/chama-notes$ git diff
diff --git a/members.txt b/members.txt
index 1ae70c8..62c493b 100644
--- a/members.txt
+++ b/members.txt
@@ -1,5 +1 @@
-Wanjiku
-Otieno
-Akinyi
-Kamau
-Baraka
+Chebet
you@laptop:~/rung5/chama-notes$ git restore members.txt
you@laptop:~/rung5/chama-notes$ cat members.txt
Wanjiku
Otieno
Akinyi
Kamau
Baraka
```

The second `git diff` printed nothing: after `git add`, the folder and the staging area matched. `--staged` showed the change waiting to be committed.

`echo Chebet > members.txt` used `>` where `>>` was meant (R02), and replaced the whole list. `git diff` showed all five names taken away and one added. `git restore` brought back the committed list.

**Try it.**

1. Add a line `Loans` to `agenda.txt` with `>>`. Predict `git status -s` (the short form), then check.
2. Stage it with `git add agenda.txt`, and predict `git status -s` again.
3. You change your mind about committing it now: take it back out of the staging area without losing the line. Check with `git status -s` and `cat agenda.txt`.

<details><summary>Hint 1 for 3</summary>

`git restore` with one extra word.
</details>

<details><summary>Answer to 1, 2 and 3</summary>

```
you@laptop:~/rung5/chama-notes$ echo Loans >> agenda.txt
you@laptop:~/rung5/chama-notes$ git status -s
 M agenda.txt
you@laptop:~/rung5/chama-notes$ git add agenda.txt
you@laptop:~/rung5/chama-notes$ git status -s
M  agenda.txt
you@laptop:~/rung5/chama-notes$ git restore --staged agenda.txt
you@laptop:~/rung5/chama-notes$ git status -s
 M agenda.txt
you@laptop:~/rung5/chama-notes$ cat agenda.txt
Opening prayer
Contributions
Loans
```

In the short form, the first column is the staging area and the second is the working folder: ` M` means changed but not added, `M ` means added. `??` is untracked.
</details>

Before part 5, commit the agenda change: `git commit -am "Add loans to the agenda"`. The `-a` adds every **tracked** file that changed, in the same step. It never adds untracked files.

```
you@laptop:~/rung5/chama-notes$ git commit -am "Add loans to the agenda"
[main 7911bb9] Add loans to the agenda
 1 file changed, 1 insertion(+)
```

### Part 5 · What Git should never keep: `.gitignore` (20 min)

**The idea.** Some files must never go into a repository:

- **secrets:** passwords, API keys, M-Pesa keys. Once pushed, assume someone has copied them.
- **things that can be rebuilt:** `.venv/` (part 2), `__pycache__/` (Python's leftovers), downloaded packages.
- **things your laptop makes:** logs, temporary files.

A file called `.gitignore`, at the top of the repository, lists them, one pattern a line:

| Pattern | Leaves out |
|---|---|
| `.env` | a file or folder called `.env`, anywhere |
| `logs/` | a folder called `logs`, with everything in it |
| `*.log` | any file ending in `.log` |
| `!keep.log` | brings back `keep.log`, which `*.log` left out |

`.gitignore` itself **is** committed, so it protects everyone who works on the project. `git check-ignore -v FILE` says which line of which file is leaving a file out.

`.gitignore` only affects files Git isn't tracking yet. A file already committed stays tracked: Break it shows that, and the fix.

**Worked example.**

```
you@laptop:~/rung5/chama-notes$ echo "MPESA_KEY=sk_test_51Hq8f2" > .env
you@laptop:~/rung5/chama-notes$ mkdir logs
you@laptop:~/rung5/chama-notes$ echo "started" > logs/app.log
you@laptop:~/rung5/chama-notes$ git status
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.env
	logs/

nothing added to commit but untracked files present (use "git add" to track)
you@laptop:~/rung5/chama-notes$ echo .env > .gitignore
you@laptop:~/rung5/chama-notes$ echo logs/ >> .gitignore
you@laptop:~/rung5/chama-notes$ git status
On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	.gitignore

nothing added to commit but untracked files present (use "git add" to track)
you@laptop:~/rung5/chama-notes$ git add .env
The following paths are ignored by one of your .gitignore files:
.env
hint: Use -f if you really want to add them.
hint: Turn this message off by running
hint: "git config advice.addIgnoredFile false"
you@laptop:~/rung5/chama-notes$ git check-ignore -v .env logs/app.log
.gitignore:1:.env	.env
.gitignore:2:logs/	logs/app.log
you@laptop:~/rung5/chama-notes$ git add .gitignore
you@laptop:~/rung5/chama-notes$ git commit -m "Ignore secrets and logs"
[main bdd14e9] Ignore secrets and logs
 1 file changed, 2 insertions(+)
 create mode 100644 .gitignore
you@laptop:~/rung5/chama-notes$ git status
On branch main
nothing to commit, working tree clean
```

Before `.gitignore`, `git status` offered `.env` and `logs/` for adding. One `git add .` would have committed the key. After it, only `.gitignore` showed, and `git add .env` was refused with a hint.

**Try it.** A Python project leaves `__pycache__/` folders behind when it runs.

1. Make one: `mkdir __pycache__`, then `touch __pycache__/members.cpython-314.pyc`. Predict `git status -s`.
2. Add a line to `.gitignore` so Git leaves it out, and check with `git check-ignore -v`.
3. Commit the change to `.gitignore`.

<details><summary>Answer</summary>

```
you@laptop:~/rung5/chama-notes$ mkdir __pycache__
you@laptop:~/rung5/chama-notes$ touch __pycache__/members.cpython-314.pyc
you@laptop:~/rung5/chama-notes$ git status -s
?? __pycache__/
you@laptop:~/rung5/chama-notes$ echo __pycache__/ >> .gitignore
you@laptop:~/rung5/chama-notes$ git check-ignore -v __pycache__/members.cpython-314.pyc
.gitignore:3:__pycache__/	__pycache__/members.cpython-314.pyc
you@laptop:~/rung5/chama-notes$ git status -s
 M .gitignore
you@laptop:~/rung5/chama-notes$ git commit -am "Ignore Python's cache"
[main 30d791f] Ignore Python's cache
 1 file changed, 1 insertion(+)
```

Compare hello-fse's `.gitignore` (`cat ~/code/hello-fse/.gitignore`): `uv init` wrote these same kinds of lines for you.
</details>

### Part 6 · GitHub: a copy online (35 min)

**The idea.** A **remote** is another copy of the repository, somewhere else. On GitHub, it's a repository on your account. `origin` is the usual name for it.

| Command | Does |
|---|---|
| `git remote add origin ADDRESS` | names the GitHub copy `origin` (once per repository) |
| `git push -u origin main` | sends your commits on `main` to `origin`, and remembers that pairing (the first time) |
| `git push` | sends new commits, after that first time |
| `git clone ADDRESS` | makes a new folder with a full copy of a GitHub repository |

The address `git@github.com:gashug/chama-notes.git` means: over **SSH**, as GitHub's `git` user, the repository `chama-notes` on the account `gashug`. SSH proves who you are with a **key pair**: a private key that never leaves your laptop, and a public key you give GitHub. That's safer than a password, and you set it up once.

`git status` then compares your branch with GitHub's: **up to date**, or **ahead by N commits** (you have commits GitHub doesn't).

**On your laptop, once: the SSH key.**

1. Check for one: `ls ~/.ssh`. If you see `id_ed25519` and `id_ed25519.pub`, skip to step 4.
2. Make one: `ssh-keygen -t ed25519 -C "your GitHub email"`. Press Enter to keep the file name it offers. Then type a passphrase twice (nothing shows as you type). Ubuntu remembers it after the first use.
3. Show the public half: `cat ~/.ssh/id_ed25519.pub`. It's one line starting `ssh-ed25519`. Copy all of it. (Never copy or share `id_ed25519`, the file without `.pub`.)
4. On github.com: your picture, **Settings**, **SSH and GPG keys**, **New SSH key**. Title: `laptop`. Paste the line, and press **Add SSH key**.
5. Test it: `ssh -T git@github.com`. The first time, SSH asks whether to trust GitHub. Check that the fingerprint it shows is `SHA256:+DiY3wvvV6TuJJhbpZisF/zLDA0zPMSvHdkr4UvCOqU` (GitHub publishes it on its "GitHub's SSH key fingerprints" page), then type `yes`. You should see:

```
$ ssh -T git@github.com
Hi gashug! You've successfully authenticated, but GitHub does not provide shell access.
```

**On github.com, for each new project: an empty repository.** The **+** at the top, **New repository**. Name: `chama-notes`. **Private**. Leave **Add a README**, **.gitignore** and **license** off: an empty repository takes your first push without complaint. GitHub then shows the commands below, with your account's name in the address.

**In the practice shell,** a pretend GitHub already has empty repositories called `chama-notes`, `alx-system_engineering-devops` and `hello-fse` on an account called `you`, and needs no key.

**Worked example.**

```
you@laptop:~/rung5/chama-notes$ git remote add origin git@github.com:you/chama-notes.git
you@laptop:~/rung5/chama-notes$ git remote -v
origin	git@github.com:you/chama-notes.git (fetch)
origin	git@github.com:you/chama-notes.git (push)
you@laptop:~/rung5/chama-notes$ git push -u origin main
Enumerating objects: 21, done.
Counting objects: 100% (21/21), done.
Delta compression using up to 8 threads
Compressing objects: 100% (14/14), done.
Writing objects: 100% (21/21), 1.96 KiB | 1.96 MiB/s, done.
Total 21 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To github.com:you/chama-notes.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
you@laptop:~/rung5/chama-notes$ git status
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
you@laptop:~/rung5/chama-notes$ echo Njeri >> members.txt
you@laptop:~/rung5/chama-notes$ git commit -am "Add Njeri"
[main ef24786] Add Njeri
 1 file changed, 1 insertion(+)
you@laptop:~/rung5/chama-notes$ git status
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
you@laptop:~/rung5/chama-notes$ git push
Enumerating objects: 3, done.
Counting objects: 100% (3/3), done.
Delta compression using up to 8 threads
Compressing objects: 100% (2/2), done.
Writing objects: 100% (3/3), 332 bytes | 332.00 KiB/s, done.
Total 3 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To github.com:you/chama-notes.git
   30d791f..ef24786  main -> main
you@laptop:~/rung5/chama-notes$ git status
On branch main
Your branch is up to date with 'origin/main'.

nothing to commit, working tree clean
```

The first push sent every commit (`* [new branch]`), and `-u` paired your `main` with GitHub's, so `git status` can compare them and a plain `git push` knows where to go. After the new commit, `git status` said **ahead by 1**, and `git push` sent just that one: its last line shows GitHub's old id and the new one, `old..new`.

**Prove it's there:** clone it into a new folder, as another laptop would.

```
you@laptop:~/rung5/chama-notes$ cd ~/rung5
you@laptop:~/rung5$ git clone git@github.com:you/chama-notes.git copy
Cloning into 'copy'...
remote: Enumerating objects: 24, done.
remote: Counting objects: 100% (24/24), done.
remote: Compressing objects: 100% (16/16), done.
remote: Total 24 (delta 0), reused 24 (delta 0), pack-reused 0 (from 0)
Receiving objects: 100% (24/24), done.
you@laptop:~/rung5$ ls -a copy
.  ..  agenda.txt  .git  .gitignore  members.txt  README.md
you@laptop:~/rung5$ cd copy
you@laptop:~/rung5/copy$ git log --oneline
ef24786 (HEAD -> main, origin/main, origin/HEAD) Add Njeri
30d791f Ignore Python's cache
bdd14e9 Ignore secrets and logs
7911bb9 Add loans to the agenda
42fe7db Add Baraka
9304cf3 Add the agenda
0a32c67 Add the member list
e3fc233 Add the README
you@laptop:~/rung5/copy$ cd ~/rung5/chama-notes
```

The copy has every commit and every file, but no `.env` and no `logs/`: they were never committed, so GitHub never had them.

**Try it: your first ALX repository.** ALX's checker wants a public repository called `alx-system_engineering-devops`, with a folder for each project and a `README.md` in each. Set it up for the first project, `0x00-shell_basics`:

1. Make `~/rung5/alx-system_engineering-devops`, go into it, and make it a repository.
2. Make a `README.md` with the line `# alx-system_engineering-devops`, and a folder `0x00-shell_basics` with a `README.md` saying `# 0x00. Shell, basics`.
3. Commit both, connect `origin` to `git@github.com:you/alx-system_engineering-devops.git`, and push.
4. On your laptop, the same, after making the repository on github.com: **Public** this time, as ALX's checker needs to read it.

<details><summary>Hint 1</summary>

Part 2 for 1, part 3 for 2 (`git add .` takes the folder too), this part for 3.
</details>

<details><summary>Answer</summary>

```
you@laptop:~/rung5/chama-notes$ mkdir ~/rung5/alx-system_engineering-devops
you@laptop:~/rung5/chama-notes$ cd ~/rung5/alx-system_engineering-devops
you@laptop:~/rung5/alx-system_engineering-devops$ git init
Initialized empty Git repository in /home/you/rung5/alx-system_engineering-devops/.git/
you@laptop:~/rung5/alx-system_engineering-devops$ echo "# alx-system_engineering-devops" > README.md
you@laptop:~/rung5/alx-system_engineering-devops$ mkdir 0x00-shell_basics
you@laptop:~/rung5/alx-system_engineering-devops$ echo "# 0x00. Shell, basics" > 0x00-shell_basics/README.md
you@laptop:~/rung5/alx-system_engineering-devops$ git add .
you@laptop:~/rung5/alx-system_engineering-devops$ git status
On branch main

No commits yet

Changes to be committed:
  (use "git rm --cached <file>..." to unstage)
	new file:   0x00-shell_basics/README.md
	new file:   README.md

you@laptop:~/rung5/alx-system_engineering-devops$ git commit -m "Start the shell basics project"
[main (root-commit) 00df68d] Start the shell basics project
 2 files changed, 2 insertions(+)
 create mode 100644 0x00-shell_basics/README.md
 create mode 100644 README.md
you@laptop:~/rung5/alx-system_engineering-devops$ git remote add origin git@github.com:you/alx-system_engineering-devops.git
you@laptop:~/rung5/alx-system_engineering-devops$ git push -u origin main
Enumerating objects: 5, done.
Counting objects: 100% (5/5), done.
Delta compression using up to 8 threads
Compressing objects: 100% (4/4), done.
Writing objects: 100% (5/5), 329 bytes | 329.00 KiB/s, done.
Total 5 (delta 0), reused 0 (delta 0), pack-reused 0 (from 0)
To github.com:you/alx-system_engineering-devops.git
 * [new branch]      main -> main
branch 'main' set up to track 'origin/main'.
```

Each ALX task then goes in as a script file in `0x00-shell_basics`, committed and pushed. The checker reads what is on GitHub, not what is on your laptop: no push, no marks.
</details>

### Break it (30 min)

Cause each fault **on purpose** in the practice shell, in the order given. For each one, write three lines in the box under it:

- what Git said (or did)
- why
- the fix

Then open the check.

1. `cd ~/rung5`, then `git status`.

<details><summary>Check 1</summary>

`fatal: not a git repository (or any of the parent directories): .git`. `~/rung5` holds repositories, but isn't one: Git looked here and in every folder above, and found no `.git`. Fix: `cd` into the project first, `cd chama-notes`.
</details>

2. In `~/rung5/chama-notes`: `git commit -m "Save everything"`.

<details><summary>Check 2</summary>

`nothing to commit, working tree clean`, and no commit. Nothing changed since the last one. Not an error to fix: there's nothing to save.
</details>

3. `echo Mwangi >> members.txt`, then `git commit -m "Add Mwangi"`.

<details><summary>Check 3</summary>

`no changes added to commit`. The change is in the folder, not the staging area, and a commit takes only what's staged. Fix: `git add members.txt` first, or `git commit -am "Add Mwangi"`.
</details>

4. `git add members.txt`, then `git commit -m Add Mwangi`.

<details><summary>Check 4</summary>

`error: pathspec 'Mwangi' did not match any file(s) known to git`. Without quotes, the message is only `Add`, and `Mwangi` is taken as a file name to commit. Fix: quotes around the whole message, `git commit -m "Add Mwangi"`.
</details>

5. `git commit -m "Add Mwangi"`, then try `git commit` with no `-m` at all (there's nothing new, so on your laptop add a line first).

<details><summary>Check 5</summary>

The practice shell explains instead of opening an editor. On your laptop, Git opens an editor for the message: nano if you set `core.editor` in part 1 (type the message, Ctrl+O and Enter to save, Ctrl+X to leave). Without that setting it's often vim: press Esc, type `:q!` and Enter to leave without committing. That's why `-m` is the habit.
</details>

6. `git add .env`

<details><summary>Check 6</summary>

`The following paths are ignored by one of your .gitignore files: .env`, and nothing added. That's `.gitignore` doing its job. If a file really should be kept, take it out of `.gitignore`; `git add -f` forces it, and is almost never the answer for a secret.
</details>

7. A secret committed before `.gitignore` knew about it: `echo "DB_PASSWORD=umoja2026" > db.env`, `git add db.env`, `git commit -m "Add database settings"`. Now `echo "*.env" >> .gitignore`, `echo "DB_PASSWORD=changed" > db.env`, and `git status`.

<details><summary>Check 7</summary>

`git status` still shows `modified: db.env`. `.gitignore` only leaves out files Git isn't tracking yet; `db.env` was committed, so Git keeps watching it. Fix: `git rm --cached db.env` (stop tracking it, keep the file), then `git commit -am "Stop tracking db.env"`. The password is **still in the history**, and on GitHub if it was pushed: the real fix is to change the password itself.
</details>

8. A new project that was never connected: `mkdir ~/rung5/scratch`, `cd ~/rung5/scratch`, `git init`, `echo hi > a.txt`, `git add a.txt`, `git commit -m "Start"`, then `git push`.

<details><summary>Check 8</summary>

`fatal: No configured push destination.` This repository has no remote, so Git doesn't know where to send it. Fix: make it on GitHub, then `git remote add origin ADDRESS` and `git push -u origin main`.
</details>

9. `git remote add origin git@github.com:you/scratch.git`, then `git push -u origin main`.

<details><summary>Check 9</summary>

`ERROR: Repository not found.` There's no `scratch` repository on the (pretend) GitHub. On your laptop the same message comes from a typo in the address, a repository you haven't made on github.com yet, or one on someone else's account that you can't reach. Fix: make it on GitHub, or correct the address with `git remote set-url origin ADDRESS`. (A different refusal, `! [rejected] ... (fetch first)`, means GitHub has commits you don't, often because the repository was made with a README. R10 shows how to bring them in with `git pull`.)
</details>

10. Work you never committed: `cd ~/rung5/chama-notes`, `echo Wairimu >> members.txt`, then `git restore members.txt` and `cat members.txt`.

<details><summary>Check 10</summary>

No error, and `Wairimu` is gone for good. `git restore` brought back the last committed version; the line was never committed, so Git never had a copy. Nothing can bring it back. Commit small and often; `git diff` before `git restore`.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

| | |
|---|---|
| `git config --global user.name / user.email` | who you are, once per laptop |
| `git init` | make this folder a repository (adds `.git`) |
| `git status` | where everything stands: run it before and after |
| `git add FILE` / `git add .` | put changes in the staging area |
| `git commit -m "Verb what changed"` | save the staging area as one commit |
| `git commit -am "..."` | add every changed tracked file, and commit |
| `git log --oneline` | the history, newest first |
| `git diff` / `git diff --staged` | not yet added / waiting to be committed |
| `git restore FILE` | throw away uncommitted changes (for good) |
| `git restore --staged FILE` | take out of the staging area, keep the change |
| `.gitignore` | what Git leaves out; commit it |
| `git rm --cached FILE` | stop tracking, keep the file |
| `git remote add origin ADDRESS` | connect to GitHub, once |
| `git push -u origin main` / `git push` | send commits: the first time / after |
| `git clone ADDRESS` | a full copy in a new folder |

**Three habits**

1. `git status` before and after every Git command.
2. `.gitignore` before the first `git add .`.
3. Commit small, with a message that says what changed; push at the end of each sitting.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. In the practice shell: put hello-fse on (pretend) GitHub.

1. In `~/code/hello-fse`, check what Git sees, and commit all five files in one commit.
2. Connect `origin` to `git@github.com:you/hello-fse.git` and push `main`.
3. Change `README.md` (add a line `A first Python project.`), check what changed, commit it and push it.
4. Show the history in one line per commit.

<details><summary>What it should look like</summary>

`git status` lists five untracked files; `git add .` and `git commit -m "Start hello-fse"` (any good message) gives `5 files changed`. `git remote add origin git@github.com:you/hello-fse.git` and `git push -u origin main` ends with `branch 'main' set up to track 'origin/main'.` Then `echo "A first Python project." >> README.md`, `git diff` (one `+` line), `git commit -am "Describe the project"`, `git push`. `git log --oneline` shows two commits, the newest marked `(HEAD -> main, origin/main)`.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"I changed `members.txt`. What has to happen before the change is on GitHub, and what does `git status` say at each step?"*

### Comeback variants

- **Part 1.** Read your name, email and default branch back, one command each. Which file holds them?
- **Part 2.** In a new folder `~/rung5/minutes`, make one file, make the folder a repository, and say what `git status` shows and why.
- **Part 3.** In `~/rung5/minutes`, make two commits, one file each, with good messages; show the history both ways.
- **Part 4.** Change a committed file twice: stage the first change, then make the second. Show each change with the right `git diff`.
- **Part 5.** Leave out every `.tmp` file and a `build/` folder, and prove both with `git check-ignore -v`.
- **Part 6.** Connect `~/rung5/minutes` to `git@github.com:you/minutes.git` and push. Read the error, and say the two ways to fix it.

### Self-check quiz C00.Q05

1. What does `git config --global user.email` set, and where is it kept?
2. What does `git init` add to a folder?
3. Name Git's three places, and the command that moves a change into each of the last two.
4. What does "untracked" mean?
5. Why does saving a version take two steps, `add` then `commit`?
6. What makes a good commit message? Give one.
7. What's the difference between `git diff` and `git diff --staged`?
8. Which Git command can lose work for good, and why?
9. A file is in `.gitignore` but still shows as modified. Why, and what's the fix?
10. What do `origin` and `-u` mean in `git push -u origin main`?
11. What are the two halves of an SSH key, and which one does GitHub get?
12. `git status` says "Your branch is ahead of 'origin/main' by 2 commits." What does that mean, and what do you run?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q05 ≥ 80%.

**Then, outside:** ALX's shell projects start on Sat 2 Jan: "Shell, basics" (R01) and "Shell, permissions" (R03), in the `alx-system_engineering-devops` repository you set up in part 6. Optional reading: *Pro Git*, chapter 2 (free at git-scm.com/book), as reference.

---

## [C00.R06] Installing software: `apt`, packages, sources, versions

**Time:** about 2 h over two sittings. **AI:** explains only (lesson zero, part 4).
**You need:** R01 to R05 (R03's `sudo` most of all).
**Practice:** the practice shell in HAMWE, which keeps a small copy of Ubuntu's software catalogue and no internet. Then your laptop's terminal.

**Learning outcomes.** By the end, without help, you can:

1. **Say** what a package is, and find which package a program came from.
2. **Refresh** the package lists, and search and read a package's details.
3. **Install** and **remove** software with `apt`, read what it plans to do before saying yes, and clear out what's no longer needed.
4. **Check** a package's installed and available versions, and upgrade the system.
5. **Read** the files that say where software comes from, and explain why Docker comes from Docker's own source.
6. **Diagnose** "are you root?", "Unable to locate package", a plan that removes more than you meant, apt in a pipe, a program that didn't come from apt, leftover settings, and a typo in a source.

### Why this lesson (5 min)

On Windows you download an installer from a website. On Ubuntu, almost everything comes from one place: a **package manager** called **apt**, which fetches software from sources Ubuntu trusts, checks it hasn't been tampered with, installs whatever else it needs, and keeps it all up to date.

C01.M01 ran `sudo apt install` several times, and added a source for Docker. This rung explains each of those lines, so that when an install fails you can read why. R07 uses a program you install here, and R11 depends on Docker's source.

### Part 1 · Packages: where programs come from (15 min)

**The idea.** A **package** is one piece of software, ready to install: the program, its manual page and its other files, a **version**, and a list of the other packages it needs, its **dependencies**. Ubuntu's own tool for installed packages is `dpkg`; `apt` works on top of it, fetching packages and their dependencies.

| Command | Answers |
|---|---|
| `which git` | where is the program file? (R04) |
| `dpkg -S /usr/bin/git` | which package put that file there? |
| `dpkg -l git tree` | are these installed, and which version? |
| `dpkg -L tree` | which files did this package install? |

In `dpkg -l`, `ii` at the start means installed.

**Worked example.**

```
you@laptop:~$ which git
/usr/bin/git
you@laptop:~$ dpkg -S /usr/bin/git
git: /usr/bin/git
you@laptop:~$ dpkg -l git tree
Desired=Unknown/Install/Remove/Purge/Hold
| Status=Not/Inst/Conf-files/Unpacked/halF-conf/Half-inst/trig-aWait/Trig-pend
|/ Err?=(none)/Reinst-required (Status,Err: uppercase=bad)
||/ Name           Version           Architecture Description
+++-==============-=================-============-===================================================
ii  git            1:2.53.0-1ubuntu1 amd64        fast, scalable, distributed revision control system
ii  tree           2.3.1-1           amd64        displays an indented directory tree, in color
you@laptop:~$ dpkg -L tree
/.
/usr
/usr/bin
/usr/bin/tree
/usr/share
/usr/share/doc
/usr/share/doc/tree
/usr/share/doc/tree/README.gz
/usr/share/doc/tree/TODO
/usr/share/doc/tree/changelog.Debian.gz
/usr/share/doc/tree/copyright
/usr/share/man
/usr/share/man/man1
/usr/share/man/man1/tree.1.gz
```

`tree`, the program you've used since R01, is one file in `/usr/bin` plus its manual page and a few notes. `/.` and the folders at the top are the folders it puts things into.

**Try it.** Predict, then run:

1. Which package put `/usr/bin/apt` on the laptop?
2. Is `htop` installed? (`dpkg -l htop`)

<details><summary>Answer</summary>

```
you@laptop:~$ dpkg -S /usr/bin/apt
apt: /usr/bin/apt
you@laptop:~$ dpkg -l htop
dpkg-query: no packages found matching htop
```

`apt` comes in a package called `apt`. `htop` isn't installed: `dpkg` has no record of it at all.
</details>

### Part 2 · The package lists: `update`, `search`, `show` (15 min)

**The idea.** apt doesn't search the internet each time. It keeps **package lists**, a catalogue of every package its sources offer and their versions, and `sudo apt update` refreshes them. Run it before installing anything, and before upgrading. It changes no software.

Changing the system needs `sudo`; reading doesn't:

| Command | Needs `sudo`? | Does |
|---|---|---|
| `sudo apt update` | yes | refreshes the package lists |
| `apt search WORD` | no | finds packages whose name or description has the word |
| `apt show NAME` | no | a package's details: version, size, what it needs, what it is |
| `apt list --upgradable` | no | installed packages with a newer version waiting |

**Worked example.**

```
you@laptop:~$ apt update
Error: Could not open lock file /var/lib/apt/lists/lock - open (13: Permission denied)
Error: Unable to lock directory /var/lib/apt/lists/
you@laptop:~$ sudo apt update
[sudo: authenticate] Password: ********
Hit:1 https://download.docker.com/linux/ubuntu resolute InRelease
Hit:2 http://ke.archive.ubuntu.com/ubuntu resolute InRelease
Get:3 http://ke.archive.ubuntu.com/ubuntu resolute-updates InRelease [126 kB]
Hit:4 http://ke.archive.ubuntu.com/ubuntu resolute-backports InRelease
Get:5 http://security.ubuntu.com/ubuntu resolute-security InRelease [112 kB]
Get:6 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 Packages [402 kB]
Get:7 http://security.ubuntu.com/ubuntu resolute-security/main amd64 Packages [196 kB]
Fetched 837 kB in 2s (418 kB/s)
4 packages can be upgraded. Run 'apt list --upgradable' to see them.
you@laptop:~$ apt list --upgradable
git/resolute-updates,resolute-security 1:2.53.0-1ubuntu1.1 amd64 [upgradable from: 1:2.53.0-1ubuntu1]
git-man/resolute-updates,resolute-security 1:2.53.0-1ubuntu1.1 all [upgradable from: 1:2.53.0-1ubuntu1]
libssl3t64/resolute-updates,resolute-security 3.5.3-1ubuntu1.1 amd64 [upgradable from: 3.5.3-1ubuntu1]
openssl/resolute-updates,resolute-security 3.5.3-1ubuntu1.1 amd64 [upgradable from: 3.5.3-1ubuntu1]
you@laptop:~$ apt search htop
htop/resolute 3.4.1-5build1 amd64
  interactive processes viewer

you@laptop:~$ apt show htop
Package: htop
Version: 3.4.1-5build1
Priority: optional
Section: utils
Origin: Ubuntu
Maintainer: Ubuntu Developers <ubuntu-devel-discuss@lists.ubuntu.com>
Original-Maintainer: Daniel Lange <DLange@debian.org>
Bugs: https://bugs.launchpad.net/ubuntu/+filebug
Installed-Size: 464 kB
Depends: libc6 (>= 2.38), libncursesw6 (>= 6), libtinfo6 (>= 6)
Suggests: lm-sensors, lsof, strace
Homepage: https://htop.dev/
Download-Size: 179 kB
APT-Sources: http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 Packages
Description: interactive processes viewer
 Htop is an ncursed-based process viewer similar to top, but it
 allows one to scroll the list vertically and horizontally to see
 all processes and their full command lines.
  .
 Tasks related to processes (killing, renicing) can be done without
 entering their PIDs.

```

Without `sudo`, `apt update` failed: refreshing the lists means writing into `/var/lib/apt/lists`, which belongs to root (R03).

In `update`'s output, **Hit** means a list hadn't changed and **Get** means a newer one was downloaded. Your mirror may be `ke.archive.ubuntu.com` (Kenya's copy of Ubuntu's archive) or `archive.ubuntu.com`; either is fine. `security.ubuntu.com` sends security fixes.

In `apt show`, **Depends** lists what htop needs to run, all of it already on the laptop. **Suggests** lists extras that go well with it, which apt won't install unless asked.

**Try it.** Without installing anything:

1. What does the package `sl` do, and how big is the download?
2. Which section of Ubuntu's archive is `tree` in? (Look at **Section** in `apt show tree`.)

<details><summary>Answer</summary>

```
you@laptop:~$ apt show sl
Package: sl
Version: 5.02-1
Priority: optional
Section: universe/games
Origin: Ubuntu
Maintainer: Ubuntu Developers <ubuntu-devel-discuss@lists.ubuntu.com>
Bugs: https://bugs.launchpad.net/ubuntu/+filebug
Installed-Size: 52.0 kB
Depends: libc6 (>= 2.38), libncursesw6 (>= 6), libtinfo6 (>= 6)
Download-Size: 12.4 kB
APT-Sources: http://ke.archive.ubuntu.com/ubuntu resolute/universe amd64 Packages
Description: Correct you if you type `sl' by mistake
 Sl is a program that can display animations aimed to correct you
 if you type 'sl' by mistake.
 SL stands for Steam Locomotive.

you@laptop:~$ apt show tree
Package: tree
Version: 2.3.1-1
Priority: optional
Section: universe/utils
Origin: Ubuntu
Maintainer: Ubuntu Developers <ubuntu-devel-discuss@lists.ubuntu.com>
Original-Maintainer: Florian Ernst <florian@debian.org>
Bugs: https://bugs.launchpad.net/ubuntu/+filebug
Installed-Size: 122 kB
Depends: libc6 (>= 2.38)
Homepage: http://oldmanprogrammer.net/source.php?dir=projects/tree
Download-Size: 52.3 kB
APT-Manual-Installed: yes
APT-Sources: http://ke.archive.ubuntu.com/ubuntu resolute/universe amd64 Packages
Description: displays an indented directory tree, in color
 Tree is a recursive directory listing command that produces a depth indented
 listing of files, which is colorized ala dircolors if the LS_COLORS environment
 variable is set and output is to tty.

```

`sl` is a joke: a steam train for anyone who types `sl` when they meant `ls`. The download is 12.4 kB. `tree` is in `universe`: Ubuntu's archive has `main` (supported by Canonical) and `universe` (looked after by the community), and part 5 shows where your laptop chose both.
</details>

### Part 3 · Installing and removing (25 min)

**The idea.** `sudo apt install NAME` fetches the package and every dependency that isn't installed yet, installs them, and sets them up.

Before it changes anything, apt shows its **plan**:

| Heading | Means |
|---|---|
| `Installing:` | what you asked for |
| `Installing dependencies:` | what it also needs, coming too |
| `Suggested packages:` | extras it won't install |
| `REMOVING:` | packages that will go |
| `Summary:` | the counts, the download size and the space it needs |

When the plan holds only what you asked for, apt goes ahead. When it adds dependencies or removes anything, it asks **`Continue? [Y/n]`**: the capital `Y` means Enter alone says yes. **Read the plan before you answer**, above all the `REMOVING:` line.

`sudo apt remove NAME` takes a package away. Its dependencies stay, and apt says so: they were **automatically installed and are no longer required**. `sudo apt autoremove` clears them out.

Ubuntu also helps when you type a program that isn't installed yet: it names the package.

**Worked example 1: one package, nothing else needed.**

```
you@laptop:~$ htop
Command 'htop' not found, but can be installed with:
sudo apt install htop
you@laptop:~$ sudo apt install htop
Installing:
  htop

Suggested packages:
  lm-sensors  lsof        strace

Summary:
  Upgrading: 0, Installing: 1, Removing: 0, Not Upgrading: 4
  Download size: 179 kB
  Space needed: 464 kB / 182 GB available

Get:1 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 htop amd64 3.4.1-5build1 [179 kB]
Fetched 179 kB in 1s (179 kB/s)
Selecting previously unselected package htop.
(Reading database ... 214213 files and directories currently installed.)
Preparing to unpack .../htop_3.4.1-5build1_amd64.deb ...
Unpacking htop (3.4.1-5build1) ...
Setting up htop (3.4.1-5build1) ...
Processing triggers for hicolor-icon-theme (0.18-2) ...
Processing triggers for gnome-menus (3.38.0-1ubuntu2) ...
Processing triggers for desktop-file-utils (0.28-1) ...
Processing triggers for man-db (2.13.1-1) ...
you@laptop:~$ which htop
/usr/bin/htop
you@laptop:~$ htop --version
htop 3.4.1
```

**Worked example 2: a package with dependencies.** `postgresql-client` gives you `psql`, the command-line client for PostgreSQL, the database Chama uses (R11 and Stage 2).

```
you@laptop:~$ sudo apt install postgresql-client
Installing:
  postgresql-client

Installing dependencies:
  libpq5                    postgresql-client-common
  postgresql-client-18

Suggested packages:
  postgresql-18      postgresql-doc-18

Summary:
  Upgrading: 0, Installing: 4, Removing: 0, Not Upgrading: 4
  Download size: 1,596 kB
  Space needed: 5,125 kB / 182 GB available

Continue? [Y/n] y
Get:1 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 postgresql-client-common all 281 [37.2 kB]
Get:2 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 libpq5 amd64 18.1-1 [158 kB]
Get:3 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 postgresql-client-18 amd64 18.1-1 [1,388 kB]
Get:4 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 postgresql-client all 18+281 [11.8 kB]
Fetched 1,596 kB in 2s (798 kB/s)
Selecting previously unselected package postgresql-client-common.
(Reading database ... 214231 files and directories currently installed.)
Preparing to unpack .../0-postgresql-client-common_281_all.deb ...
Unpacking postgresql-client-common (281) ...
Selecting previously unselected package libpq5:amd64.
Preparing to unpack .../1-libpq5_18.1-1_amd64.deb ...
Unpacking libpq5:amd64 (18.1-1) ...
Selecting previously unselected package postgresql-client-18.
Preparing to unpack .../2-postgresql-client-18_18.1-1_amd64.deb ...
Unpacking postgresql-client-18 (18.1-1) ...
Selecting previously unselected package postgresql-client.
Preparing to unpack .../3-postgresql-client_18+281_all.deb ...
Unpacking postgresql-client (18+281) ...
Setting up postgresql-client-common (281) ...
Setting up libpq5:amd64 (18.1-1) ...
Setting up postgresql-client-18 (18.1-1) ...
Setting up postgresql-client (18+281) ...
Processing triggers for man-db (2.13.1-1) ...
Processing triggers for libc-bin (2.42-0ubuntu3) ...
you@laptop:~$ psql --version
psql (PostgreSQL) 18.1 (Ubuntu 18.1-1)
you@laptop:~$ sudo apt remove postgresql-client
The following packages were automatically installed and are no longer required:
  libpq5                    postgresql-client-common
  postgresql-client-18
Use 'sudo apt autoremove' to remove them.

REMOVING:
  postgresql-client

Summary:
  Upgrading: 0, Installing: 0, Removing: 1, Not Upgrading: 4
  Freed space: 17.0 kB

Continue? [Y/n] y
(Reading database ... 214274 files and directories currently installed.)
Removing postgresql-client (18+281) ...
Processing triggers for man-db (2.13.1-1) ...
you@laptop:~$ sudo apt autoremove
REMOVING:
  libpq5                    postgresql-client-common
  postgresql-client-18

Summary:
  Upgrading: 0, Installing: 0, Removing: 3, Not Upgrading: 4
  Freed space: 5,108 kB

Continue? [Y/n] y
(Reading database ... 214270 files and directories currently installed.)
Removing postgresql-client-18 (18.1-1) ...
Removing libpq5:amd64 (18.1-1) ...
Removing postgresql-client-common (281) ...
Processing triggers for man-db (2.13.1-1) ...
Processing triggers for libc-bin (2.42-0ubuntu3) ...
```

Installing one package brought three more. Removing it left those three behind, and `autoremove` cleared them. On your laptop the `Get:` lines take a few seconds each, as the files download.

**Try it.**

1. Install `sl`, then run it. Predict whether apt will ask `Continue?`, and why.
2. Remove it again. Will apt ask this time?

<details><summary>Answer</summary>

```
you@laptop:~$ sudo apt install sl
Installing:
  sl

Summary:
  Upgrading: 0, Installing: 1, Removing: 0, Not Upgrading: 4
  Download size: 12.4 kB
  Space needed: 52.0 kB / 182 GB available

Get:1 http://ke.archive.ubuntu.com/ubuntu resolute/universe amd64 sl amd64 5.02-1 [12.4 kB]
Fetched 12.4 kB in 1s (12.4 kB/s)
Selecting previously unselected package sl.
(Reading database ... 214231 files and directories currently installed.)
Preparing to unpack .../sl_5.02-1_amd64.deb ...
Unpacking sl (5.02-1) ...
Setting up sl (5.02-1) ...
Processing triggers for man-db (2.13.1-1) ...
you@laptop:~$ sl
you@laptop:~$ sudo apt remove sl
REMOVING:
  sl

Summary:
  Upgrading: 0, Installing: 0, Removing: 1, Not Upgrading: 4
  Freed space: 52.0 kB

Continue? [Y/n] y
(Reading database ... 214240 files and directories currently installed.)
Removing sl (5.02-1) ...
Processing triggers for man-db (2.13.1-1) ...
```

The install didn't ask: `sl`'s dependencies were already installed, so the plan was only what you asked for. The removal asked, because every plan that removes something asks.
</details>

### Part 4 · Versions and upgrades (15 min)

**The idea.** Every package has a version, like `1:2.53.0-1ubuntu1.1`: the program's own version (`2.53.0`), then Ubuntu's packaging of it (`-1ubuntu1.1`). A number ending in `.1`, `.2` usually means a fix Ubuntu added later.

`apt policy NAME` shows the **installed** version, the **candidate** (the newest your sources offer), and where each comes from. `***` marks the installed one.

`sudo apt upgrade` installs every waiting update. It always asks first. Do it once a week, or whenever Ubuntu's updater pops up:

```
sudo apt update
sudo apt upgrade
```

**Why Ubuntu's versions lag behind.** An Ubuntu release freezes most versions on the day it ships, then adds only security and bug fixes. 26.04 is supported for years with Git 2.53 even after Git's own site moves on. That's on purpose: nothing changes under you. When you need newer software, it comes from the maker's own source (part 5) or another installer (uv, in R08).

**Worked example.**

```
you@laptop:~$ apt policy git
git:
  Installed: 1:2.53.0-1ubuntu1
  Candidate: 1:2.53.0-1ubuntu1.1
  Version table:
     1:2.53.0-1ubuntu1.1 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 Packages
        500 http://security.ubuntu.com/ubuntu resolute-security/main amd64 Packages
 *** 1:2.53.0-1ubuntu1 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 Packages
        100 /var/lib/dpkg/status
you@laptop:~$ sudo apt upgrade
Upgrading:
  git         git-man     libssl3t64  openssl

Summary:
  Upgrading: 4, Installing: 0, Removing: 0, Not Upgrading: 0
  Download size: 10.0 MB
  Space needed: 12.3 kB / 182 GB available

Continue? [Y/n] y
Get:1 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 git-man all 1:2.53.0-1ubuntu1.1 [2,284 kB]
Get:2 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 git amd64 1:2.53.0-1ubuntu1.1 [4,124 kB]
Get:3 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 libssl3t64 amd64 3.5.3-1ubuntu1.1 [2,153 kB]
Get:4 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 openssl amd64 3.5.3-1ubuntu1.1 [1,478 kB]
Fetched 10.0 MB in 11s (913 kB/s)
(Reading database ... 214231 files and directories currently installed.)
Preparing to unpack .../0-git-man_1%3a2.53.0-1ubuntu1.1_all.deb ...
Unpacking git-man (1:2.53.0-1ubuntu1.1) over (1:2.53.0-1ubuntu1) ...
Preparing to unpack .../1-git_1%3a2.53.0-1ubuntu1.1_amd64.deb ...
Unpacking git (1:2.53.0-1ubuntu1.1) over (1:2.53.0-1ubuntu1) ...
Preparing to unpack .../2-libssl3t64_3.5.3-1ubuntu1.1_amd64.deb ...
Unpacking libssl3t64:amd64 (3.5.3-1ubuntu1.1) over (3.5.3-1ubuntu1) ...
Preparing to unpack .../3-openssl_3.5.3-1ubuntu1.1_amd64.deb ...
Unpacking openssl (3.5.3-1ubuntu1.1) over (3.5.3-1ubuntu1) ...
Setting up git-man (1:2.53.0-1ubuntu1.1) ...
Setting up git (1:2.53.0-1ubuntu1.1) ...
Setting up libssl3t64:amd64 (3.5.3-1ubuntu1.1) ...
Setting up openssl (3.5.3-1ubuntu1.1) ...
Processing triggers for man-db (2.13.1-1) ...
you@laptop:~$ apt policy git
git:
  Installed: 1:2.53.0-1ubuntu1.1
  Candidate: 1:2.53.0-1ubuntu1.1
  Version table:
 *** 1:2.53.0-1ubuntu1.1 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute-updates/main amd64 Packages
        500 http://security.ubuntu.com/ubuntu resolute-security/main amd64 Packages
        100 /var/lib/dpkg/status
     1:2.53.0-1ubuntu1 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute/main amd64 Packages
you@laptop:~$ apt list --upgradable
```

**Try it.** Predict, then check: what are the installed and candidate versions of `tree` now? Will `sudo apt upgrade` change it?

<details><summary>Answer</summary>

```
you@laptop:~$ apt policy tree
tree:
  Installed: 2.3.1-1
  Candidate: 2.3.1-1
  Version table:
 *** 2.3.1-1 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute/universe amd64 Packages
        100 /var/lib/dpkg/status
```

Installed and candidate are the same, so there's nothing to upgrade.
</details>

### Part 5 · Sources: where apt looks (20 min)

**The idea.** apt's **sources** live in files in `/etc/apt/sources.list.d/`. Each says: which kind of packages (`Types: deb`), at which address (`URIs`), for which release (`Suites`), from which parts (`Components`), checked with which key (`Signed-By`).

The **key** is the important line. Every source signs its package lists. apt checks the signature with the key named in `Signed-By`, and refuses lists that don't match. That's what stops a fake mirror from feeding you a poisoned package.

Ubuntu's own sources are in `ubuntu.sources`. Docker's are in `docker.sources`, which C01.M01 made by following Docker's instructions:

1. Download Docker's key into `/etc/apt/keyrings/docker.asc` (with `curl`).
2. Write `docker.sources`, pointing at `download.docker.com` and naming that key.
3. `sudo apt update`, so apt learns what Docker's source offers.
4. `sudo apt install docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin`.

**Why Docker from Docker's source?** Ubuntu offers its own build, `docker.io`, in `universe`. Docker's own packages are newer, come with the Compose plugin that R11 needs, and are what Docker's documentation describes. The two can't both be installed: they replace each other (Break it shows it).

Not everything comes from apt. **Snap** is Ubuntu's other installer (Firefox and some editors come as snaps; `snap list` shows them). uv installed itself into `~/.local/bin` with its own script (R04 and R08).

**Worked example.**

```
you@laptop:~$ ls /etc/apt/sources.list.d
docker.sources  ubuntu.sources
you@laptop:~$ grep -v "^#" /etc/apt/sources.list.d/ubuntu.sources

Types: deb
URIs: http://ke.archive.ubuntu.com/ubuntu/
Suites: resolute resolute-updates resolute-backports
Components: main universe restricted multiverse
Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg

Types: deb
URIs: http://security.ubuntu.com/ubuntu/
Suites: resolute-security
Components: main universe restricted multiverse
Signed-By: /usr/share/keyrings/ubuntu-archive-keyring.gpg
you@laptop:~$ cat /etc/apt/sources.list.d/docker.sources
Types: deb
URIs: https://download.docker.com/linux/ubuntu
Suites: resolute
Components: stable
Architectures: amd64
Signed-By: /etc/apt/keyrings/docker.asc
you@laptop:~$ head -n 1 /etc/apt/keyrings/docker.asc
-----BEGIN PGP PUBLIC KEY BLOCK-----
you@laptop:~$ apt policy docker-ce docker.io
docker-ce:
  Installed: 5:29.4.0-1~ubuntu.26.04~resolute
  Candidate: 5:29.4.0-1~ubuntu.26.04~resolute
  Version table:
 *** 5:29.4.0-1~ubuntu.26.04~resolute 500
        500 https://download.docker.com/linux/ubuntu resolute/stable amd64 Packages
        100 /var/lib/dpkg/status
docker.io:
  Installed: (none)
  Candidate: 29.1.3-0ubuntu4.1
  Version table:
     29.1.3-0ubuntu4.1 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute-updates/universe amd64 Packages
        500 http://security.ubuntu.com/ubuntu resolute-security/universe amd64 Packages
     29.1.3-0ubuntu4 500
        500 http://ke.archive.ubuntu.com/ubuntu resolute/universe amd64 Packages
```

`grep -v "^#"` (R02) hid the long comments at the top of `ubuntu.sources`. Two sections: the archive (three suites: the release itself, its updates, its backports) and the security server. `apt policy` shows `docker-ce` comes from `download.docker.com` and `docker.io` from Ubuntu's archive.

**Try it.**

1. Which components does your laptop take from Ubuntu? Which suite brings security fixes?
2. On your laptop: `ls /etc/apt/sources.list.d`. Is Docker's file called `docker.sources` or `docker.list`? (Older instructions wrote `docker.list`, one line, same meaning.) Then `apt policy docker-ce`: which version is installed?

<details><summary>Answer to 1</summary>

`main universe restricted multiverse`, from `Components:`. Security fixes come from `resolute-security`, from `security.ubuntu.com`.
</details>

<details><summary>Answer to 2</summary>

Either is fine. A one-line `docker.list` looks like `deb [arch=amd64 signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu resolute stable`: the same four facts. The version is whatever was newest the day C01.M01 ran, or since your last upgrade.
</details>

### Break it (25 min)

Cause each fault **on purpose** in the practice shell, in the order given. For each one, write three lines in the box under it:

- what apt (or the shell) said
- why
- the fix

Then open the check.

1. `apt install htop` (no `sudo`).

<details><summary>Check 1</summary>

`Error: Could not open lock file /var/lib/dpkg/lock-frontend - open (13: Permission denied)` and `Unable to acquire the dpkg frontend lock ... are you root?`. Installing changes the system, which needs root; the lock file is how apt stops two installs at once. Fix: `sudo apt install htop`.
</details>

2. `sudo apt install htpo`

<details><summary>Check 2</summary>

`Error: Unable to locate package htpo`. No source offers a package by that name: a typo. Fix: check the spelling, or `apt search` for it. (The same message comes when a source was just added and you haven't run `sudo apt update` yet.)
</details>

3. `sudo apt install postgresql-client`, and answer `n`.

<details><summary>Check 3</summary>

`Abort.`, and nothing changed. That's the point of the question: you read the plan, and said no. Answering `n` is always safe.
</details>

4. `sudo apt install docker.io`. Read the plan, then answer `n`.

<details><summary>Check 4</summary>

The plan installs Ubuntu's `docker.io` and **removes** `docker-ce`, `docker-ce-cli` and `containerd.io`: the Docker from Docker's source that C01.M01 set up. Two packages of the same software replace each other. Saying yes here would swap your Docker for a different build. Fix: `n`, and install Docker's packages by their names, `docker-ce` and the rest.
</details>

5. `apt list --installed | grep htop`

<details><summary>Check 5</summary>

The answer comes, but first `WARNING: apt does not have a stable CLI interface. Use with caution in scripts.`. apt's output is made for people and may change between versions, so it warns when its output goes into a pipe or a file. In scripts, use `dpkg -l` or `apt-get`, whose output stays the same.
</details>

6. `dpkg -S ~/.local/bin/uv`

<details><summary>Check 6</summary>

`dpkg-query: no path found matching pattern /home/you/.local/bin/uv`. uv didn't come from apt: it installed itself with its own script, so `dpkg` has no record of it, and `apt upgrade` won't update it. uv updates itself with `uv self update` (R08).
</details>

7. `sudo apt install postgresql-client` (answer `y`), then `sudo apt remove postgresql-client-common` (answer `y`), then `dpkg -l postgresql-client-common`.

<details><summary>Check 7</summary>

Removing one package took **three**: `postgresql-client-18` needs `postgresql-client-common`, and `postgresql-client` needs `postgresql-client-18`, so they went too. That's the `REMOVING:` line to read before answering. Then `dpkg -l` shows `rc`: removed, but its **c**onfiguration files are still on disk, kept in case you reinstall.
</details>

8. `sudo apt purge postgresql-client-common` (answer `y`), then `dpkg -l postgresql-client-common`.

<details><summary>Check 8</summary>

`Purging configuration files for postgresql-client-common`. `purge` is `remove` plus the settings; the `*` after the name in `REMOVING:` marks a purge. Now `dpkg` has no record at all. One more step: `sudo apt autoremove`, for the `libpq5` left behind.
</details>

9. A typo in a source: `echo "deb http://ke.archive.ubunto.com/ubuntu resolute main" | sudo tee /etc/apt/sources.list.d/typo.list`, then `sudo apt update`.

<details><summary>Check 9</summary>

`Err:` for that line, `Could not resolve 'ke.archive.ubunto.com'`, and two warnings at the end: the list from that source failed, and old lists are used instead. Everything else still updated. Fix: `sudo rm /etc/apt/sources.list.d/typo.list`, then `sudo apt update` again. (`echo` into `sudo tee` is how you write a root-owned file without an editor: R03, part 6.)
</details>

10. `sudo apt remove git`. Read the plan, then answer `n`.

<details><summary>Check 10</summary>

`REMOVING: git`, and a note that `git-man` (Git's manual pages) would no longer be needed. It would work, and every repository would still be there, but `git` would be gone until reinstalled. `n`. The habit: read the plan, especially when you didn't expect a question.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

| | |
|---|---|
| package | a program + its files + a version + what it needs |
| `sudo apt update` | refresh the lists; before installing or upgrading |
| `apt search WORD` / `apt show NAME` | find / read the details |
| `sudo apt install NAME` | install it and what it needs |
| `Continue? [Y/n]` | read the plan first; `n` is always safe |
| `sudo apt remove NAME` / `purge NAME` | take it away / and its settings |
| `sudo apt autoremove` | clear dependencies nothing needs |
| `sudo apt upgrade` | install the waiting updates |
| `apt policy NAME` | installed and candidate versions, and from where |
| `dpkg -S FILE` / `dpkg -L NAME` / `dpkg -l NAME` | which package / which files / installed? |
| `/etc/apt/sources.list.d/` | where apt looks, and which key checks each source |

**Three habits**

1. `sudo apt update` before `install` or `upgrade`.
2. Read the plan, above all `REMOVING:`, before you answer.
3. New software from a maker's own source: their key in `/etc/apt/keyrings`, their `.sources` file, then `update`.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. In the practice shell:

1. Refresh the package lists, and list what can be upgraded.
2. Find which package provides `/usr/bin/tree`, and list the files it installed.
3. Install `htop` (if it's not already there), and show where its program is and its version.
4. Show `htop`'s installed and candidate versions, and where they come from.
5. Remove it, and check that `dpkg` agrees.

<details><summary>What it should look like</summary>

`sudo apt update` (and your password), `apt list --upgradable`; `dpkg -S /usr/bin/tree` (`tree: /usr/bin/tree`), `dpkg -L tree`; `sudo apt install htop`, `which htop`, `htop --version`; `apt policy htop`; `sudo apt remove htop` (answer `y`), then `dpkg -l htop` says no packages found.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"I type `sudo apt install postgresql-client`. What does apt do, step by step, from reading its sources to `psql` working?"*

### Comeback variants

- **Part 1.** Which package put `/usr/bin/docker` on the laptop? List three of its files.
- **Part 2.** Without installing it, find what `lsof` does, how big it is, and what it depends on.
- **Part 3.** Install `strace`, run `which strace`, then remove it. Did apt ask either time? Why?
- **Part 4.** Show the installed and candidate versions of `openssl`, then bring it up to date.
- **Part 5.** From `docker.sources`, name the address, the release, the component and the key file. Why does the key line matter?

### Self-check quiz C00.Q06

1. What is a package, and what is a dependency?
2. What does `sudo apt update` change, and what doesn't it change?
3. Why does `apt install` without `sudo` fail?
4. When does `apt install` ask `Continue? [Y/n]`, and what does the capital `Y` mean?
5. What's the difference between `remove`, `purge` and `autoremove`?
6. What does `rc` mean in `dpkg -l`?
7. Which command tells you which package a file came from?
8. What do "installed" and "candidate" mean in `apt policy`?
9. Why do Ubuntu's versions lag behind the makers' newest?
10. What four things does a `.sources` file say, and what is `Signed-By` for?
11. Why does the laptop's Docker come from `download.docker.com` and not Ubuntu's `docker.io`?
12. Name two ways software got onto your laptop without apt.

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q06 ≥ 80%.

**Then, outside:** Shotts, chapter 14, "Package Management", on Sun 3 Jan, as reference, with chapter 10 (R07's). It uses `apt-get` and `apt-cache`, the older commands: same jobs, plainer output, and the ones to use in scripts.

---

## Answer key

<details><summary><b>C00.Q00</b></summary>

1. Predict what you'll see, in a line in the Predict box. Then run it and compare.
2. Nothing to record yourself: opening the Answer marks it needed help. Three days later the part's comeback variant comes back in Today's practice, and you do it cold.
3. No. The end check, Do it cold and the explain-back are done without AI or notes. Ask AI is still there, but using it is recorded and counts as needed help.
4. Do it, explain it, and diagnose it (find the fault when it goes wrong), all without help.
5. Pulling an answer from memory strengthens it far more than reading it again does; re-reading only feels like learning.
</details>

<details><summary><b>C00.Q01</b></summary>

1. `ls` is the program, `-l` the option, `/etc` the argument.
2. `~` is your home folder (`/home/you`); `..` is the folder above the one you're in.
3. Absolute: `~/rung1/notes` (or `/home/you/rung1/notes`). Relative: `rung1/notes`.
4. **3**
5. `/home/you/rung1`
6. Names are case-sensitive: `Notes` and `notes` are different names. Use `cd notes` (Tab completion avoids it).
7. The space split it into two arguments, so you got two folders, `chama` and `files` (or "File exists" for `chama` if it was already there). Type `mkdir chama-files`, or quote it: `mkdir "chama files"`.
8. `loans` is a folder, and plain `rm` deletes only files. Use `rmdir loans` if it's empty, or `rm -r loans` to delete it with its contents (check first).
9. You're inside a viewer (`less` or `man`), so your typing goes to the viewer, not the shell. Press `q` to quit.
10. That place isn't yours to change; `/etc` belongs to the system. Make it in your home folder, for example `touch ~/hello`.
11. `rm` cannot be undone. `cp` and `mv` replace an existing file silently (add `-i` to be asked first).
12. Ctrl + C.
</details>

<details><summary><b>C00.Q02</b></summary>

1. Lines, words and characters (bytes), then the file's name. `wc -l` prints only the lines.
2. `>` puts the output into a file, wiping what was there first; `>>` adds it to the end.
3. The error comes to the screen (errors aren't caught by `>`). `out.txt` exists but is empty: the shell made it before `ls` ran.
4. Without `-n`, `sort` compares text character by character: `1000` and `150` both start with `1`, and `0` comes before `5`. `sort -n` sorts them as numbers.
5. `uniq` only spots repeats that sit next to each other; `sort` puts them together.
6. Every line that doesn't contain `INFO`: here, the warnings and errors.
7. `grep` is case-sensitive: `error` matches only the backup line's `errors`. `-i` makes it match `ERROR` too.
8. A file name: `grep` takes the first argument as the pattern and the rest as files. Quote the two words: `grep "Payment callback" app.log`.
9. It sends the output of the command on its left into the command on its right, as that command's input.
10. `sort -u attendance.txt | wc -l` (or `sort attendance.txt | uniq | wc -l`).
11. It ends up empty. The shell empties `m.txt` for `>` before `sort` reads it, so `sort` sorts nothing.
12. With no file and no pipe, it's waiting for you to type its input. Ctrl + C stops it.
</details>

<details><summary><b>C00.Q03</b></summary>

1. `whoami`: your user name. `id`: your user and group numbers and every group you're in. `groups`: the group names for this session.
2. `/etc/group`.
3. root (the owner) may read and change it; members of the `shadow` group may read it; nobody else may do either.
4. `w`: make, rename or delete things inside it. `x`: go into it (`cd`) and reach anything inside.
5. `644` is `rw-r--r--`; `750` is `rwxr-x---`.
6. `chmod g+w,o-r file` (two changes joined by a comma, no space).
7. `x` for you (the owner). `chmod u+x hello.sh`.
8. Without a path, the shell only looks for commands in a fixed list of folders, and the current folder isn't one. `./` gives the path. (R04: `PATH`.)
9. Your own password, not root's. About 15 minutes.
10. Your own shell does the `>` before `sudo` runs, and you can't write in `/etc`. Use `echo hi | sudo tee /etc/x`.
11. The folder belongs to root, because root made it, and its `rwxr-xr-x` gives others no `w`. Fix: `sudo chown you:you` on the folder (and keep `sudo` out of your home folder).
12. Your session's groups were read when you logged in; the change is only in `/etc/group` so far (`groups you` shows it). Log out and back in, or `newgrp docker` in that terminal.
</details>

<details><summary><b>C00.Q04</b></summary>

1. With spaces, the shell reads `name` as a command, with `=` and `Wanjiku` as its arguments, and there's no command called `name`. Write `name=Wanjiku`, with no spaces.
2. `Umoja`, then `$chama`: single quotes keep `$` as typed.
3. An empty line: it asks for a variable called `chamas`, which doesn't exist. `echo "${chama}s"`.
4. A plain variable exists only in this shell. An environment variable (one that's exported) is copied to every program the shell starts, including scripts.
5. It wasn't exported, and the script runs in a new bash that gets only the environment. `export` it, then run the script again.
6. A list of folders, joined by `:`, where the shell looks for a command's file. Left to right; the first file found wins.
7. `try.sh` has no `/`, so the shell searches the folders in `PATH`, and its folder isn't one of them. `./try.sh` names the file itself, so there's no search.
8. `cd` is built into bash, so there's no file, and `which` only finds files. `type cd` says `cd is a shell builtin`.
9. `export PATH="$HOME/tools:$PATH"`
10. A terminal reads `~/.bashrc` once, when it starts, so this one read it before the change. `source ~/.bashrc`, `exec bash`, or a new terminal (any two).
11. `PATH` now holds only `~/tools`, so no program in `/usr/bin` can be found; builtins like `cd` still work. `export PATH=/usr/bin:/bin:$PATH`, or close the terminal and open a new one, since the change was never saved.
12. `which -a name` (or `type -a name`): every copy on `PATH`, in the order they're found. The first one runs; check it's the one you expect.
</details>

<details><summary><b>C00.Q90</b></summary>

1. Recall makes you rebuild the memory, which strengthens it; re-reading only makes the page familiar, and familiar feels like knowing. That feeling is the illusion of knowing.
2. Memory fades fastest in the first days after learning, and a recall just as it starts to fade does the most good. Later comebacks and cards go further apart.
3. It shows exactly what you hadn't understood yet, and the answer sticks better after you've had a go, even a wrong one.
4. Break it and the stage check. Recognising a fault from what the computer says is a different skill from doing the task, and you only learn it by meeting the faults.
5. Break it, with every fault caused and fixed, and reviews mostly Good.
6. Opening the answer before writing one; marking the check "I didn't"; using AI in a Try it, Break it, Do it cold or the end check.
7. It retires: it stops coming back.
8. Mode 0. Using AI is recorded and counts as needed help.
9. The spec, the review, the tests, security and the deploy, plus an explain-back of what ships.
10. Any three of: ledger posting and balances; reconciliation rules; sign-in and permissions (who may see what); secrets and payment credentials; data protection; migrations and restores of real data.
11. For example: *"After `chama=Umoja`, why does a script print nothing for `$chama`?"* One idea, a reason, one answer. "Explain variables" has no single answer, so it can't be checked.
12. What it's for; how it works; how it goes wrong; how you'd check it.
</details>

<details><summary><b>C00.Q05</b></summary>

1. The email recorded in every commit you make on this laptop. It's kept in `~/.gitconfig`, under `[user]`.
2. A hidden folder, `.git`, where Git keeps every version, its settings and its history.
3. The working folder, the staging area and the history. `git add` moves a change into the staging area; `git commit` saves the staging area into the history.
4. Git can see the file but has never been told to keep it: it's in no commit and not staged.
5. So one commit holds one change: you choose exactly what goes in, even when several files have changed.
6. A few words saying what the commit does, starting with a verb: `Add the member list`. Not `update`.
7. `git diff` shows changes not yet added (folder against staging area); `git diff --staged` shows what's staged for the next commit (staging area against the last commit).
8. `git restore FILE` (without `--staged`): it throws away changes that were never committed, so Git has no copy to bring back.
9. It was committed before `.gitignore` named it, and `.gitignore` only affects untracked files. `git rm --cached FILE`, then commit. If it held a secret, change the secret: it's still in the history.
10. `origin` is the name of the remote, the copy on GitHub. `-u` pairs your `main` with GitHub's `main`, so `git status` can compare them and a plain `git push` knows where to go.
11. A private key, which never leaves your laptop, and a public key (`id_ed25519.pub`). GitHub gets the public one.
12. You have two commits GitHub doesn't have yet. `git push`.
</details>

<details><summary><b>C00.Q06</b></summary>

1. One piece of software ready to install: the program, its files, a version, and the list of other packages it needs. A dependency is a package another package needs to work.
2. It refreshes the package lists (what each source offers, and the versions). It doesn't install, upgrade or remove any software.
3. Installing changes the system, so apt must be root to take the dpkg lock: "are you root?".
4. When the plan holds more than you asked for (dependencies) or removes anything. The capital `Y` means Enter alone answers yes.
5. `remove` takes a package away but keeps its settings; `purge` takes the settings too; `autoremove` takes away dependencies that nothing needs any more.
6. Removed, with its configuration files still on disk.
7. `dpkg -S FILE`.
8. Installed: the version on the laptop now. Candidate: the newest version the sources offer, the one `install` or `upgrade` would bring.
9. A release freezes most versions when it ships and then takes only security and bug fixes, so nothing changes under you during its years of support.
10. What kind of packages (`Types`), where (`URIs`), for which release (`Suites`), from which parts (`Components`). `Signed-By` names the key that checks the source's signature, so a fake mirror's lists are refused.
11. Docker's own packages are newer, include the Compose plugin R11 needs, and match Docker's documentation; C01.M01 followed those instructions. Ubuntu's `docker.io` would replace them.
12. Any two: uv's own install script (into `~/.local/bin`); snaps (`snap list`); a program's own `.deb` file or installer.
</details>
