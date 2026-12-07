# FSE-C00 · Workbench from zero

**Full-Stack Development & Engineering Playbook · Software track · Pilot**

| Field | Value |
|---|---|
| Version / date | 0.2 · 6 Dec 2026 (pilot, built into HAMWE 2 0.10) |
| Replaces | The start of C01.M01. The old M01 becomes the last rung of this ramp |
| Prerequisites | None. Assumes you have never used a terminal |
| Hour budget | Lesson zero 0.5 h · Rung 1 about 3.5 h |
| AI | Explains only. See lesson zero, part 4 |

## 0. About this volume

### 0.1 Why this volume exists

C01.M01 lost you at its first reading. That wasn't your fault. It was written for someone coming back to the work, it installed five toolchains in one lesson, and it leaned on about a dozen ideas it never taught. This volume starts from zero and climbs in rungs, one idea at a time. The old M01, including its six-fault drill, comes back at the top as the final test.

Your laptop already has everything M01 installed. Those tools are not wasted. Each rung opens one of them up and explains it.

### 0.2 The ramp (draft, to be fixed by the audit)

| Rung | The one idea | Prepares you for (old M01 drill fault) | Outside material that fits |
|---|---|---|---|
| R01 | The shell: moving around and handling files and folders by typing | Everything after it | Shotts, chapters 1–4 (after the lesson) |
| R02 | Text and pipes: reading, searching and joining commands | Reading logs and errors | ALX "I/O redirections and filters" |
| R03 | Who can do what: users, groups, permissions, `sudo` | Fault 4: Docker "permission denied" after `usermod` | ALX "Shell, permissions" |
| R04 | Where commands come from: PATH, variables, `~/.bashrc`, scripts | Fault 3 (wrong Node) and "open a new terminal" | ALX "init files, variables and expansions" |
| R05 | Installing software: `apt`, packages, sources, versions | Why Docker comes from Docker's own source | — |
| R06 | Programs running: processes, ports, localhost | Fault 6: port 5432 open on office Wi-Fi | ALX "processes and signals", "Networking basics" |
| R07 | Python on a machine: interpreter, packages, environments, uv | Faults 1 and 5: pip refused, wrong Python | After *100 Days of Code* Day 15 |
| R08 | Containers: image, container, volume; Postgres in Docker | Fault 2: PostgreSQL 18's data path | Chama's own Compose file |
| R09 | Editor and debugger | The debugger quick-start | — |
| R10 | Capstone: rebuild the workbench without help, then the old drill cold | All six faults | — |

Node and fnm leave this ramp. They return with JavaScript (C04). Chama runs on Django and htmx with no Node toolchain.

**About ALX's shell projects.** ALX's checker usually reads your answers as small script files in a GitHub repository. If that is how your projects work (check one task on the platform), they need scripts, permissions and Git. Those come in R03, R04 and the Git lesson, so ALX's shell projects are used from there on, as extra practice with a checker.

### 0.3 This week (ramp week, Mon 7 – Sun 13 Dec)

About an hour a day, five days:

| Day | Do |
|---|---|
| Mon | Lesson zero · Rung 1: why, parts 1–2 |
| Tue | Parts 3–4 |
| Wed | Parts 5–6 |
| Thu | Part 7 · Break it |
| Fri | Summary · Do it cold · end check · explain-back |

If you have time at the weekend, carry on with *100 Days of Code* at Day 2. Do every exercise without AI. It's pitched at real beginners, and it becomes the Python ramp.

### 0.4 The pilot log (the most useful thing you'll send back)

This volume is a test of the new lesson design before it's used on seven tracks. At the foot of each part, HAMWE asks for one line of the **pilot log**:

- **Clear**, **shaky** or **lost**
- if shaky or lost: the exact sentence or command where it happened

It notes how long the part really took by itself. At the end of the week, open the lesson's page and press **Copy the log to send**. It decides how the rest of the rebuild is written.

### 0.5 Using it in HAMWE

It comes built in from HAMWE 2 0.10: both lessons are at the front of Software's plan, so **Start lesson** on Software's Learn opens lesson zero. Each part opens on its own page, with the practice shell inside the Try its, your notebook beside it (Split) and the pilot log at the foot of each part. Time spent reading is logged to the lesson by itself.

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
- If you open **Answer**, the exercise counts as **needed help**. That's fine; it is information, not failure. HAMWE records it, and three days later that part's **comeback variant** (listed at the end of the lesson) comes back in **Today's practice**, to do cold. Hints alone don't count as needed help.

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

That's the whole file: one line. When `uv run` works in this folder, it reads this line to decide which Python to use. That's why the old drill's fault 5 (the wrong Python) starts with "check `.python-version`". R07 picks this up.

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

On Ubuntu you'll likely see `Command 'pwdd' not found, did you mean:` followed by `command 'pwd' from deb coreutils`. A plainer shell just says `pwdd: command not found`. Either way, it's a typo: there's no program called `pwdd`. Fix: `pwd`. When the program really isn't installed, this same message is how you find out (R05).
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

**Then, if you want more:** William Shotts, *The Linux Command Line*, free online edition at linuxcommand.org, chapters 1–4. Read it **after** this lesson, as reference, not before. It covers the same ground in more depth.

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
