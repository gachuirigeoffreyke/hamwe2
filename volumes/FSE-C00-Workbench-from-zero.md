# FSE-C00 · Workbench from zero

**Full-Stack Development & Engineering Playbook · Software track · Pilot**

| Field | Value |
|---|---|
| Version / date | 0.3 · 10 Dec 2026 (batch 1: R02 and R03, built into HAMWE 2 0.11) |
| Replaces | The start of C01.M01, and C01.M02–M03. The old M01 becomes the last rung of this ramp, R12 |
| Prerequisites | None. Assumes you have never used a terminal |
| Hour budget | Lesson zero 0.5 h · R01 3.5 h · R02 3 h · R03 3 h (R04–R12 arrive in later batches) |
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

### 0.3 Batch 1 (Thu 10 – Wed 16 Dec)

About 2.5 hours a day, workbench and Python rungs alternating:

| Day | Do |
|---|---|
| Thu 10 Dec | P01 Values and names (in *Python from zero*) |
| Fri 11 Dec | R02: why, parts 1–4 |
| Sat 12 Dec | Outside: *100 Days of Code*, Days 1–2 |
| Sun 13 Dec | Optional: Shotts, chapters 1–4 (R01's reference reading) |
| Mon 14 Dec | R02: parts 5–6, Break it, summary, Do it cold, end check · P02 starts |
| Tue 15 Dec | P02 Decisions |
| Wed 16 Dec | R03 Who can do what |

Batch 2 (P03, R04, L01, P04) arrives before Thu 17 Dec. The comebacks from R01 come back in Today's practice from Thu 10 Dec.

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

---

## [C00.L00] How these lessons work (lesson zero, short version)

**Time:** 25 min. **AI:** not needed.

This is the short version, enough to run this week's pilot. The full lesson zero comes later and serves every track. It will include the Angela Yu course if you buy it.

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

For now there are three rules. The full lesson zero will set out the AI modes properly.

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
