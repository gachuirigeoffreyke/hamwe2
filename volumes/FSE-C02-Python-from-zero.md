# FSE-C02 · Python from zero

**Full-Stack Development & Engineering Playbook · Software track · Stage 1**

| Field | Value |
|---|---|
| Version / date | 0.3 · 10 Dec 2026 (batch 3: P05 and P06, built into HAMWE 2 0.15) |
| Replaces | C02.M01–M03 (the old Python refresh). They stay in the Library as reference |
| Prerequisites | Lesson zero. No Python before |
| Hour budget | P01 2.5 h · P02 2.5 h · P03 3 h · P04 3 h · P05 3 h · P06 3 h (P07–P09 and Project 1 arrive in later batches) |
| AI | Explains only. See lesson zero, part 4 |

## 0. About this volume

### 0.1 Why this volume exists

The old Python module was a refresh for someone who already programmed. This volume starts from nothing and climbs in rungs, one idea each, like *Workbench from zero*. The two volumes alternate: a Python rung, then a workbench rung.

Python runs inside HAMWE for now. Each Try it has a code box with a **Run** button, so there is nothing to install and nothing to break. In R08 the same programs move onto your laptop.

From P06 on, a lesson can come with files. Each run starts in a fresh folder holding just those files, so a program that writes a file reads it back in the same run, and a mistake never carries into the next Try it.

### 0.2 The rungs

| Rung | The one idea | Planned for | Then, outside (on the Saturday shown) |
|---|---|---|---|
| P01 | Values and names: `print`, numbers, text, variables, f-strings, `input` | Thu 10 Dec | *100 Days of Code*, Days 1–2 · Sat 12 Dec |
| P02 | Decisions: comparisons, `if` / `elif` / `else`, `and` / `or` | Tue 15 Dec | *100 Days of Code*, Days 3–5 · Sat 19 Dec (with P03) |
| P03 | Lists and loops | Thu 17 Dec | (with P02's Saturday) |
| P04 | Functions | Tue 22 Dec | Days 6–8 · Sat 26 Dec; Days 10 and 12 · Sat 9 Jan |
| P05 | Dictionaries, sets, tuples | Thu 24 Dec | Day 9 · Sat 9 Jan; Day 11 · Sat 23 Jan |
| P06 | Files and errors | Tue 29 Dec | Day 13 · Sat 23 Jan; Day 24 · Sat 13 Feb |
| P07 | Modules and the standard library | Thu 31 Dec | Day 14 · Sat 6 Feb |
| P08 | Testing with pytest | Wed 6 Jan | — |
| P09 | Text and data: CSV, dates, `Decimal`, a first regex | Fri 8 Jan | Days 25–26 · Sat 20 Feb |
| PR1 | Project 1: a contributions ledger, built alone | Wed 13 – Fri 15 Jan | — |

The dates assume about 2.5 hours a day on weekdays for rungs, and one Saturday sitting of about 3 hours for outside practice. They move if you go faster or slower; the order doesn't. Outside practice runs a few weeks behind the rungs on purpose: doing a course's exercises after a gap is retrieval, which is what makes it stick. HAMWE shows each Saturday's outside practice as its own plan item with that date.

**About *100 Days of Code*.** Do every exercise without AI, after the rung that teaches its idea, never before. If a day uses something no rung has taught yet, skip that part and note it.

---

## [C02.P01] Values and names: your first Python

**Time:** about 2.5 h over two or three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** nothing to install. The first Run downloads Python into HAMWE (about 13 MB), then it works offline.
**Practice:** HAMWE's Python, inside each Try it. Your laptop's Python comes in R08.

**Learning outcomes.** By the end, without help, you can:

1. **Run** a short program and say what each line printed, and why.
2. **Calculate** with whole numbers and decimals using `+ - * / // % **`, and say why Python gives `500.0` instead of `500`.
3. **Store** values under names (variables), change them, and follow a program that does.
4. **Build** a line of text with an f-string, including money with two decimals and a thousands comma.
5. **Ask** the user for a value with `input()`, and turn their answer into a number.
6. **Diagnose** the five errors you'll meet most from the last line of the message: `NameError`, `SyntaxError`, `TypeError`, `ValueError`, `EOFError`.

### Why this lesson (5 min)

Every program is values with names, and rules that change them. A chama's records, the contributions page in Chama the app, a beam's load in `strlib`: underneath, each one is numbers and text, stored under names, combined and printed. This lesson is those pieces, one at a time. P02 adds decisions, P03 adds lists and loops, and by P09 you can write Project 1, a contributions ledger.

How the Python Try its work: each one has a code box with a **Run** button. Read the code, write your prediction, then run it. The code is yours to change. Nothing you type can harm anything.

### Part 1 · A program, and `print` (15 min)

**The idea.** A **program** is a list of instructions. Python reads it from the top, one line at a time, and does each one in turn.

`print(...)` shows whatever is inside its brackets. Text goes in quotes: `"Habari"`. Numbers don't: `12`. The quotes tell Python "this is text; take it exactly as written".

Put several things inside `print`, separated by commas, and it prints them on one line with a space between each.

A line that starts with `#` is a **comment**: a note for people reading the code. Python skips it.

**Worked example.**

```python
# my first program
print("Habari")
print(12)
print("Members:", 12)
print()
print("Done")
```

It prints:

```
Habari
12
Members: 12

Done
```

- The comment printed nothing.
- `"Members:", 12` came out with one space between, which `print` added.
- `print()` with nothing inside printed an empty line.

**Try it.** Predict each output, then run it.

1. What does this print? Count the lines before you run it.
```python
print("Chama")
print("Meeting", "on", "Saturday")
print(3)
```
2. Write a program that prints your own name on the first line and the number of days in a week on the second.

<details><summary>Answer to 1</summary>

```
Chama
Meeting on Saturday
3
```

Three lines: each `print` makes one line, and each comma became a single space.
</details>

<details><summary>Answer to 2</summary>

```python
print("Gashu")
print(7)
```

`7` has no quotes because it's a number. `print("7")` prints the same thing, but as text: part 3 shows where that difference starts to matter.
</details>

### Part 2 · Numbers and arithmetic (20 min)

**The idea.** Python has two kinds of number:

- **int**, a whole number: `12`, `500`, `-3`
- **float**, a number with a decimal point: `2.5`, `0.1`, `500.0`

| Operator | Does | Example | Gives |
|---|---|---|---|
| `+` | add | `500 + 300` | `800` |
| `-` | subtract | `500 - 300` | `200` |
| `*` | multiply | `12 * 500` | `6000` |
| `/` | divide (always gives a float) | `6000 / 12` | `500.0` |
| `//` | divide, and drop what's left over | `7 // 2` | `3` |
| `%` | what's left over (the remainder) | `7 % 2` | `1` |
| `**` | to the power of | `2 ** 10` | `1024` |

The order is the one from school maths: brackets first, then `**`, then `* / // %`, then `+ -`.

One warning: floats are very close, not exact. `0.1 + 0.2` prints `0.30000000000000004`. For a beam's load that's fine. For money it isn't, so money gets its own exact type in P09 (`Decimal`).

**Worked example.** A chama of 12 members; each pays 500 a month.

```python
print(12 * 500)
print(12 * 500 * 12)
print(6000 / 12)
print(6000 // 7)
print(6000 % 7)
print((500 + 300) * 2)
print(500 + 300 * 2)
```

```
6000
72000
500.0
857
1
1600
1100
```

1. The month's total, then the year's.
2. `6000 / 12` gave `500.0`, not `500`: `/` always gives a float, even when it divides exactly.
3. Sharing 6000 among 7: each gets 857 (`//`) and 1 shilling is left over (`%`).
4. The last two lines differ only by the brackets: with them, the adding happens first.

**Try it.**

1. Predict all four lines, then run it.
```python
print(10 / 4)
print(10 // 4)
print(10 % 4)
print(2 ** 3 + 1)
```
2. A loan of 15000 is repaid in 4 equal monthly amounts. Write a program that prints each amount on the first line; on the second, how many whole weeks there are in 100 days; on the third, how many days are left over.

<details><summary>Answer to 1</summary>

```
2.5
2
2
9
```

`10 // 4` is 2 because 4 fits into 10 twice; `10 % 4` is the 2 left over. `2 ** 3 + 1` is 8 + 1: the power is done before the adding.
</details>

<details><summary>Hint 1 for 2</summary>

Each amount is the loan divided by 4.
</details>

<details><summary>Hint 2 for 2</summary>

Whole weeks: `100 // 7`. Days left over: `100 % 7`.
</details>

<details><summary>Answer to 2</summary>

```python
print(15000 / 4)
print(100 // 7)
print(100 % 7)
```

```
3750.0
14
2
```
</details>

### Part 3 · Text: strings (15 min)

**The idea.** Python calls text a **string** (`str`): characters between quotes. Single quotes and double quotes both work: `'Chama'` and `"Chama"` are the same string.

| | Does | Example | Gives |
|---|---|---|---|
| `+` | joins two strings | `"Chama" + "App"` | `ChamaApp` |
| `*` | repeats a string | `"-" * 5` | `-----` |
| `len(...)` | counts the characters, spaces too | `len("KSh 500")` | `7` |

A number in quotes is text, not a number. `"500" + "500"` joins two strings and gives `500500`. `500 + 500` adds two numbers and gives `1000`. This one difference is behind a whole family of bugs.

**Worked example.**

```python
print("Chama" + " " + "App")
print("-" * 20)
print(len("Wanjiku"))
print(len("KSh 500"))
print("500" + "500")
print(500 + 500)
```

```
Chama App
--------------------
7
7
500500
1000
```

`+` doesn't add a space by itself (unlike the commas in `print`), so the first line joins a `" "` in the middle.

**Try it.**

1. Predict all four lines, then run it.
```python
print("ha" * 3)
print("5" + "5")
print(5 + 5)
print(len("Habari yako"))
```
2. Print a line of 30 `=` signs, then your name, then another line of 30 `=` signs. Use `*`; don't type 30 signs.

<details><summary>Answer to 1</summary>

```
hahaha
55
10
11
```

`len("Habari yako")` is 11: six letters, a space, four letters.
</details>

<details><summary>Answer to 2</summary>

```python
print("=" * 30)
print("Gashu")
print("=" * 30)
```
</details>

### Part 4 · Names: variables (20 min)

**The idea.** A **variable** is a name for a value. `members = 12` stores 12 under the name `members`. From then on, you can write `members` anywhere you would write 12.

Read `=` as "now stands for", not "equals". `total = total + 500` means: work out `total + 500` first, then make `total` stand for the answer. The right-hand side always goes first.

Naming rules:

- letters, digits and `_`, but not starting with a digit
- capitals matter: `Total` and `total` are two different names
- Python's style is lowercase words joined by `_`: `monthly_amount`

`type(x)` tells you what kind of value a name holds: `int`, `float` or `str`.

**Worked example.**

```python
members = 12
monthly = 500
total = members * monthly
print(total)
monthly = 600
print(total)
total = members * monthly
print(total)
print(type(members), type(6000 / 12), type("500"))
```

```
6000
6000
7200
<class 'int'> <class 'float'> <class 'str'>
```

The second `print` still shows 6000. `total` was worked out when line 3 ran; changing `monthly` afterwards doesn't redo it. You have to work it out again (line 7). A program isn't a spreadsheet: nothing updates by itself.

**Try it.**

1. Predict the three numbers, then run it.
```python
balance = 1000
balance = balance + 500
print(balance)
balance = balance - 200
print(balance)
balance = balance * 2
print(balance)
```
2. Write a program with `loan = 15000` and `months = 4`. Store the monthly repayment under the name `repayment` and print it. Then change `months` to 6 and print the repayment again, correctly.

<details><summary>Answer to 1</summary>

```
1500
1300
2600
```

Each line changes `balance`, and the next line starts from the new value.
</details>

<details><summary>Hint 1 for 2</summary>

`repayment = loan / months`
</details>

<details><summary>Hint 2 for 2</summary>

After you change `months`, the old `repayment` doesn't change by itself. You need the same line again before you print.
</details>

<details><summary>Answer to 2</summary>

```python
loan = 15000
months = 4
repayment = loan / months
print(repayment)
months = 6
repayment = loan / months
print(repayment)
```

```
3750.0
2500.0
```
</details>

### Part 5 · Building lines with f-strings (15 min)

**The idea.** An **f-string** is a string with `f` before the opening quote. Anything inside `{curly brackets}` is worked out, and the answer is put into the text: `f"Members: {members}"`.

After a colon inside the brackets, you can say how a number should look:

| Write | Means | `3750.0` shows as | `72000` shows as |
|---|---|---|---|
| `{x:.2f}` | two decimals | `3750.00` | `72000.00` |
| `{x:,}` | a comma between thousands | `3,750.0` | `72,000` |
| `{x:,.2f}` | both | `3,750.00` | `72,000.00` |
| `{x:.0f}` | no decimals (rounded) | `3750` | `72000` |

Forget the `f`, and the brackets print exactly as typed.

**Worked example.**

```python
name = "Wanjiku"
paid = 1500
due = 2000
print(f"{name} has paid KSh {paid:,}.")
print(f"Still owed: KSh {due - paid:,.2f}")
print(f"{name} has paid {paid / due * 100:.0f}% of her dues.")
print("Paid: {paid}")
```

```
Wanjiku has paid KSh 1,500.
Still owed: KSh 500.00
Wanjiku has paid 75% of her dues.
Paid: {paid}
```

The brackets can hold a whole calculation (`{due - paid}`). The last line had no `f`, so `{paid}` came out as plain text.

**Try it.**

1. Predict both lines, then run it.
```python
total = 72000
members = 12
print(f"Total: KSh {total:,}")
print(f"Each: KSh {total / members:,.2f}")
```
2. With `item = "bags of cement"`, `count = 40` and `price = 850`, print exactly `40 bags of cement cost KSh 34,000.00`, using one f-string.

<details><summary>Answer to 1</summary>

```
Total: KSh 72,000
Each: KSh 6,000.00
```
</details>

<details><summary>Hint 1 for 2</summary>

Three things go in brackets: the count, the item, and the cost, which is a calculation.
</details>

<details><summary>Answer to 2</summary>

```python
item = "bags of cement"
count = 40
price = 850
print(f"{count} {item} cost KSh {count * price:,.2f}")
```
</details>

### Part 6 · Asking the user: `input` (20 min)

**The idea.** `input("question ")` shows the question, waits for the person to type an answer and press Enter, and hands back what they typed. Keep it under a name: `name = input("Your name? ")`.

What `input` hands back is **always text**, even when the person typed digits. To use it as a number, convert it:

- `int(...)` for whole numbers: `amount = int(input("Amount? "))`
- `float(...)` for decimals: `length = float(input("Length (m)? "))`

**In HAMWE:** when the code uses `input`, a box appears under it, labelled *Input lines*. Type the answers there, one per line, **before** you press Run. HAMWE hands them over in order and shows each one after its question, as a terminal would. On your laptop (R08), the program stops and waits for you to type.

**Worked example.** With `Akinyi` and `500` in the input box:

```python
name = input("Member name? ")
amount = int(input("Amount paid? "))
print(f"{name} paid KSh {amount:,}. A year at that rate is KSh {amount * 12:,}.")
```

```
Member name? Akinyi
Amount paid? 500
Akinyi paid KSh 500. A year at that rate is KSh 6,000.
```

Without `int(...)`, `amount * 12` would repeat the text `500` twelve times. Break it shows that.

**Try it.**

1. Put `3` in the input box. Predict all three lines, then run it.
```python
n = input("How many? ")
print(n * 3)
print(int(n) * 3)
```
2. Write a program that asks for a beam's length in metres and the load on it in kN per metre, both possibly with decimals, and prints the total load. With `2.5` and `15` in the input box, the last line should be `Total load: 37.5 kN`.

<details><summary>Answer to 1</summary>

```
How many? 3
333
9
```

`n` is the text `"3"`, so `n * 3` repeats it. `int(n)` is the number 3, so `int(n) * 3` multiplies.
</details>

<details><summary>Hint 1 for 2</summary>

Both answers can have decimals, so wrap each `input(...)` in `float(...)`.
</details>

<details><summary>Hint 2 for 2</summary>

The total load is the length times the load per metre. Put that calculation inside the brackets of an f-string.
</details>

<details><summary>Answer to 2</summary>

```python
length = float(input("Length (m)? "))
w = float(input("Load (kN/m)? "))
print(f"Total load: {length * w} kN")
```

```
Length (m)? 2.5
Load (kN/m)? 15
Total load: 37.5 kN
```
</details>

### Break it (25 min)

Each fault below comes with its own code box, already filled in with the broken program. Run it, then write three lines in the box under it:

- what Python said
- why
- the fix

Fix the code and run it again, then open the check.

**How to read a Python error.** Read the **last line first**: it names the kind of error and says what's wrong. Then look up: `line 1` says which line, and the `^^^^` marks point at the spot.

```
Traceback (most recent call last):
  File "main.py", line 1, in <module>
    pritn("Habari")
    ^^^^^
NameError: name 'pritn' is not defined. Did you mean: 'print'?
```

1. A typo in a name.
```python
pritn("Habari")
```

<details><summary>Check 1</summary>

`NameError: name 'pritn' is not defined. Did you mean: 'print'?` A `NameError` means Python doesn't know the name you used: usually a typo, or a variable you haven't created yet. Fix: `print("Habari")`.
</details>

2. A string with no closing quote.
```python
print("Habari)
```

<details><summary>Check 2</summary>

`SyntaxError: unterminated string literal (detected at line 1)`. A `SyntaxError` means Python couldn't even read the line, so nothing ran at all. "Unterminated string literal" is its way of saying a string was opened and never closed. Fix: `print("Habari")`.
</details>

3. Joining text and a number.
```python
print("Total: " + 500)
```

<details><summary>Check 3</summary>

`TypeError: can only concatenate str (not "int") to str`. A `TypeError` means the right operation on the wrong kind of value: `+` can join two strings or add two numbers, but not one of each. Fix: `print(f"Total: {500}")`, or `print("Total:", 500)`.
</details>

4. A capital letter.
```python
total = 6000
print(Total)
```

<details><summary>Check 4</summary>

`NameError: name 'Total' is not defined. Did you mean: 'total'?` Capitals matter in names, as they did in the shell. Fix: `print(total)`.
</details>

5. Text that isn't a number.
```python
amount = int("five hundred")
```

<details><summary>Check 5</summary>

`ValueError: invalid literal for int() with base 10: 'five hundred'`. A `ValueError` means the right kind of value with the wrong contents: `int` takes text, but only text made of digits. The same error comes when someone types `500.50` for an `int(input(...))`. Fix: use digits, or `float(...)` when decimals are allowed.
</details>

6. The silent one. Put `500` in the input box.
```python
amount = input("Amount? ")
print(amount * 2)
```

<details><summary>Check 6</summary>

No error, which makes it the dangerous kind: it prints `500500`. `input` always gives text, and text times 2 repeats it. Fix: `amount = int(input("Amount? "))`, which prints `1000`.
</details>

7. A name that starts with a digit.
```python
2members = 5
```

<details><summary>Check 7</summary>

`SyntaxError: invalid decimal literal`. Python saw the `2`, expected a number, and found letters after it. Names can't start with a digit. Fix: `members2 = 5` or `two_members = 5`.
</details>

8. A bracket that never closes.
```python
print("Habari"
```

<details><summary>Check 8</summary>

`SyntaxError: '(' was never closed`. Every `(` needs its `)`. In a long line, count them. Fix: `print("Habari")`.
</details>

9. The second silent one.
```python
total = 72000
print("Total: {total}")
```

<details><summary>Check 9</summary>

It prints `Total: {total}`. The `f` is missing, so the brackets are just text. Fix: `print(f"Total: {total}")`.
</details>

10. Put only `Akinyi` in the input box (one line).
```python
name = input("Name? ")
amount = int(input("Amount? "))
```

<details><summary>Check 10</summary>

`EOFError: EOF when reading a line`. EOF means "end of file": the program asked for a second answer, and there was none to read. HAMWE adds a line saying so. Fix: one line in the input box for every `input` the program will reach.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Values**

| | |
|---|---|
| `12` · `2.5` · `"12"` | an int · a float · a string (text) |
| `+ - * /` | add, subtract, multiply, divide (`/` always gives a float) |
| `//` · `%` · `**` | whole times it fits · what's left over · to the power of |
| `"a" + "b"` · `"-" * 5` · `len(s)` | join · repeat · count characters |

**Names**

| | |
|---|---|
| `total = 6000` | `total` now stands for 6000 |
| `total = total + 500` | work out the right side first, then store it |
| `type(x)` | `int`, `float` or `str` |

**Putting it together**

| | |
|---|---|
| `print(a, b)` | prints both, with a space between |
| `f"KSh {x:,.2f}"` | a value inside text, with a comma and two decimals |
| `int(input("Q? "))` | ask, then turn the text answer into a whole number |

**Three habits**

1. Predict, then run.
2. `input` gives text. Convert before you calculate.
3. Read an error from the last line up: what kind, what's wrong, which line.

### Do it cold (10 min)

Start the clock first. No notes, no AI, no scrolling back. An empty code box opens when the clock starts.

1. Ask for a member's name.
2. Ask how much they paid this month, as a whole number of shillings.
3. Print `Akinyi paid KSh 500. A year at that rate is KSh 6,000.` (with their name and numbers), using one f-string with thousands commas.
4. The monthly target is 1000. Work out what's still owed, store it under a name, and print `Still to pay this month: KSh 500`.
5. Run it with `Akinyi` and `500` in the input box, then with `Otieno` and `1200`.

<details><summary>One way to write it</summary>

```python
name = input("Member name? ")
paid = int(input("Paid this month? "))
print(f"{name} paid KSh {paid:,}. A year at that rate is KSh {paid * 12:,}.")
owed = 1000 - paid
print(f"Still to pay this month: KSh {owed:,}")
```

With `Otieno` and `1200`, the last line says `Still to pay this month: KSh -200`. A negative amount owed is nonsense: the program should say he paid 200 extra. Telling those two cases apart needs a decision, which is P02.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a different calculation of your own.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How does a program keep a number, and why can `input` give you `500500` instead of `1000`?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** Write a program that prints `Chama`, an empty line, then `12 members` using `print` with a comma between `12` and `"members"`. Predict it first.
- **Part 2.** 25000 shillings shared among 8 members: print each share with `/`, then the whole shillings each gets with `//`, then what's left over with `%`.
- **Part 3.** Predict `print("12" + "3")`, `print(12 + 3)` and `print(len("Chama App"))`, then check.
- **Part 4.** Start with `savings = 2000`. Add 750, take away 300, then double it, printing after each step. Predict the three numbers first.
- **Part 5.** With `price = 1234.5`, print `Price: KSh 1,234.50` using one f-string.
- **Part 6.** Ask for two whole numbers and print their sum. Run it with `7` and `8` in the input box; it should print `15`, not `78`.

### Self-check quiz C02.Q01

1. What does `print("Members:", 12)` print?
2. What is the difference between `7`, `7.0` and `"7"`?
3. What do `17 // 5` and `17 % 5` give?
4. Why does `print(6000 / 12)` show `500.0` and not `500`?
5. What does `print("50" + "50")` print, and what does `print(50 + 50)` print?
6. After `x = 10`, then `x = x * 3`, then `x = x - 5`, what is `x`?
7. `rate = 5`, then `total = rate * 10`, then `rate = 8`. What is `total` now, and why?
8. Which of these are valid variable names: `amount2`, `2amount`, `my_amount`, `my-amount`?
9. Write an f-string that shows `amount = 1500` as `KSh 1,500.00`.
10. `n = input("How many? ")`, and the user types `4`. What does `print(n * 2)` print, and how do you make it print `8`?
11. Which kind of error does each of these give: `print(Totl)`, `print("hi)`, `int("abc")`?
12. In an error message, which line do you read first, and what does it tell you?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q01 ≥ 80%.

**Then, outside, on Sat 12 Dec:** *100 Days of Code*, Days 1–2 (the band name generator and the tip calculator), without AI. In HAMWE it's the plan item *100 Days of Code, Days 1–2*, under Outside practice. Day 2 rounds money with `round()`; `:.2f` from part 5 does the same job when printing.

---

## [C02.P02] Decisions: comparisons, `if`, `elif`, `else`

**Time:** about 2.5 h over two or three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** P01.
**Practice:** HAMWE's Python, inside each Try it.

**Learning outcomes.** By the end, without help, you can:

1. **Compare** two values with `== != < > <= >=` and say whether the answer is `True` or `False`.
2. **Write** an `if` with its colon and indented block, and say which lines run.
3. **Choose** between two or more paths with `else` and `elif`, in an order that gives the right answer.
4. **Combine** conditions with `and`, `or` and `not`.
5. **Decide** on what a user typed, after converting it, and without caring about capitals.
6. **Diagnose** `IndentationError`, a `=` where `==` belongs, a missing colon, comparing text with a number, and the two silent ones: checks in the wrong order, and `x == 1 or 2`.

### Why this lesson (5 min)

P01's program told Otieno he still owed KSh -200. A program that can't decide can only do the same thing every time. Every rule in a chama is a decision: late fees, who may borrow, how much. So is every rule in Chama the app, and every design check in `strlib` (is the stress under the limit?). This lesson gives your programs their first choices.

### Part 1 · True and False: comparisons (15 min)

**The idea.** A **comparison** asks a question with a yes-or-no answer. Python's answers are `True` and `False` (capital T, capital F), a kind of value called a **bool**.

| Write | Asks | Example | Gives |
|---|---|---|---|
| `==` | equal? | `500 == 500` | `True` |
| `!=` | not equal? | `500 != 600` | `True` |
| `<` · `>` | less than? · more than? | `300 > 500` | `False` |
| `<=` · `>=` | at most? · at least? | `500 >= 500` | `True` |

`==` (two signs) asks whether two things are equal. `=` (one sign) stores a value. Mixing them up is the most common slip in this lesson.

Text can be compared too. Capitals matter: `"yes" == "Yes"` is `False`. And text is never equal to a number: `"500" == 500` is `False`.

**Worked example.**

```python
paid = 500
print(paid == 500)
print(paid > 1000)
print(paid != 0)
print("Kamau" == "kamau")
print("500" == 500)
x = paid >= 500
print(x, type(x))
```

```
True
False
True
False
False
True <class 'bool'>
```

The last two lines show that `True` is a value like any other: it can be stored under a name.

**Try it.**

1. Predict all five lines, then run it.
```python
savings = 3000
print(savings > 3000)
print(savings >= 3000)
print(savings == "3000")
print(savings * 2 == 6000)
print("Akinyi" != "Akinyi ")
```

<details><summary>Answer to 1</summary>

```
False
True
False
True
True
```

The last one is `True` because `"Akinyi "` has a space at the end, so the two strings aren't equal. Stray spaces from typed input cause exactly this.
</details>

### Part 2 · `if`: doing something only sometimes (20 min)

**The idea.** `if` runs a block of lines only when a condition is `True`:

```
if condition:
    this line runs only when the condition is True
    so does this one
this line always runs
```

Three things make it work:

- a **colon** at the end of the `if` line
- the lines that belong to it are **indented** by 4 spaces (in the code box, Tab gives you 4)
- the block ends where the indentation stops

In Python, the indentation isn't decoration: it decides which lines belong to the `if`.

**Worked example.** The chama's fine is 50 shillings for paying after the 5th.

```python
day = 9
fine = 0
if day > 5:
    fine = 50
    print("Paid late.")
print(f"Fine: KSh {fine}")
```

```
Paid late.
Fine: KSh 50
```

Change `day = 9` to `day = 3` and run it: only `Fine: KSh 0` prints. The two indented lines were skipped; the last line runs either way.

**Try it.**

1. Predict what prints, then run it. Then change `balance` to `50` and predict again.
```python
balance = 250
if balance < 100:
    print("Low balance")
    print("Top up soon")
print("Balance:", balance)
```
2. Write a program that asks for the number of members present (a whole number), and prints `No quorum: the meeting can't vote.` when fewer than 7 are present. Whatever the number, it should end by printing `Present: 5` (with the real number).

<details><summary>Answer to 1</summary>

With 250, only `Balance: 250`. With 50:

```
Low balance
Top up soon
Balance: 50
```
</details>

<details><summary>Hint 1 for 2</summary>

`int(input(...))` first, then an `if` with a colon, and the `print` for no quorum indented under it.
</details>

<details><summary>Answer to 2</summary>

```python
present = int(input("Members present? "))
if present < 7:
    print("No quorum: the meeting can't vote.")
print(f"Present: {present}")
```
</details>

### Part 3 · `else` and `elif`: choosing between paths (20 min)

**The idea.** `else:` gives the other path: its block runs when the `if` was `False`. Exactly one of the two blocks runs.

`elif` (short for "else if") adds more paths between them. Python checks each condition from the top, runs the block of the **first** one that's `True`, and skips the rest. `else` catches everything that's left.

```
if first condition:
    ...
elif second condition:
    ...
else:
    ...
```

Because the first `True` wins, **order matters**. When conditions overlap, put the strictest first.

**Worked example.** The fine grows with lateness: nothing up to the 5th, 50 from the 6th to the 10th, 100 after that.

```python
day = 12
if day <= 5:
    fine = 0
elif day <= 10:
    fine = 50
else:
    fine = 100
print(f"Day {day}: fine KSh {fine}")
```

```
Day 12: fine KSh 100
```

Day 12 failed `day <= 5`, failed `day <= 10`, so `else` ran. For day 7, `day <= 10` is the first `True`, giving 50. For day 3, `day <= 5` comes first, so `day <= 10` (also true) is never checked.

**Try it.**

1. This program sorts members by how much they've saved. Predict what it prints for 4500, then for 12000, then run both.
```python
savings = 4500
if savings >= 10000:
    print("Gold")
elif savings >= 5000:
    print("Silver")
elif savings >= 1000:
    print("Bronze")
else:
    print("New")
```
2. Finish P01's program. Ask for the amount paid this month (whole shillings). The target is 1000. Print `Still to pay: KSh 300` when they paid less, `Paid in full.` when they paid exactly 1000, and `Paid KSh 200 extra.` when they paid more (with the real numbers).

<details><summary>Answer to 1</summary>

4500 prints `Bronze`. 12000 prints `Gold`: `savings >= 10000` is the first true condition, and the `Silver` and `Bronze` checks are never reached.
</details>

<details><summary>Hint 1 for 2</summary>

Three paths: less than 1000, exactly 1000, more than 1000. That's `if`, `elif`, `else`.
</details>

<details><summary>Hint 2 for 2</summary>

Inside the first path, what's owed is `1000 - paid`. Inside the last, the extra is `paid - 1000`.
</details>

<details><summary>Answer to 2</summary>

```python
paid = int(input("Paid this month? "))
if paid < 1000:
    print(f"Still to pay: KSh {1000 - paid:,}")
elif paid == 1000:
    print("Paid in full.")
else:
    print(f"Paid KSh {paid - 1000:,} extra.")
```

With `700`: `Still to pay: KSh 300`. With `1200`: `Paid KSh 200 extra.`
</details>

### Part 4 · `and`, `or`, `not` (15 min)

**The idea.** Join conditions into one:

| Write | `True` when | Example |
|---|---|---|
| `a and b` | both are true | `months >= 6 and savings >= 3000` |
| `a or b` | at least one is true | `day == 6 or day == 7` |
| `not a` | `a` is false | `not paid_up` |

Each side of `and` and `or` must be a whole comparison. `day == 6 or 7` doesn't mean "day is 6 or 7" (Break it shows what it does mean). Write `day == 6 or day == 7`.

Python also reads a range the way maths writes it: `5 < day <= 10` means `day > 5 and day <= 10`.

**Worked example.** To borrow, a member needs at least 6 months in the chama and at least 3000 saved. They may borrow up to three times their savings.

```python
months = 8
savings = 2500
if months >= 6 and savings >= 3000:
    print(f"May borrow up to KSh {savings * 3:,}")
else:
    print("Not yet eligible.")
print(months >= 6, savings >= 3000)
```

```
Not yet eligible.
True False
```

The last line shows why: the first condition is `True`, the second `False`, and `and` needs both.

**Try it.**

1. Predict each line, then run it.
```python
day = 7
print(day == 6 or day == 7)
print(day > 5 and day < 7)
print(not day == 7)
print(1 <= day <= 31)
```
2. Write a program that asks for a member's months in the chama and their savings (both whole numbers), and prints whether they may borrow, as in the worked example. Check it with `8` and `4000` (may borrow up to KSh 12,000), then `3` and `9000` (not yet).

<details><summary>Answer to 1</summary>

```
True
False
False
True
```

`day > 5 and day < 7` is `False` because 7 isn't less than 7.
</details>

<details><summary>Answer to 2</summary>

```python
months = int(input("Months in the chama? "))
savings = int(input("Savings? "))
if months >= 6 and savings >= 3000:
    print(f"May borrow up to KSh {savings * 3:,}")
else:
    print("Not yet eligible.")
```
</details>

### Part 5 · Deciding on what someone typed (20 min)

**The idea.** Two habits make decisions on `input` reliable.

**Convert first.** `input` gives text. Compare text with text, or convert before comparing with a number: `int(input(...)) >= 18`, not `input(...) >= 18`.

**Don't let capitals or stray spaces decide.** People type `yes`, `Yes`, `YES` and ` yes `. Two **methods** (actions a string can do, written after a dot) fix that:

- `.strip()` gives the text without spaces at either end
- `.lower()` gives it in small letters

So `answer.strip().lower() == "yes"` is `True` for all four.

An empty answer (they just pressed Enter) is the empty string, `""`.

**Worked example.** With ` YES` in the input box (a space before it):

```python
answer = input("Record the payment? (yes/no) ")
clean = answer.strip().lower()
print(f"[{answer}] became [{clean}]")
if clean == "yes":
    print("Recorded.")
elif clean == "":
    print("No answer given.")
else:
    print("Not recorded.")
```

```
Record the payment? (yes/no)  YES
[ YES] became [yes]
Recorded.
```

The square brackets in the f-string are only there to make the spaces visible.

**Try it.**

1. Put `Kamau` in the input box. Predict, then run. Then try `kamau ` (with a space at the end).
```python
name = input("Who chairs today? ")
if name.strip().lower() == "kamau":
    print("Kamau chairs.")
else:
    print(f"{name} chairs.")
```
2. Write a program that asks `Are you a member? (yes/no)`. For any form of yes, it asks `Savings? ` and prints `Welcome back. Savings: KSh 3,000` (with their number). For any form of no, it prints `Join at the next meeting.` For anything else, `Please answer yes or no.` Check it with `Yes` and `3000` (two lines in the box), then with `NO`, then with `maybe`.

<details><summary>Answer to 1</summary>

`Kamau chairs.` both times: `.strip().lower()` turned `"kamau "` into `"kamau"` before comparing.
</details>

<details><summary>Hint 1 for 2</summary>

Clean the answer once, under a name, then use `if`, `elif` and `else` on it. The `Savings?` question goes inside the yes block, so it's only asked when it's needed.
</details>

<details><summary>Answer to 2</summary>

```python
answer = input("Are you a member? (yes/no) ").strip().lower()
if answer == "yes":
    savings = int(input("Savings? "))
    print(f"Welcome back. Savings: KSh {savings:,}")
elif answer == "no":
    print("Join at the next meeting.")
else:
    print("Please answer yes or no.")
```

With `NO`, only one line is needed in the box: the program never reaches the second `input`.
</details>

### Break it (25 min)

As in P01: run each one, write what Python said, why, and the fix, then fix it and open the check. Faults 4, 5, 8 and 9 make no error at all; for those, write what's wrong with the result.

1. No indentation.
```python
day = 9
if day > 5:
print("Paid late.")
```

<details><summary>Check 1</summary>

`IndentationError: expected an indented block after 'if' statement on line 2`. Python needs at least one indented line under an `if`. Fix: indent `print` by 4 spaces.
</details>

2. One `=` instead of two.
```python
paid = 500
if paid = 500:
    print("Paid in full.")
```

<details><summary>Check 2</summary>

`SyntaxError: invalid syntax. Maybe you meant '==' or ':=' instead of '='?` A single `=` stores; it can't ask a question. Fix: `if paid == 500:`. (`:=` is something else, for much later.)
</details>

3. No colon.
```python
paid = 500
if paid == 500
    print("Paid in full.")
```

<details><summary>Check 3</summary>

`SyntaxError: expected ':'`. Every `if`, `elif` and `else` line ends with a colon. Fix: `if paid == 500:`.
</details>

4. Checks in the wrong order. Predict the tier for 12000 first.
```python
savings = 12000
if savings >= 1000:
    print("Bronze")
elif savings >= 5000:
    print("Silver")
elif savings >= 10000:
    print("Gold")
```

<details><summary>Check 4</summary>

It prints `Bronze`. No error, wrong answer. 12000 is at least 1000, so the first check is `True` and the others are never tried. Fix: strictest first, `>= 10000`, then `>= 5000`, then `>= 1000`.
</details>

5. Text against a number. Put `5` in the input box.
```python
answer = input("2 + 3 = ? ")
if answer == 5:
    print("Right")
else:
    print("Wrong")
```

<details><summary>Check 5</summary>

It prints `Wrong` even for the right answer, because `"5" == 5` is `False`: text is never equal to a number. Fix: `if int(answer) == 5:`, or compare text with text, `if answer == "5":`.
</details>

6. Text against a number, with `>`. Put `600` in the input box.
```python
paid = input("Paid? ")
if paid > 500:
    print("Above the minimum.")
```

<details><summary>Check 6</summary>

`TypeError: '>' not supported between instances of 'str' and 'int'`. `==` only says "not equal" (fault 5), but `>` refuses outright: Python won't guess how text compares with a number. Fix: `paid = int(input("Paid? "))`.
</details>

7. `else if`.
```python
day = 7
if day <= 5:
    fine = 0
else if day <= 10:
    fine = 50
```

<details><summary>Check 7</summary>

`SyntaxError: expected ':'`. Other languages write `else if`; Python writes `elif`. Python read `else` and expected a colon straight after it. Fix: `elif day <= 10:`.
</details>

8. A line that lost its indentation. Predict what prints first.
```python
balance = 500
if balance < 100:
    print("Low balance")
print("Top up soon")
```

<details><summary>Check 8</summary>

It prints `Top up soon` though the balance is fine. That line isn't indented, so it isn't part of the `if`: it always runs. Fix: indent it.
</details>

9. `or` with a bare value. Predict first: is 3 a weekend day?
```python
day = 3
if day == 6 or 7:
    print("Weekend")
```

<details><summary>Check 9</summary>

It prints `Weekend`. Python reads it as `(day == 6) or (7)`, and a non-zero number on its own counts as true, so the condition is always true. Fix: `if day == 6 or day == 7:`.
</details>

10. Capitals. Put `Yes` in the input box.
```python
answer = input("Continue? ")
if answer == "yes":
    print("Continuing.")
else:
    print("Stopped.")
```

<details><summary>Check 10</summary>

It prints `Stopped.` because `"Yes" == "yes"` is `False`. Fix: `if answer.strip().lower() == "yes":`.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Questions with yes-or-no answers**

| | |
|---|---|
| `== !=` | equal · not equal (two signs; one `=` stores) |
| `< > <= >=` | less · more · at most · at least |
| `True` · `False` | the two answers (a bool) |
| `a and b` · `a or b` · `not a` | both · at least one · the opposite |
| `1 <= day <= 31` | a range, as in maths |

**Choosing**

| | |
|---|---|
| `if x:` + indented lines | run them only when `x` is true |
| `elif y:` | otherwise, if `y` is true |
| `else:` | everything left |
| first true wins | put the strictest check first |

**Input**

| | |
|---|---|
| `int(input(...))` | convert before comparing with a number |
| `s.strip().lower()` | no stray spaces, no capitals |
| `""` | the empty string: they just pressed Enter |

**Three habits**

1. A colon after the condition; 4 spaces in.
2. When conditions overlap, strictest first.
3. Each side of `and` / `or` is a whole comparison.

### Do it cold (10 min)

Start the clock first. No notes, no AI, no scrolling back.

The chama fines late payers. Write a program that:

1. Asks for the day of the month the member paid (a whole number).
2. Prints `Invalid day.` if it isn't between 1 and 31, and nothing else.
3. Otherwise works out the fine: none up to the 5th, 50 from the 6th to the 10th, 100 after the 10th.
4. Then prints `Paid on day 8: fine KSh 50` (with the real numbers).
5. Check it with `3`, `8`, `15` and `40`.

<details><summary>One way to write it</summary>

```python
day = int(input("Day paid? "))
if day < 1 or day > 31:
    print("Invalid day.")
else:
    if day <= 5:
        fine = 0
    elif day <= 10:
        fine = 50
    else:
        fine = 100
    print(f"Paid on day {day}: fine KSh {fine}")
```

An `if` can sit inside another block; its own block is then indented twice (8 spaces). Writing the first test as `if not 1 <= day <= 31:` works too.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a rule of your own (a discount, a pass mark).

### Explain-back (5 min)

Out loud, two minutes, no notes: *"How does a program choose what to do, and why does the order of the checks matter?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** Predict `print(10 >= 10)`, `print("A" == "a")` and `print(3 != 3.0)`, then check.
- **Part 2.** Ask for a temperature. Print `Hot day` only when it's above 30, and always print `Reading done.`
- **Part 3.** Grade a mark: 70 and above `A`, 60 and above `B`, 50 and above `C`, below 50 `Fail`. Check it with 85, 60, 49.
- **Part 4.** A member may vote if they've attended at least 3 meetings **and** owe nothing, **or** if they're the chair. Write the condition with three named values and test it.
- **Part 5.** Ask `Pay now? (y/n)`. Treat `Y`, ` y` and `y` as yes, and anything else as no.

### Self-check quiz C02.Q02

1. What is the difference between `=` and `==`?
2. What do `5 > 5`, `5 >= 5` and `"5" == 5` give?
3. Which lines run here when `x = 2`, and which when `x = 9`?
   `if x > 5:` / `    print("big")` / `print("done")`
4. In an `if` / `elif` / `else`, how many of the blocks run, and which one?
5. Why can checking `>= 1000` before `>= 10000` give the wrong tier?
6. Write a condition that is `True` when `day` is 6 or 7.
7. What does `day == 6 or 7` actually test, and why is it always true?
8. When is `months >= 6 and savings >= 3000` true?
9. A user typed `Yes `. Write one comparison that treats it as `"yes"`.
10. Why does `input("Age? ") > 18` give a `TypeError`, and how do you fix it?
11. What does `IndentationError: expected an indented block` tell you?
12. What does Python print for `print(type(3 > 2))`?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q02 ≥ 80%.

**Then, outside, on Sat 19 Dec:** *100 Days of Code*, Day 3 (Treasure Island: `if`, `elif`, `else`, nesting, `and` / `or`), together with Days 4–5 after P03. In HAMWE it's the plan item *100 Days of Code, Days 3–5*, under Outside practice. Do it without AI.

---

## [C02.P03] Lists and loops: `list`, `for`, `range`, `while`

**Time:** about 3 h over two or three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** P01 and P02.
**Practice:** HAMWE's Python, inside each Try it.

**Learning outcomes.** By the end, without help, you can:

1. **Make** a list, read any item by its position (its index), from the front or the back, and say why the first is `0`.
2. **Change** a list: replace an item, add one with `.append()`, and ask whether something is in it with `in`.
3. **Repeat** lines for every item in a list with `for`, and say what the loop's name holds each time round.
4. **Count** with `range`, and say exactly which numbers `range(1, 13)` gives.
5. **Build** a total, a count or a new list as a loop runs.
6. **Repeat** until something happens with `while`, and leave a loop early with `break`.
7. **Diagnose** `IndexError`, `'int' object is not iterable`, adding text to a number, a stored `.append()`, a total reset inside the loop, `range` stopping one short, and a loop that never ends.

### Why this lesson (5 min)

P02's programs decided about one member, one payment, one day. A chama has twelve members and twelve months, and Chama the app has hundreds of contributions. A **list** keeps many values under one name; a **loop** does the same lines for each of them. Together they turn a program about one payment into a month-end report. `strlib` uses the same two ideas to add up loads along a beam.

### Part 1 · A list: many values under one name (15 min)

**The idea.** A **list** is values in square brackets, separated by commas: `["Wanjiku", "Otieno", "Akinyi"]`. It keeps them in order.

Each item has a position, its **index**, and you read an item by putting the index in square brackets after the list's name. The first is `[0]`, not `[1]`: the index counts how many steps from the start, and the first item is no steps away. So in a list of 4, the last is `[3]`.

Negative indexes count from the back: `[-1]` is the last, `[-2]` the one before.

`len(list)` gives how many items there are.

**Worked example.**

```python
members = ["Wanjiku", "Otieno", "Akinyi", "Kamau"]
print(members)
print(members[0])
print(members[3])
print(members[-1])
print(len(members))
```

```
['Wanjiku', 'Otieno', 'Akinyi', 'Kamau']
Wanjiku
Kamau
Kamau
4
```

Printing the whole list shows its brackets, and quotes around the text. `members[3]` and `members[-1]` are the same item here: the last.

**Try it.**

1. Predict all four lines, then run it.
```python
amounts = [500, 1000, 250]
print(amounts[1])
print(amounts[-2])
print(len(amounts))
print(amounts[0] + amounts[2])
```
2. Make a list `days` of the seven days of the week, starting with `"Monday"`. Print the first and the last, using `[0]` for one and a negative index for the other.

<details><summary>Answer to 1</summary>

```
1000
1000
3
750
```

`[1]` is the second item, and `[-2]` is second from the back: in a list of 3, that's the same one.
</details>

<details><summary>Answer to 2</summary>

```python
days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
print(days[0])
print(days[-1])
```

`days[6]` also gives `Sunday`. `[-1]` keeps working if the list grows.
</details>

### Part 2 · Changing a list: replace, `.append()`, `in` (15 min)

**The idea.** A list can change after you make it:

| Write | Does |
|---|---|
| `members[1] = "Ouma"` | replaces the item at index 1 |
| `members.append("Chebet")` | adds `"Chebet"` to the end |
| `"Akinyi" in members` | `True` if it's in the list, else `False` |
| `"Akinyi" not in members` | the opposite |
| `present = []` | an empty list, to fill later |

`.append()` is a **method**, like `.strip()` in P02: an action written after a dot. It changes the list itself and gives nothing back.

**Worked example.**

```python
members = ["Wanjiku", "Otieno", "Akinyi"]
members[1] = "Ouma"
members.append("Chebet")
print(members)
print(len(members))
print("Akinyi" in members)
print("Otieno" in members)
present = []
present.append("Kamau")
print(present)
```

```
['Wanjiku', 'Ouma', 'Akinyi', 'Chebet']
4
True
False
['Kamau']
```

`"Otieno" in members` is `False` because `members[1] = "Ouma"` replaced him.

**Try it.**

1. Predict, then run it.
```python
present = ["Kamau", "Njeri"]
present.append("Otieno")
present[0] = "Mwangi"
print(present)
print("Kamau" in present, len(present))
```
2. Write a program that starts with `members = ["Wanjiku", "Otieno", "Akinyi"]` and asks for a name. If the name is already in the list, print `Already a member: Akinyi`. If not, add it and print `Added Baraka. Members: 4` (with the real name and count). Check it with `Akinyi`, then with `Baraka`.

<details><summary>Answer to 1</summary>

```
['Mwangi', 'Njeri', 'Otieno']
False 3
```
</details>

<details><summary>Hint 1 for 2</summary>

`if name in members:` and an `else:`. The `.append()` goes in the `else` block, before the `print`.
</details>

<details><summary>Answer to 2</summary>

```python
members = ["Wanjiku", "Otieno", "Akinyi"]
name = input("Name? ").strip()
if name in members:
    print(f"Already a member: {name}")
else:
    members.append(name)
    print(f"Added {name}. Members: {len(members)}")
```

`in` is exact: `akinyi` isn't `Akinyi`. P02's `.lower()` fixes that once the names are stored in a fixed form.
</details>

### Part 3 · `for`: the same lines for each item (20 min)

**The idea.** A `for` loop runs a block of lines once for each item in a list:

```
for name in members:
    these lines run once per item
    and name holds that item
this line runs once, after the loop
```

As with `if`: a colon at the end, the block indented by 4 spaces, and the block ends where the indentation stops.

The loop's name (`name` here) is yours to choose. Each time round, it holds the next item: the first time `members[0]`, then `members[1]`, and so on to the end. A string works too: `for letter in "Umoja":` goes through it one letter at a time.

**Worked example.**

```python
members = ["Wanjiku", "Otieno", "Akinyi"]
for name in members:
    print(f"Habari, {name}")
print("Done")
```

```
Habari, Wanjiku
Habari, Otieno
Habari, Akinyi
Done
```

The indented line ran three times, once with each name. `Done` isn't indented, so it ran once, after the loop finished.

**Try it.**

1. Predict, then run it.
```python
amounts = [500, 1000, 2500]
for a in amounts:
    print(f"KSh {a:,}")
    if a >= 1000:
        print("  big one")
print("Checked", len(amounts))
```
2. With `members = ["Wanjiku", "Otieno", "Akinyi", "Kamau", "Chebet"]`, print only the names longer than five letters. (`len()` works on a string too: it counts the letters.)

<details><summary>Answer to 1</summary>

```
KSh 500
KSh 1,000
  big one
KSh 2,500
  big one
Checked 3
```

The `if` is inside the loop, so it's asked about every amount.
</details>

<details><summary>Hint 1 for 2</summary>

An `if` inside the loop, indented under `for`, with its `print` indented once more.
</details>

<details><summary>Answer to 2</summary>

```python
members = ["Wanjiku", "Otieno", "Akinyi", "Kamau", "Chebet"]
for name in members:
    if len(name) > 5:
        print(name)
```

`Wanjiku`, `Otieno`, `Akinyi` and `Chebet`: each has more than five letters. `Kamau` has exactly five, so it's left out.
</details>

### Part 4 · `range`: counting (15 min)

**The idea.** `range` gives a run of whole numbers for a loop to count through:

| Write | Gives | |
|---|---|---|
| `range(5)` | 0, 1, 2, 3, 4 | five numbers, from 0 |
| `range(1, 13)` | 1, 2, … 12 | from 1, stopping **before** 13 |
| `range(0, 100, 25)` | 0, 25, 50, 75 | in steps of 25 |
| `range(3, 0, -1)` | 3, 2, 1 | counting down |

The end number is never included. That matches indexes: `range(4)` gives 0 to 3, exactly the indexes of a list of 4.

To see a range's numbers, turn it into a list: `list(range(5))`.

**Worked example.**

```python
print(list(range(5)))
print(list(range(1, 13)))
print(list(range(0, 100, 25)))
for month in range(1, 4):
    print(f"Month {month}: KSh 1,000")
```

```
[0, 1, 2, 3, 4]
[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]
[0, 25, 50, 75]
Month 1: KSh 1,000
Month 2: KSh 1,000
Month 3: KSh 1,000
```

Twelve months are `range(1, 13)`: the second number is one past the last you want.

**Try it.**

1. Predict each list, then run it.
```python
print(list(range(2, 10, 2)))
print(list(range(3)))
print(list(range(5, 0, -1)))
```
2. Print the 7 times table, from `7 x 1 = 7` to `7 x 12 = 84`, one line each.

<details><summary>Answer to 1</summary>

```
[2, 4, 6, 8]
[0, 1, 2]
[5, 4, 3, 2, 1]
```

10 isn't in the first: the end is never included.
</details>

<details><summary>Answer to 2</summary>

```python
for n in range(1, 13):
    print(f"7 x {n} = {7 * n}")
```
</details>

### Part 5 · Building as you go: totals, counts and new lists (20 min)

**The idea.** Most loops collect something. The pattern has three steps:

1. **Before the loop:** start it empty: `total = 0`, `count = 0`, `big = []`.
2. **Inside the loop:** add to it: `total = total + a`, `count = count + 1`, `big.append(a)`.
3. **After the loop:** use it.

`total = total + a` means "work out total plus a, and store it back under `total`". Python also lets you write it `total += a`.

For a list of numbers, Python has three of these ready-made: `sum(list)`, `max(list)` and `min(list)`. Now you know what `sum` does inside.

**Worked example.** This month's contributions:

```python
amounts = [500, 1000, 250, 1000, 0, 750]
total = 0
paid = 0
big = []
for a in amounts:
    total = total + a
    if a > 0:
        paid = paid + 1
    if a >= 1000:
        big.append(a)
print(f"Total: KSh {total:,}")
print(f"Paid: {paid} of {len(amounts)}")
print("1,000 or more:", big)
print(sum(amounts), max(amounts), min(amounts))
```

```
Total: KSh 3,500
Paid: 5 of 6
1,000 or more: [1000, 1000]
3500 1000 0
```

The three `print`s that report are after the loop, not indented under it, so they run once, with the finished results.

**Try it.**

1. Predict what prints, then run it.
```python
fines = [0, 50, 0, 100, 50]
count = 0
for f in fines:
    if f > 0:
        count += 1
print(count, sum(fines))
```
2. A member saves KSh 1,500 a month. Print, for months 1 to 6, `Month 1: KSh 1,500 saved`, `Month 2: KSh 3,000 saved`, and so on: the running total.

<details><summary>Answer to 1</summary>

`3 200`. Three fines are more than 0, and they add up to 200.
</details>

<details><summary>Hint 1 for 2</summary>

`saved = 0` before a `for month in range(1, 7):`. Inside: add 1,500, then print.
</details>

<details><summary>Answer to 2</summary>

```python
saved = 0
for month in range(1, 7):
    saved = saved + 1500
    print(f"Month {month}: KSh {saved:,} saved")
```

The last line is `Month 6: KSh 9,000 saved`.
</details>

### Part 6 · `while`: repeat until something changes (20 min)

**The idea.** `for` goes through something you already have: a list, a range. `while` repeats **as long as a condition is true**, for when you don't know in advance how many times:

```
while condition:
    these lines repeat while it's true
```

Python checks the condition before each round. Something inside the loop must change it, or it never stops.

**`break`** leaves a loop at once, wherever it is. `while True:` with a `break` inside is the usual way to say "keep going until…":

**Worked example 1.** A loan of KSh 6,000, paid back at 1,500 a month:

```python
balance = 6000
month = 0
while balance > 0:
    month = month + 1
    balance = balance - 1500
    print(f"Month {month}: KSh {balance:,} left")
print(f"Paid off in {month} months")
```

```
Month 1: KSh 4,500 left
Month 2: KSh 3,000 left
Month 3: KSh 1,500 left
Month 4: KSh 0 left
Paid off in 4 months
```

After month 4, `balance > 0` is `False`, so the loop stops.

**Worked example 2.** Adding up amounts until the treasurer types `done`. Put `500`, `1000`, `250` and `done` in the input box, one a line:

```python
total = 0
while True:
    entry = input("Amount (or done): ")
    if entry == "done":
        break
    total = total + int(entry)
print(f"Total: KSh {total:,}")
```

```
Amount (or done): 500
Amount (or done): 1000
Amount (or done): 250
Amount (or done): done
Total: KSh 1,750
```

The `if … break` comes before the `int()`: `int("done")` would be a `ValueError`.

A loop whose condition never becomes false runs for ever. HAMWE stops it after 8 seconds and tells you why; on your laptop, Ctrl + C stops it (R01).

**Try it.**

1. Predict every line, then run it.
```python
n = 3
while n > 0:
    print(n)
    n = n - 1
print("Karibu!")
```
2. Take the register. Ask for names until an empty line is typed (just Enter), then print how many came and the list. With `Wanjiku`, `Kamau`, `Njeri` and an empty line in the box, it ends with `3 present: ['Wanjiku', 'Kamau', 'Njeri']`.

<details><summary>Answer to 1</summary>

```
3
2
1
Karibu!
```
</details>

<details><summary>Hint 1 for 2</summary>

`present = []`, then `while True:`. An empty line is the empty string, `""` (P02).
</details>

<details><summary>Answer to 2</summary>

```python
present = []
while True:
    name = input("Name: ").strip()
    if name == "":
        break
    present.append(name)
print(f"{len(present)} present: {present}")
```

In the input box, the empty line goes after `Njeri`: press Enter twice at the end.
</details>

### Break it (25 min)

As before: run each one, write what Python said, why, and the fix, then fix it and open the check. Faults 3, 4, 5 and 8 make no error; for those, write what's wrong with the result.

1. One past the end.
```python
members = ["Wanjiku", "Otieno", "Akinyi"]
print(members[3])
```

<details><summary>Check 1</summary>

`IndexError: list index out of range`. There are three items, so the indexes are 0, 1 and 2. Fix: `members[2]`, or `members[-1]` for the last.
</details>

2. Looping over a number.
```python
for month in 12:
    print(month)
```

<details><summary>Check 2</summary>

`TypeError: 'int' object is not iterable`. `for` needs something with items to go through; a number has none. Fix: `for month in range(1, 13):`.
</details>

3. Storing what `.append()` gives back.
```python
members = ["Wanjiku", "Otieno"]
members = members.append("Akinyi")
print(members)
```

<details><summary>Check 3</summary>

It prints `None`. `.append()` changes the list and gives back nothing, which Python writes as `None`; storing that under `members` threw the list away. Fix: `members.append("Akinyi")` on its own line, with no `members =`.
</details>

4. The total starts again every time. Predict the total first.
```python
amounts = [500, 1000, 250]
for a in amounts:
    total = 0
    total = total + a
print(total)
```

<details><summary>Check 4</summary>

It prints `250`: only the last amount. `total = 0` is inside the loop, so it's reset before each amount is added. Fix: move `total = 0` above the `for`.
</details>

5. Twelve months?
```python
for month in range(1, 12):
    print(f"Month {month}")
```

<details><summary>Check 5</summary>

It stops at `Month 11`. The end number is never included. Fix: `range(1, 13)`.
</details>

6. A loop that never ends.
```python
balance = 6000
while balance > 0:
    print(f"KSh {balance:,} left")
```

<details><summary>Check 6</summary>

HAMWE stops it: `Stopped after 8 seconds: the program was still running. A loop that never ends is the usual cause.` Nothing inside the loop changes `balance`, so `balance > 0` stays true for ever. Fix: add `balance = balance - 1500` inside the loop. On your laptop, Ctrl + C stops a program like this.
</details>

7. No colon.
```python
for name in ["Wanjiku", "Otieno"]
    print(name)
```

<details><summary>Check 7</summary>

`SyntaxError: expected ':'`. `for`, like `if`, ends its line with a colon. Fix: `for name in ["Wanjiku", "Otieno"]:`.
</details>

8. The report inside the loop. Predict how many lines print.
```python
amounts = [500, 1000, 250]
total = 0
for a in amounts:
    total = total + a
    print(f"Total: KSh {total:,}")
```

<details><summary>Check 8</summary>

Three lines: `Total: KSh 500`, `Total: KSh 1,500`, `Total: KSh 1,750`. The `print` is indented, so it's part of the loop and runs each time round. Fix: take the indentation off the `print`, so it runs once, after the loop.
</details>

9. Amounts typed as text.
```python
amounts = ["500", "1000"]
total = 0
for a in amounts:
    total = total + a
print(total)
```

<details><summary>Check 9</summary>

`TypeError: unsupported operand type(s) for +: 'int' and 'str'`. The amounts are strings (they're in quotes), and Python won't add text to a number. It happens whenever a list is filled from `input()`. Fix: `total = total + int(a)`, or store numbers in the first place.
</details>

10. Using a name before it exists.
```python
total = 0
while entry != "done":
    entry = input("Amount (or done): ")
    total = total + int(entry)
print(total)
```

<details><summary>Check 10</summary>

`NameError: name 'entry' is not defined`. The condition is checked before the first round, and `entry` hasn't been made yet. (Even after that's fixed, `int("done")` would fail on the last round.) Fix: part 6's shape, `while True:` with the `input`, then `if entry == "done": break`, then the `int`.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Lists**

| | |
|---|---|
| `xs = [5, 10, 15]` · `[]` | a list · an empty one |
| `xs[0]` · `xs[-1]` | the first · the last (indexes count from 0) |
| `len(xs)` | how many items |
| `xs[1] = 7` · `xs.append(20)` | replace · add to the end (gives back nothing) |
| `x in xs` | `True` if it's there |
| `sum(xs)` · `max(xs)` · `min(xs)` | for lists of numbers |

**Loops**

| | |
|---|---|
| `for x in xs:` | once per item; `x` holds each in turn |
| `range(1, 13)` | 1 to 12: the end is never included |
| `range(0, 100, 25)` · `range(3, 0, -1)` | in steps · counting down |
| `while condition:` | repeat while it's true; something inside must change it |
| `while True:` + `break` | repeat until you decide to stop |

**Building as you go**

| | |
|---|---|
| before | `total = 0`, `count = 0`, `found = []` |
| inside | `total += x`, `count += 1`, `found.append(x)` |
| after | use it, not indented under the loop |

**Three habits**

1. The first index is 0, and the last is `len - 1`.
2. Start totals before the loop; report after it.
3. Every `while` needs a line that will make it stop.

### Do it cold (10 min)

Start the clock first. No notes, no AI, no scrolling back.

This month's contributions, in member order, are `amounts = [1000, 1000, 500, 0, 1000, 750, 1000, 0]`. Everyone owes 1,000. Write a program that:

1. Prints a line for each member, numbered from 1: `Member 3: KSh 500 (short by KSh 500)`, or `Member 1: KSh 1,000` when they paid in full.
2. Then prints the total collected, how many paid in full, and the total still owed.
3. Check it: KSh 5,250 collected, 4 paid in full, KSh 2,750 still owed.

<details><summary>One way to write it</summary>

```python
amounts = [1000, 1000, 500, 0, 1000, 750, 1000, 0]
total = 0
full = 0
number = 0
for a in amounts:
    number = number + 1
    total = total + a
    if a >= 1000:
        full = full + 1
        print(f"Member {number}: KSh {a:,}")
    else:
        print(f"Member {number}: KSh {a:,} (short by KSh {1000 - a:,})")
owed = 1000 * len(amounts) - total
print(f"Collected KSh {total:,}. Paid in full: {full}. Still owed: KSh {owed:,}")
```

`for number in range(len(amounts)):` with `amounts[number]` works too, with `number + 1` in the line printed.
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a list of your own (attendance, fines).

### Explain-back (5 min)

Out loud, two minutes, no notes: *"What does a `for` loop do, step by step, and when would you use `while` instead?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** With `towns = ["Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret"]`, print the third town, the last, and how many there are.
- **Part 2.** Start with an empty list. Add three names, replace the second, and check whether the first is still in it.
- **Part 3.** Print each item of `[120, 45, 300]` with `KSh` in front, and `over 100` after any above 100.
- **Part 4.** Print the even numbers from 2 to 20 with one `range`, then count down from 10 to 1 with another.
- **Part 5.** From `[3, 8, 12, 9, 1]`, the days members paid, make a new list of the late ones (after the 5th) and count them.
- **Part 6.** Ask for numbers until `0` is typed, then print the largest one typed.

### Self-check quiz C02.Q03

1. In `members = ["Wanjiku", "Otieno", "Akinyi"]`, what are `members[1]` and `members[-1]`?
2. Why is the first index `0`?
3. What does `members.append("Kamau")` give back, and what does it change?
4. What does `"Kamau" in members` give, with the list in question 1?
5. How many times does the indented line run in `for x in [4, 5, 6]:`, and what does `x` hold the second time?
6. Which numbers does `range(1, 13)` give? And `range(10, 0, -2)`?
7. Why must `total = 0` go before the loop, not inside it?
8. Where does the `print` that reports a total go, and why?
9. When would you use `while` instead of `for`?
10. What does `break` do?
11. What does `TypeError: 'int' object is not iterable` usually mean?
12. A loop never ends. What's the usual cause, and how do you stop it on your laptop?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q03 ≥ 80%.

**Then, outside, on Sat 19 Dec:** *100 Days of Code*, Days 4 and 5, after Day 3 (P02). In HAMWE they're the plan item *100 Days of Code, Days 3–5*, under Outside practice. Do them without AI. Day 4 also uses `import random`, with `random.randint(1, 6)` and `random.choice(a_list)`: copy those lines as the course shows them, and P07 explains them. Day 4's lists inside lists are fine to try; P05 comes back to them.

---

## [C02.P04] Functions: `def`, parameters, `return`

**Time:** about 3 h over two or three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** P01 to P03.
**Practice:** HAMWE's Python, inside each Try it.

**Learning outcomes.** By the end, without help, you can:

1. **Define** a function with `def` and call it, and say why defining it prints nothing.
2. **Pass** values in through parameters, by position and by name, and give a parameter a default.
3. **Give** a value back with `return`, and say how that differs from `print`.
4. **Build** a program from small functions that call each other, starting from a `main()`.
5. **Say** which names a function can see, and pass values in and out rather than changing names outside it.
6. **Check** a function with `assert` and a few known answers.
7. **Diagnose** a call without brackets, a call before the `def`, a missing or extra argument, a misspelt keyword, a function that prints instead of returning, `UnboundLocalError`, and a built-in name used for a variable.

### Why this lesson (5 min)

P02 worked out a fine, and P03 added up a month. Each was written once, for one list. A **function** gives a piece of work a name, so you can use it again with different values: `fine_for(8)`, `fine_for(12)`. Programs become a few short, named steps you can read, check one at a time, and trust.

Chama the app is mostly small functions, and `strlib`'s beam checks are functions too, like `bending_stress(M, Z)`. P08 tests functions automatically; this lesson writes the first ones.

### Part 1 · Defining and calling (15 min)

**The idea.** `def` gives a block of lines a name:

```
def greet():
    these lines are the function's body
```

- `def`, the name, brackets, a colon; the body indented under it, as with `if`.
- **Defining runs nothing.** Python only stores the lines under the name.
- **Calling** runs them: the name with brackets, `greet()`. Each call runs the body again.
- Python reads from the top, so the `def` must come before the first call.

**Worked example.**

```python
def greet():
    print("Habari!")
    print("Welcome to the meeting.")

print("Before")
greet()
greet()
print("After")
```

```
Before
Habari!
Welcome to the meeting.
Habari!
Welcome to the meeting.
After
```

`Before` printed first, though it comes after the `def`: the `def` only stored the two lines. Each `greet()` ran them.

**Try it.**

1. Predict every line, then run it.
```python
def line():
    print("----------")

print("Minutes")
line()
print("Attendance: 9")
line()
```
2. Write a function `rules()` that prints the chama's three rules on three lines (make them up). Call it twice, with `print()` in between.

<details><summary>Answer to 1</summary>

```
Minutes
----------
Attendance: 9
----------
```
</details>

<details><summary>Answer to 2</summary>

```python
def rules():
    print("1. Pay by the 5th.")
    print("2. Late payment: KSh 50.")
    print("3. Loans up to three times your savings.")

rules()
print()
rules()
```
</details>

### Part 2 · Parameters: values going in (20 min)

**The idea.** Names in the brackets of the `def` are **parameters**: names that get their values when the function is called. The values in the brackets of a call are **arguments**.

```
def welcome(name, months):     ← parameters
welcome("Akinyi", 8)           ← arguments
```

- **By position:** the first argument goes to the first parameter, and so on. Order matters.
- **By name** (keyword arguments): `welcome(months=3, name="Chebet")`. Then order doesn't matter.
- **A default**, written `amount=50` in the `def`, is used when the call leaves that argument out. Parameters with defaults come after those without.

**Worked example.**

```python
def welcome(name, months):
    print(f"Habari, {name}. Member for {months} months.")

def fine_notice(name, amount=50):
    print(f"{name}: fine KSh {amount}")

welcome("Akinyi", 8)
welcome(months=3, name="Chebet")
fine_notice("Otieno")
fine_notice("Ouma", 100)
```

```
Habari, Akinyi. Member for 8 months.
Habari, Chebet. Member for 3 months.
Otieno: fine KSh 50
Ouma: fine KSh 100
```

`fine_notice("Otieno")` left out `amount`, so the default, 50, was used.

**Try it.**

1. Predict, then run it.
```python
def share(total, members):
    print(f"Each gets KSh {total // members:,}")

share(12000, 8)
share(members=4, total=10000)
```
2. Write `pay(name, amount, month="December")` that prints `Wanjiku paid KSh 1,000 for December`. Call it once without a month and once with `"January"`.

<details><summary>Answer to 1</summary>

```
Each gets KSh 1,500
Each gets KSh 2,500
```

The second call names its arguments, so their order doesn't matter.
</details>

<details><summary>Answer to 2</summary>

```python
def pay(name, amount, month="December"):
    print(f"{name} paid KSh {amount:,} for {month}")

pay("Wanjiku", 1000)
pay("Kamau", 1500, "January")
```
</details>

### Part 3 · `return`: a value coming back (20 min)

**The idea.** `return value` ends the function at once and hands the value back to the line that called it. The call then **is** that value: you can store it, print it, add it, compare it.

`print` and `return` are different jobs:

- `print` shows something on the screen, for a person to read. The program can't use it afterwards.
- `return` gives a value back to the program, which can use it in the next line.

A function with no `return` gives back `None`, Python's word for "nothing".

Most useful functions **return**. Printing is for the end, when a person reads the result.

**Worked example.** P02's fine, as a function:

```python
def fine_for(day):
    if day <= 5:
        return 0
    elif day <= 10:
        return 50
    else:
        return 100

f = fine_for(8)
print(f)
print(fine_for(3) + fine_for(12))
total = 0
for d in [3, 8, 12, 9]:
    total = total + fine_for(d)
print(f"Fines: KSh {total}")
```

```
50
100
Fines: KSh 200
```

Each `return` ended the function: for day 3, `return 0` ran, and the `elif` and `else` were never reached. Because `fine_for` returns, its answer could be added up in a loop.

And the difference, side by side:

```python
def show_double(x):
    print(x * 2)

def double(x):
    return x * 2

a = show_double(5)
b = double(5)
print(a, b)
```

```
10
None 10
```

`show_double(5)` printed `10` straight away, and gave back `None`. `double(5)` printed nothing, and gave back `10`.

**Try it.**

1. Predict both lines, then run it.
```python
def owed(paid):
    if paid >= 1000:
        return 0
    return 1000 - paid

print(owed(700), owed(1200))
print(owed(400) + owed(1000))
```
2. Write `average(amounts)` that returns the average of a list of numbers, and use it to print `Average: KSh 625` for `[500, 1000, 250, 750]`.

<details><summary>Answer to 1</summary>

```
300 0
600
```

For 1200, `return 0` ended the function, so the last line never ran.
</details>

<details><summary>Hint 1 for 2</summary>

P03's `sum()` and `len()`. Use `//` for a whole number, or `/` and then `:,.0f` in the f-string.
</details>

<details><summary>Answer to 2</summary>

```python
def average(amounts):
    return sum(amounts) // len(amounts)

print(f"Average: KSh {average([500, 1000, 250, 750]):,}")
```

The four add up to 2,500, and 2,500 shared by 4 is 625.
</details>

### Part 4 · Small functions working together (15 min)

**The idea.** A function can call other functions. A program becomes a few short functions, each doing one job, and one at the top that calls them in order, called `main()` by habit. The last line of the file calls `main()`.

Short functions are easier to read, to check one at a time (part 6), and to reuse. When a function grows past about 15 lines, look for a piece to give its own name.

**Worked example.**

```python
def fine_for(day):
    if day <= 5:
        return 0
    elif day <= 10:
        return 50
    return 100

def total_fines(days):
    total = 0
    for d in days:
        total = total + fine_for(d)
    return total

def report(days):
    print(f"{len(days)} payments, fines KSh {total_fines(days)}")

def main():
    report([3, 8, 12])
    report([1, 2])

main()
```

```
3 payments, fines KSh 150
2 payments, fines KSh 0
```

`main` calls `report`, which calls `total_fines`, which calls `fine_for` once per day. Read it from the bottom: `main()` is where it starts.

`fine_for` lost its `else`: after the two `return`s, only days after the 10th reach the last line.

Your laptop's `~/code/hello-fse/main.py` (R01) has the same shape: `def main():`, then a last line that calls `main()`. That last line, `if __name__ == "__main__":`, comes in P07.

**Try it.**

1. Predict, then run it.
```python
def is_late(day):
    return day > 5

def late_count(days):
    count = 0
    for d in days:
        if is_late(d):
            count = count + 1
    return count

print(is_late(5), is_late(6))
print(late_count([3, 8, 12, 1, 6]))
```
2. Add `summary(amounts)` to part 3's `average`: it prints `4 payments, average KSh 625, largest KSh 1,000`. Call it from a `main()`.

<details><summary>Answer to 1</summary>

```
False True
3
```

`is_late` returns the comparison itself, `True` or `False`, so it can go straight into an `if`.
</details>

<details><summary>Answer to 2</summary>

```python
def average(amounts):
    return sum(amounts) // len(amounts)

def summary(amounts):
    print(f"{len(amounts)} payments, average KSh {average(amounts):,}, largest KSh {max(amounts):,}")

def main():
    summary([500, 1000, 250, 750])

main()
```
</details>

### Part 5 · What a function can see (20 min)

**The idea.** Names made inside a function, its parameters and any variable it creates, are **local**: they exist only while that call runs. Outside the function, they don't exist.

A function **can read** a name made outside it, at the top of the program. But **assigning** to a name inside a function makes a new local name, even if the same name exists outside. The outside one is untouched.

The habit that avoids trouble: values go **in** as parameters, results come **out** with `return`. A function that only uses its parameters can be read, and checked, on its own.

**Worked example.**

```python
rate = 0.1

def interest(amount):
    extra = amount * rate
    return extra

name = "Wanjiku"

def greet(name):
    print(f"Habari, {name}")

print(interest(5000))
greet("Otieno")
print(name)
print(extra)
```

```
500.0
Habari, Otieno
Wanjiku
Traceback (most recent call last):
  File "main.py", line 15, in <module>
    print(extra)
          ^^^^^
NameError: name 'extra' is not defined
```

- `interest` read `rate` from outside: reading is allowed.
- `greet`'s parameter `name` is a separate, local `name`. Giving it `"Otieno"` didn't change the `name` outside, which is still `Wanjiku`.
- `extra` was local to `interest`, and gone once the call ended. The error's last line says so.

**Try it.**

1. Predict all three lines, then run it.
```python
count = 5

def bump(count):
    count = count + 1
    return count

new = bump(count)
print(count)
print(new)
print(bump(10))
```
2. This program should count three new members, but fails. Run it, read the last line of the error, then fix it **without** changing any name outside the function into a parameter's name: pass `members` in, and return the new count.
```python
members = 0

def add_member():
    members = members + 1

add_member()
add_member()
add_member()
print(members)
```

<details><summary>Answer to 1</summary>

```
5
6
11
```

`bump` changed its own local `count`; the outside `count` stayed 5. Only the returned value, stored as `new`, carried the change out.
</details>

<details><summary>Hint 1 for 2</summary>

The error is `UnboundLocalError: cannot access local variable 'members' where it is not associated with a value`. Assigning to `members` inside makes it local, so reading it on the same line fails: the local one has no value yet.
</details>

<details><summary>Answer to 2</summary>

```python
members = 0

def add_member(count):
    return count + 1

members = add_member(members)
members = add_member(members)
members = add_member(members)
print(members)
```

It prints `3`. Each call takes the count in and gives the new one back, and the line outside stores it. (Python has a `global` keyword that lets a function change an outside name. Avoid it: it hides where a value changes.)
</details>

### Part 6 · Checking a function: `assert` (15 min)

**The idea.** A function you can call with known answers is a function you can check. `assert condition` does nothing when the condition is `True`, and stops the program with `AssertionError` when it's `False`.

Check the **edges**, where the answer changes: for `fine_for`, days 5 and 6, 10 and 11. Most mistakes sit there, like a `<` that should be `<=`.

A **docstring**, a line in quotes straight under the `def`, says what the function does. Write it for the person who reads the code next, usually you.

P08 runs checks like these automatically with pytest; this part is the habit.

**Worked example.**

```python
def fine_for(day):
    """The fine, in shillings, for paying on this day of the month."""
    if day <= 5:
        return 0
    elif day < 10:
        return 50
    return 100

assert fine_for(1) == 0
assert fine_for(5) == 0
assert fine_for(6) == 50
assert fine_for(10) == 50
print("All checks passed")
```

```
Traceback (most recent call last):
  File "main.py", line 12, in <module>
    assert fine_for(10) == 50
           ^^^^^^^^^^^^^^^^^^
AssertionError
```

The fourth check failed (line 12), and `All checks passed` never printed: day 10 should be fined 50, but `day < 10` sends it to 100. Change `<` to `<=` and run it again: `All checks passed`.

**Try it.**

1. Write four `assert`s for part 3's `owed(paid)`: paying 0, 999, 1000 and 1500. Run them.
2. Write `is_quorum(present, members)`, which returns `True` when at least half the members are present. Check it with `assert`s at the edge: 6 of 12, 5 of 12, and 5 of 9.

<details><summary>Answer to 1</summary>

```python
def owed(paid):
    if paid >= 1000:
        return 0
    return 1000 - paid

assert owed(0) == 1000
assert owed(999) == 1
assert owed(1000) == 0
assert owed(1500) == 0
print("All checks passed")
```
</details>

<details><summary>Hint 1 for 2</summary>

"At least half" is `present * 2 >= members`, which avoids decimals. 5 of 9 is more than half; 5 of 12 is less.
</details>

<details><summary>Answer to 2</summary>

```python
def is_quorum(present, members):
    """True when at least half the members are present."""
    return present * 2 >= members

assert is_quorum(6, 12)
assert not is_quorum(5, 12)
assert is_quorum(5, 9)
print("All checks passed")
```

`present / members >= 0.5` works too. `assert not …` checks that something is `False`.
</details>

### Break it (25 min)

As before: run each one, write what Python said, why, and the fix, then fix it and open the check. Faults 1, 6 and 7 make no error; for those, write what's wrong with the result.

1. No brackets on the call.
```python
def greet():
    print("Habari!")

greet
```

<details><summary>Check 1</summary>

Nothing prints, and no error. `greet` on its own only names the function; the brackets are what call it. Fix: `greet()`.
</details>

2. Calling before the `def`.
```python
greet()

def greet():
    print("Habari!")
```

<details><summary>Check 2</summary>

`NameError: name 'greet' is not defined`. Python runs from the top, and at the first line the `def` hasn't been read yet. Fix: put the `def` first (or put the calls in a `main()` that's called on the last line).
</details>

3. An argument missing.
```python
def welcome(name, months):
    print(f"Habari, {name}. Member for {months} months.")

welcome("Akinyi")
```

<details><summary>Check 3</summary>

`TypeError: welcome() missing 1 required positional argument: 'months'`. Two parameters, one argument, and no default for `months`. Fix: `welcome("Akinyi", 8)`, or give `months` a default.
</details>

4. One argument too many.
```python
def fine_for(day):
    if day <= 5:
        return 0
    return 50

print(fine_for(8, 9))
```

<details><summary>Check 4</summary>

`TypeError: fine_for() takes 1 positional argument but 2 were given`. Fix: one day per call, `fine_for(8)`, then `fine_for(9)`.
</details>

5. A misspelt name.
```python
def welcome(name, months):
    print(f"Habari, {name}.")

welcome(nam="Akinyi", months=3)
```

<details><summary>Check 5</summary>

`TypeError: welcome() got an unexpected keyword argument 'nam'. Did you mean 'name'?` Python spotted the parameter you probably meant. Fix: `name="Akinyi"`.
</details>

6. Forgot the `return`. Predict first.
```python
def owed(paid):
    1000 - paid

print(owed(700))
```

<details><summary>Check 6</summary>

It prints `None`. The subtraction is worked out and then thrown away: without `return`, the function gives back nothing. Fix: `return 1000 - paid`.
</details>

7. `return` inside the loop. Predict the total first.
```python
def total_fines(fines):
    total = 0
    for f in fines:
        total = total + f
        return total

print(total_fines([50, 100, 50]))
```

<details><summary>Check 7</summary>

It prints `50`, not 200. `return` ends the function at once, and it's indented inside the loop, so the function ends during the first round. Fix: take one level of indentation off `return total`, so it runs after the loop.
</details>

8. Printing instead of returning, then using the result.
```python
def double(x):
    print(x * 2)

total = double(5) + 1
```

<details><summary>Check 8</summary>

It prints `10`, then `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`. `double` showed its answer but gave back `None`, and `None + 1` means nothing to Python. Fix: `return x * 2`.
</details>

9. Changing an outside name inside a function.
```python
paid_up = 0

def record():
    paid_up = paid_up + 1

record()
```

<details><summary>Check 9</summary>

`UnboundLocalError: cannot access local variable 'paid_up' where it is not associated with a value`. Assigning to `paid_up` inside makes it local, and the same line reads it before it has a value. Fix: pass it in and return it: `def record(count): return count + 1`, then `paid_up = record(paid_up)`.
</details>

10. A built-in's name used for a variable.
```python
amounts = [500, 1000]
sum = 0
for a in amounts:
    sum = sum + a
print(sum(amounts))
```

<details><summary>Check 10</summary>

`TypeError: 'int' object is not callable`. `sum = 0` made `sum` a number, hiding Python's own `sum` function for the rest of the program; the last line then tries to call a number. Fix: call your variable `total`. Other names to keep free: `list`, `max`, `min`, `len`, `input`, `print`, `type`.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

**Making and using functions**

| | |
|---|---|
| `def name(a, b):` + indented body | stores the body; runs nothing yet |
| `name(1, 2)` | calls it: runs the body, with `a` = 1, `b` = 2 |
| `name(b=2, a=1)` | arguments by name: order doesn't matter |
| `def f(x, rate=0.1):` | a default, used when the call leaves it out |
| `"""What it does."""` | a docstring, under the `def` |

**Values in and out**

| | |
|---|---|
| `return value` | ends the function and gives the value back |
| no `return` | gives back `None` |
| `print` · `return` | for a person to read · for the program to use |
| local names | parameters and anything made inside: gone after the call |
| outside names | readable inside; assigning makes a new local one |

**Checking**

| | |
|---|---|
| `assert f(6) == 50` | silent if true, `AssertionError` if not |
| the edges | check where the answer changes: 5 and 6, 10 and 11 |

**Three habits**

1. Values in as parameters, results out with `return`.
2. One job per function, named with a verb: `fine_for`, `total_fines`, `report`.
3. Check each function at its edges before you build on it.

### Do it cold (10 min)

Start the clock first. No notes, no AI, no scrolling back.

1. Write `fine_for(day)`: nothing up to the 5th, 50 from the 6th to the 10th, 100 after.
2. Write `owed(paid, target=1000)`: what's still owed, never less than 0.
3. Write `line(name, paid, day)`, which **returns** a string like `Akinyi: owes KSh 300, fine KSh 50`.
4. Write `main()` that prints the line for Akinyi (700 on the 8th), Kamau (1,000 on the 3rd) and Njeri (0 on the 15th).
5. Check `fine_for` and `owed` with at least two `assert`s each, at the edges.

<details><summary>One way to write it</summary>

```python
def fine_for(day):
    if day <= 5:
        return 0
    elif day <= 10:
        return 50
    return 100

def owed(paid, target=1000):
    if paid >= target:
        return 0
    return target - paid

def line(name, paid, day):
    return f"{name}: owes KSh {owed(paid):,}, fine KSh {fine_for(day)}"

def main():
    print(line("Akinyi", 700, 8))
    print(line("Kamau", 1000, 3))
    print(line("Njeri", 0, 15))

assert fine_for(5) == 0 and fine_for(6) == 50
assert fine_for(10) == 50 and fine_for(11) == 100
assert owed(1000) == 0 and owed(999) == 1
main()
```

```
Akinyi: owes KSh 300, fine KSh 50
Kamau: owes KSh 0, fine KSh 0
Njeri: owes KSh 1,000, fine KSh 100
```
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**. Try again in three days with a rule of your own.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"What happens, step by step, when Python reaches `total = total + fine_for(8)`, and why does `fine_for` return instead of print?"* Then note in your pilot log where you stalled.

### Comeback variants

Use these only for a part that **needed help**, three days later, cold.

- **Part 1.** Write `banner()`, which prints a line of 20 `=` signs, and use it above and below a title.
- **Part 2.** Write `receipt(name, amount, paid_by="M-Pesa")` and call it three ways: by position, by name in a different order, and without `paid_by`.
- **Part 3.** Write `vat(amount)`, which returns 16% of an amount, and print the VAT on 2,500 and on 10,000 added together.
- **Part 4.** Split a program that prints a month's total and average into `total(amounts)`, `average(amounts)` and `main()`.
- **Part 5.** Predict what this prints, then run it: `x = 1`, a `def change(x):` whose body is `x = 99`, then `change(x)` and `print(x)`. Explain why.
- **Part 6.** Write `grade(mark)`: 70 and above `A`, 60 and above `B`, 50 and above `C`, else `Fail`. Check it at 70, 69, 50 and 49.

### Self-check quiz C02.Q04

1. What does a `def` do when Python reaches it, and when does its body run?
2. In `def pay(name, amount):` and `pay("Kamau", 500)`, which are the parameters and which the arguments?
3. What does `welcome(months=3, name="Chebet")` show about the order of arguments?
4. With `def fine_notice(name, amount=50):`, what does `fine_notice("Otieno")` use for `amount`?
5. What is the difference between `print` and `return`?
6. What does a function with no `return` give back?
7. In `fine_for`, why do the lines after `return 0` not run for day 3?
8. Why does `print(owed(700))` print `None` when `owed`'s body is `1000 - paid` without `return`?
9. A function sets `extra = 5`. Why does `print(extra)` outside it give a `NameError`?
10. What does `UnboundLocalError: cannot access local variable 'count'` tell you, and what's the better design?
11. What does `assert fine_for(6) == 50` do if `fine_for(6)` returns 100?
12. Why is `sum = 0` a bad name for a total?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q04 ≥ 80%.

**Then, outside:** *100 Days of Code*, Days 6 to 8 on Sat 26 Dec (functions, Reeborg's world, Hangman, the Caesar cipher), and Days 10 and 12 on Sat 9 Jan (functions that return, and scope). Both are HAMWE plan items under Outside practice. Do them without AI. Day 7 uses `random` and lists in lists again: copy those lines as given.

---

## [C02.P05] Dictionaries, sets, tuples: looking things up by key

**Time:** about 3 h over two or three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** P01 to P04.
**Practice:** HAMWE's Python, inside each Try it.

**Learning outcomes.** By the end, without help, you can:

1. **Make** a dictionary, look a value up by its key, and add, change and delete entries.
2. **Ask** safely for a key that may be missing, with `in` and `.get()`.
3. **Loop** over a dictionary's keys, values and pairs.
4. **Use** a tuple for a fixed group of values, unpack it, and return two values from a function.
5. **Count** and **total** with a dictionary: attendance per member, contributions per member.
6. **Keep** records as a list of dictionaries, and find things in them.
7. **Use** a set for unique values, and compare two groups with `|`, `&` and `-`.
8. **Diagnose** `KeyError`, a string key that should have been a name, a list used as a key, changing a tuple, `{}` taken for a set, indexing a set, and a dictionary changed while you loop over it.

### Why this lesson (5 min)

P03's lists find things by **position**: `members[2]`. But you rarely know the position. You know the **name**: how much has Otieno paid? A **dictionary** answers that directly, by key.

Most real data is shaped like this: a member and their phone number, a month and its total, a setting and its value. Chama's database rows reach Python as dictionaries, and JSON, which every web API sends (Stage 2), turns into dictionaries and lists. Tuples and sets are the two smaller tools beside them.

### Part 1 · A dictionary: values by key (20 min)

**The idea.** A dictionary holds **pairs**: a key and its value.

```
contributions = {"Wanjiku": 500, "Otieno": 1000}
                  key        value
```

- Curly brackets, `key: value` pairs, commas between them.
- **Look up** with the key in square brackets: `contributions["Otieno"]` gives `1000`.
- **Add or change** the same way: `contributions["Akinyi"] = 300` adds a pair, or replaces the value if `Akinyi` is already there. Each key appears once.
- **Delete** with `del contributions["Otieno"]`.
- `len(contributions)` is the number of pairs; `"Kamau" in contributions` checks the **keys**.
- A dictionary keeps its pairs in the order they were added.

Keys are usually strings or numbers. Values can be anything: numbers, strings, lists, even other dictionaries.

**Worked example.**

```python
contributions = {"Wanjiku": 500, "Otieno": 1000}
print(contributions["Otieno"])

contributions["Akinyi"] = 300
contributions["Wanjiku"] = 700
print(contributions)
print(len(contributions))

del contributions["Otieno"]
print(contributions)
print("Otieno" in contributions, "Akinyi" in contributions)
```

```
1000
{'Wanjiku': 700, 'Otieno': 1000, 'Akinyi': 300}
3
{'Wanjiku': 700, 'Akinyi': 300}
False True
```

Setting `Wanjiku` a second time replaced 500 with 700: one key, one value. After `del`, `Otieno` is gone, keys and value together.

**Try it.**

1. Predict every line, then run it.
```python
phones = {"Wanjiku": "0712 345 678", "Kamau": "0733 111 222"}
phones["Chebet"] = "0722 987 654"
print(len(phones))
print(phones["Chebet"])
print("Otieno" in phones)
```
2. Make a dictionary `fines` with three members and their fines (any amounts). Then: raise one fine by 50, remove another member, and print the dictionary.

<details><summary>Answer to 1</summary>

```python
phones = {"Wanjiku": "0712 345 678", "Kamau": "0733 111 222"}
phones["Chebet"] = "0722 987 654"
print(len(phones))
print(phones["Chebet"])
print("Otieno" in phones)
```

```
3
0722 987 654
False
```
</details>

<details><summary>Hint 1 for 2</summary>

Raising a fine: read it and write it back in one line, `fines["Kamau"] = fines["Kamau"] + 50`, or the shorter `fines["Kamau"] += 50`.
</details>

<details><summary>Answer to 2</summary>

```python
fines = {"Kamau": 100, "Otieno": 50, "Njeri": 200}
fines["Kamau"] += 50
del fines["Otieno"]
print(fines)
```

```
{'Kamau': 150, 'Njeri': 200}
```
</details>

### Part 2 · A key that might be missing (15 min)

**The idea.** Asking for a key that isn't there is an error, `KeyError`, which stops the program. Two safe ways:

- **Check first** with `in`: `if name in contributions:`.
- **Ask with a fallback** with `.get()`: `contributions.get(name, 0)` gives the value if `name` is a key, and `0` if not. Without the second argument, `.get()` gives `None`.

Use `[]` when the key must be there (a missing one is a mistake you want to hear about), and `.get()` when missing is normal.

**Worked example.**

```python
contributions = {"Wanjiku": 500, "Otieno": 1000}
print(contributions.get("Kamau", 0))
print(contributions.get("Kamau"))
if "Kamau" in contributions:
    print("Kamau paid", contributions["Kamau"])
else:
    print("Kamau hasn't paid yet")
print(contributions["Kamau"])
```

```
0
None
Kamau hasn't paid yet
Traceback (most recent call last):
  File "main.py", line 8, in <module>
    print(contributions["Kamau"])
          ~~~~~~~~~~~~~^^^^^^^^^
KeyError: 'Kamau'
```

The traceback's last line names the missing key. The `~~~^^^` marks show exactly which lookup failed.

**Try it.** `rates = {"normal": 10, "emergency": 5}` holds loan interest rates in percent.

1. Write a function `rate_for(kind)` that returns the rate for a loan kind, or `12` for any kind not in the dictionary. Check it with `assert rate_for("emergency") == 5` and `assert rate_for("school fees") == 12`.
2. Without running it: what does `rates["Normal"]` do, and why?

<details><summary>Answer to 1</summary>

```python
rates = {"normal": 10, "emergency": 5}

def rate_for(kind):
    return rates.get(kind, 12)

assert rate_for("emergency") == 5
assert rate_for("school fees") == 12
print("All checks passed")
```

```
All checks passed
```
</details>

<details><summary>Answer to 2</summary>

`KeyError: 'Normal'`. Keys match exactly, capitals included: `"Normal"` and `"normal"` are different keys.
</details>

### Part 3 · Looping over a dictionary (20 min)

**The idea.** A `for` loop over a dictionary gives its **keys**. Two methods give the rest:

| Loop | Gives, each time round |
|---|---|
| `for name in contributions:` | a key |
| `for amount in contributions.values():` | a value |
| `for name, amount in contributions.items():` | a key and its value together |

`sum(contributions.values())` adds every value. `sorted(contributions)` gives the keys in alphabetical order.

**Worked example.**

```python
contributions = {"Wanjiku": 500, "Otieno": 1000, "Akinyi": 300}
for name in contributions:
    print(name)
print("Total:", sum(contributions.values()))
for name, amount in contributions.items():
    print(f"{name:<8} KSh {amount:>5,}")
for name in sorted(contributions):
    print(name, contributions[name])
```

```
Wanjiku
Otieno
Akinyi
Total: 1800
Wanjiku  KSh   500
Otieno   KSh 1,000
Akinyi   KSh   300
Akinyi 300
Otieno 1000
Wanjiku 500
```

`{name:<8}` puts the name at the left of a space 8 characters wide; `{amount:>5,}` puts the amount at the right of a space 5 wide, with a comma for thousands. Together they line up a table.

**Try it.** `attendance = {"Wanjiku": 5, "Otieno": 3, "Kamau": 4, "Chebet": 2}` counts meetings attended out of 5.

1. Print each member who came to fewer than 4 meetings, with their count.
2. Print the average attendance, to one decimal place.

<details><summary>Hint 1 for 1</summary>

`.items()` gives both, and an `if` inside the loop picks the ones you want.
</details>

<details><summary>Answer</summary>

```python
attendance = {"Wanjiku": 5, "Otieno": 3, "Kamau": 4, "Chebet": 2}
for name, count in attendance.items():
    if count < 4:
        print(name, count)
average = sum(attendance.values()) / len(attendance)
print(f"Average: {average:.1f}")
```

```
Otieno 3
Chebet 2
Average: 3.5
```
</details>

### Part 4 · Tuples: fixed groups of values (20 min)

**The idea.** A **tuple** is like a list in round brackets, `("Wanjiku", 500)`, with one difference: it **can't be changed** after it's made. Use it for a small group of values that belong together and stay together: a payment's name and amount, a point's x and y.

- Read with an index, as with lists: `payment[0]`.
- **Unpack** into names in one go: `name, amount = payment`.
- A function can **return two values** as a tuple: `return total, count`, then `total, count = summary(...)`.
- In a `for` loop over a list of tuples, unpack straight away: `for name, amount in payments:`. That's what `.items()` gave you in part 3.

**Worked example.**

```python
payments = [("Wanjiku", 500), ("Otieno", 1000), ("Wanjiku", 200)]
first = payments[0]
print(first[0], first[1])
name, amount = first
print(name, "paid", amount)

for name, amount in payments:
    print(f"{name}: {amount}")

def summary(payments):
    total = 0
    for name, amount in payments:
        total += amount
    return total, len(payments)

total, count = summary(payments)
print(total, count)
```

```
Wanjiku 500
Wanjiku paid 500
Wanjiku: 500
Otieno: 1000
Wanjiku: 200
1700 3
```

`return total, len(payments)` sent back one tuple of two values, and `total, count = ...` unpacked it.

**Try it.**

1. Write a function `biggest(payments)` that returns the name and amount of the biggest payment, as a tuple. Test it on the list above with `assert biggest(payments) == ("Otieno", 1000)`.
2. Predict, then run: `point = (3, 4)`, then `point[0] = 5`.

<details><summary>Hint 1 for 1</summary>

Start with `best = payments[0]`, loop over the payments, and replace `best` when an amount is larger than `best[1]`.
</details>

<details><summary>Answer to 1</summary>

```python
payments = [("Wanjiku", 500), ("Otieno", 1000), ("Wanjiku", 200)]

def biggest(payments):
    best = payments[0]
    for p in payments:
        if p[1] > best[1]:
            best = p
    return best

assert biggest(payments) == ("Otieno", 1000)
print(biggest(payments))
```

```
('Otieno', 1000)
```
</details>

<details><summary>Answer to 2</summary>

```python
point = (3, 4)
point[0] = 5
```

```
Traceback (most recent call last):
  File "main.py", line 2, in <module>
    point[0] = 5
    ~~~~~^^^
TypeError: 'tuple' object does not support item assignment
```

A tuple can't be changed. Make a new one instead: `point = (5, point[1])`.
</details>

### Part 5 · Counting and totalling with a dictionary (25 min)

**The idea.** The most useful dictionary pattern: start empty, and for each item, add to its key's running count or total.

```
counts = {}
for name in names:
    counts[name] = counts.get(name, 0) + 1
```

The first time a name appears, `.get(name, 0)` gives 0, so its count becomes 1. Each later time it adds one. The same shape totals amounts: `totals[name] = totals.get(name, 0) + amount`.

This is R02's `sort | uniq -c` in Python, and it's how Chama's monthly report adds up contributions per member.

**Worked example.**

```python
attended = ["Wanjiku", "Otieno", "Kamau", "Wanjiku", "Akinyi", "Kamau", "Wanjiku"]
counts = {}
for name in attended:
    counts[name] = counts.get(name, 0) + 1
print(counts)

payments = [("Wanjiku", 500), ("Otieno", 1000), ("Wanjiku", 200), ("Kamau", 300), ("Otieno", 500)]
totals = {}
for name, amount in payments:
    totals[name] = totals.get(name, 0) + amount
for name, total in totals.items():
    print(f"{name:<8} {total:>6,}")
```

```
{'Wanjiku': 3, 'Otieno': 1, 'Kamau': 2, 'Akinyi': 1}
Wanjiku     700
Otieno    1,500
Kamau       300
```

**Try it.**

1. The chama's April payments are below. Print each member's total, and then the member who paid the most, with the amount.
```python
april = [("Akinyi", 300), ("Chebet", 1000), ("Akinyi", 700), ("Mwangi", 500), ("Chebet", 500), ("Mwangi", 250)]
```
2. Count how many payments each member made in April (not the amounts: the number of payments).

<details><summary>Hint 1 for 1</summary>

Total first, with the pattern above. Then a second loop over `totals.items()`, keeping the largest so far, as in part 4's `biggest`.
</details>

<details><summary>Answer to 1</summary>

```python
april = [("Akinyi", 300), ("Chebet", 1000), ("Akinyi", 700), ("Mwangi", 500), ("Chebet", 500), ("Mwangi", 250)]
totals = {}
for name, amount in april:
    totals[name] = totals.get(name, 0) + amount
print(totals)

top_name, top_total = "", 0
for name, total in totals.items():
    if total > top_total:
        top_name, top_total = name, total
print(f"Most: {top_name}, KSh {top_total:,}")
```

```
{'Akinyi': 1000, 'Chebet': 1500, 'Mwangi': 750}
Most: Chebet, KSh 1,500
```
</details>

<details><summary>Answer to 2</summary>

```python
april = [("Akinyi", 300), ("Chebet", 1000), ("Akinyi", 700), ("Mwangi", 500), ("Chebet", 500), ("Mwangi", 250)]
counts = {}
for name, amount in april:
    counts[name] = counts.get(name, 0) + 1
print(counts)
```

```
{'Akinyi': 2, 'Chebet': 2, 'Mwangi': 2}
```
</details>

### Part 6 · Records, and sets (25 min)

**The idea, records.** One member has several facts: name, phone, the month they joined. A dictionary holds one member's facts by name; a **list of dictionaries** holds many members. Read it with two steps: `members[0]["phone"]` is the first member's phone.

**The idea, sets.** A **set** holds **unique** values, in no fixed order: `{"Wanjiku", "Otieno"}`. Adding a value that's already there changes nothing.

- `set(a_list)` removes the repeats from a list.
- `in` is fast and simple: `"Kamau" in paid`.
- Comparing two groups: `a | b` is everyone in either; `a & b` is those in both; `a - b` is those in `a` but not in `b`.
- An empty set is `set()`. `{}` is an empty **dictionary**.

**Worked example.**

```python
members = [
    {"name": "Wanjiku", "phone": "0712 345 678", "joined": 2023},
    {"name": "Otieno", "phone": "0722 100 200", "joined": 2025},
    {"name": "Kamau", "phone": "0733 111 222", "joined": 2024},
]
print(members[1]["name"], members[1]["phone"])
for m in members:
    if m["joined"] >= 2024:
        print(m["name"], "joined in", m["joined"])

came = set(["Wanjiku", "Kamau", "Wanjiku", "Chebet"])
paid = {"Wanjiku", "Otieno", "Chebet"}
print(len(came))
print(sorted(came & paid))
print(sorted(came - paid))
print(sorted(came | paid))
```

```
Otieno 0722 100 200
Otieno joined in 2025
Kamau joined in 2024
3
['Chebet', 'Wanjiku']
['Kamau']
['Chebet', 'Kamau', 'Otieno', 'Wanjiku']
```

`set(...)` dropped the second `Wanjiku`, so `came` has three names. `sorted()` turns a set into an ordered list for printing: a set's own order isn't fixed.

**Try it.**

1. Using `members` above, print the phone number of the member called `Kamau`, by looping (don't use `members[2]`).
2. `register = {"Wanjiku", "Otieno", "Kamau", "Chebet", "Akinyi"}` is everyone in the chama. Using `came` from above, print, in alphabetical order, the members who missed the meeting.

<details><summary>Answer to 1</summary>

```python
members = [
    {"name": "Wanjiku", "phone": "0712 345 678", "joined": 2023},
    {"name": "Otieno", "phone": "0722 100 200", "joined": 2025},
    {"name": "Kamau", "phone": "0733 111 222", "joined": 2024},
]
for m in members:
    if m["name"] == "Kamau":
        print(m["phone"])
```

```
0733 111 222
```
</details>

<details><summary>Answer to 2</summary>

```python
register = {"Wanjiku", "Otieno", "Kamau", "Chebet", "Akinyi"}
came = set(["Wanjiku", "Kamau", "Wanjiku", "Chebet"])
print(sorted(register - came))
```

```
['Akinyi', 'Otieno']
```
</details>

### Break it (25 min)

Cause each fault **on purpose**: run the program as given. For each one, write three lines in the box under it:

- what Python said
- why
- the fix

Then open the check.

1. A key that isn't there.
```python
contributions = {"Wanjiku": 500, "Otieno": 1000}
print(contributions["Kamau"])
```

<details><summary>Check 1</summary>

`KeyError: 'Kamau'`. Fix: `contributions.get("Kamau", 0)`, or check with `in` first.
</details>

2. The key written as a string when a name was meant.
```python
contributions = {"Wanjiku": 500, "Otieno": 1000}
member = "Otieno"
print(contributions["member"])
```

<details><summary>Check 2</summary>

`KeyError: 'member'`. In quotes, `"member"` is the word itself, not the name's value. Fix: `contributions[member]`.
</details>

3. Capitals.
```python
rates = {"normal": 10, "emergency": 5}
print(rates["Normal"])
```

<details><summary>Check 3</summary>

`KeyError: 'Normal'`. Keys match exactly. Fix: the same spelling as the key, or `.lower()` on what comes in: `rates[kind.lower()]`.
</details>

4. A list as a key.
```python
totals = {}
totals[["Wanjiku", "April"]] = 500
```

<details><summary>Check 4</summary>

`TypeError: cannot use 'list' as a dict key (unhashable type: 'list')`. A key must never change, and a list can. Fix: a tuple, `totals[("Wanjiku", "April")] = 500`.
</details>

5. Changing a tuple.
```python
payment = ("Wanjiku", 500)
payment[1] = 600
```

<details><summary>Check 5</summary>

`TypeError: 'tuple' object does not support item assignment`. Tuples can't change. Fix: make a new one, `payment = (payment[0], 600)`, or use a list if it must change.
</details>

6. Unpacking into the wrong number of names.
```python
payment = ("Wanjiku", 500, "April")
name, amount = payment
```

<details><summary>Check 6</summary>

`ValueError: too many values to unpack (expected 2, got 3)`. The tuple has three values and there were two names. Fix: three names, `name, amount, month = payment`.
</details>

7. `{}` taken for an empty set.
```python
paid = {}
paid.add("Wanjiku")
```

<details><summary>Check 7</summary>

`AttributeError: 'dict' object has no attribute 'add'`. `{}` is an empty dictionary. Fix: `paid = set()`.
</details>

8. A set by position.
```python
paid = {"Wanjiku", "Otieno"}
print(paid[0])
```

<details><summary>Check 8</summary>

`TypeError: 'set' object is not subscriptable`. A set has no positions. Fix: `sorted(paid)[0]` if you need the first in alphabetical order, or `in` if you were checking membership.
</details>

9. Deleting while looping.
```python
fines = {"Kamau": 0, "Otieno": 50, "Njeri": 0}
for name in fines:
    if fines[name] == 0:
        del fines[name]
```

<details><summary>Check 9</summary>

`RuntimeError: dictionary changed size during iteration`. Python can't keep its place in a dictionary that shrinks under it. Fix: loop over a copy of the keys, `for name in list(fines):`, or build a new dictionary of what to keep.
</details>

10. A total that forgets.
```python
payments = [("Wanjiku", 500), ("Wanjiku", 200), ("Kamau", 300)]
totals = {}
for name, amount in payments:
    totals[name] = amount
print(totals)
```

<details><summary>Check 10</summary>

No error, but Wanjiku shows 200, not 700. Each payment **replaced** the value instead of adding to it. Fix: `totals[name] = totals.get(name, 0) + amount`.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

| | |
|---|---|
| `d = {"key": value}` | a dictionary: values by key |
| `d[key]` | look up; `KeyError` if missing |
| `d[key] = value` / `del d[key]` | add or change / remove |
| `key in d`, `d.get(key, 0)` | check / look up with a fallback |
| `for k in d`, `.values()`, `.items()` | keys / values / pairs |
| `counts[k] = counts.get(k, 0) + 1` | count; `+ amount` to total |
| `t = (a, b)`, `a, b = t` | a tuple: fixed; unpack it |
| `return x, y` | two values back, as a tuple |
| `[{...}, {...}]`, `rows[0]["name"]` | records |
| `set(list)`, `set()` | unique values; empty set (not `{}`) |
| `a \| b`, `a & b`, `a - b` | either / both / in `a` only |

**Three habits**

1. `[]` when the key must be there; `.get()` when missing is normal.
2. A tuple for a fixed pair; a list for a growing list; a dictionary for "find by name".
3. Counting or totalling: start empty, `.get(k, 0) + ...`.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. Write one program for these May payments:

```python
may = [("Otieno", 1000), ("Kamau", 300), ("Otieno", 500), ("Njeri", 700), ("Kamau", 300)]
```

1. Each member's total, one line each, in alphabetical order.
2. The chama's total for May.
3. Which members of `{"Otieno", "Kamau", "Njeri", "Wanjiku"}` paid nothing in May.

<details><summary>What it should print</summary>

```python
may = [("Otieno", 1000), ("Kamau", 300), ("Otieno", 500), ("Njeri", 700), ("Kamau", 300)]
totals = {}
for name, amount in may:
    totals[name] = totals.get(name, 0) + amount
for name in sorted(totals):
    print(name, totals[name])
print("Total:", sum(totals.values()))
everyone = {"Otieno", "Kamau", "Njeri", "Wanjiku"}
print(sorted(everyone - set(totals)))
```

```
Kamau 600
Njeri 700
Otieno 1500
Total: 2800
['Wanjiku']
```
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"When would you use a list, a tuple, a dictionary and a set? Give one chama example of each."*

### Comeback variants

- **Part 1.** Make a dictionary of three loans by member, increase one, delete one, and print how many are left.
- **Part 2.** Write `phone_for(name)` that returns the phone number, or `"no number"` when the name isn't in your dictionary.
- **Part 3.** For `{"Jan": 4200, "Feb": 3900, "Mar": 4600}`, print each month and its total lined up, then the best month.
- **Part 4.** Write `min_max(amounts)` that returns the smallest and the largest amount as a tuple, and unpack it.
- **Part 5.** Count how many times each word appears in `"pay pay fine pay loan fine"` (use `.split()`).
- **Part 6.** Given two sets of names, who attended both meetings, and who attended only the first?

### Self-check quiz C02.Q05

1. How do you look up Otieno's value in a dictionary `d`, and what happens if Otieno isn't a key?
2. What does `d.get("Kamau", 0)` give when `Kamau` isn't a key? And `d.get("Kamau")`?
3. What does `"Kamau" in d` check: the keys or the values?
4. What does a `for` loop over a dictionary give each time round, and how do you get the values too?
5. What's the difference between a list and a tuple?
6. How does a function return two values, and how do you receive them?
7. Write the one line that counts `name` in a dictionary `counts`.
8. Why can't a list be a dictionary key, and what can you use instead?
9. What does `set(["a", "b", "a"])` give, and why?
10. For sets `came` and `paid`, what do `came & paid` and `came - paid` mean?
11. What is `{}`: an empty set or an empty dictionary? How do you make the other?
12. Why does deleting from a dictionary inside a `for` loop over it fail, and what's the fix?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q05 ≥ 80%.

**Then, outside:** *100 Days of Code*, Day 9 (dictionaries and nesting: the secret auction) on Sat 9 Jan, with Days 10 and 12. Day 11 (the blackjack capstone) on Sat 23 Jan. Both without AI, as HAMWE plan items with those dates.

---

## [C02.P06] Files and errors: reading and writing files, `try`/`except`, tracebacks

**Time:** about 3 h over two or three sittings. **AI:** explains only (lesson zero, part 4).
**You need:** P01 to P05.
**Practice:** HAMWE's Python, inside each Try it. Each run starts in a folder holding this lesson's three files: `members.txt`, `payments.txt` and `minutes.txt`.

**Learning outcomes.** By the end, without help, you can:

1. **Read** a text file, whole or line by line, with `with open(...)`, and clean each line with `.strip()`.
2. **Write** a new file, and **add** to an existing one, without destroying what you meant to keep.
3. **Read** a traceback from the bottom up: the kind of error, its message, and the line that caused it.
4. **Catch** an expected error with `try`/`except`, and carry on.
5. **Raise** an error of your own when a function gets a value it can't use.
6. **Put** them together: read a file of payments, skip the bad lines, total them, and write a report.
7. **Diagnose** a missing file, a newline left on a line, `"w"` emptying a file, a closed file, a bad number, an `except` that hides a real bug, and a write without a newline.

### Why this lesson (5 min)

Every program so far lost its data when it ended. Real data lives in **files**: a member list, a month's payments, a report to send. This rung reads and writes them.

Real data is also messy. A payment typed as `abc`, an empty line, a file that isn't where you said. A program that stops at the first bad line is useless for a treasurer. This rung reads the **traceback** Python prints when something goes wrong, and **catches** the errors you expect, so one bad line is reported and skipped.

Project 1, the contributions ledger, is mostly this rung and P05.

**On your laptop.** Each run in HAMWE starts with the three files ready. To try a program on the laptop (after R08), make them in a folder first:

```
mkdir -p ~/rung6py && cd ~/rung6py
printf 'Wanjiku\nOtieno\nAkinyi\nKamau\nChebet\n' > members.txt
printf 'Wanjiku,500\nOtieno,1000\nAkinyi,300\nWanjiku,200\nKamau,abc\nOtieno,500\n\nChebet,1000\n' > payments.txt
printf 'Meeting of 5 December\nPresent: 9\nAgreed: fines go up to KSh 100 in January\n' > minutes.txt
```

### Part 1 · Reading a file (20 min)

**The idea.** `open(name)` opens a file for reading. Use it with `with`, which closes the file for you when the block ends:

```
with open("members.txt") as f:
    text = f.read()
```

- `f.read()` gives the whole file as one string, newlines and all.
- `for line in f:` gives one line at a time. **Each line keeps its newline** at the end, `"Wanjiku\n"`; `line.strip()` removes it, and any spaces at either end.
- `text.splitlines()` splits a whole file into a list of lines, without the newlines.

The file name is looked for in the folder the program runs in. In HAMWE that's the lesson's folder; on the laptop, wherever you ran `python`.

**Worked example.**

```python
with open("minutes.txt") as f:
    text = f.read()
print(text)
print(len(text.splitlines()), "lines")

with open("members.txt") as f:
    for line in f:
        print(repr(line), "->", line.strip())
```

```
Meeting of 5 December
Present: 9
Agreed: fines go up to KSh 100 in January

3 lines
'Wanjiku\n' -> Wanjiku
'Otieno\n' -> Otieno
'Akinyi\n' -> Akinyi
'Kamau\n' -> Kamau
'Chebet\n' -> Chebet
```

`repr()` shows a string with its quotes and hidden characters, so you can see the `\n` on each line. The blank line after the minutes is the file's own last newline plus `print`'s.

**Try it.**

1. Print how many members are in `members.txt`, and the names in alphabetical order, one per line.
2. Print only the line of `minutes.txt` that starts with `Agreed`.

<details><summary>Hint 1 for 1</summary>

`.read().splitlines()` gives a clean list; `len()` and `sorted()` (P03) do the rest.
</details>

<details><summary>Answer to 1</summary>

```python
with open("members.txt") as f:
    names = f.read().splitlines()
print(len(names), "members")
for name in sorted(names):
    print(name)
```

```
5 members
Akinyi
Chebet
Kamau
Otieno
Wanjiku
```
</details>

<details><summary>Answer to 2</summary>

```python
with open("minutes.txt") as f:
    for line in f:
        if line.startswith("Agreed"):
            print(line.strip())
```

```
Agreed: fines go up to KSh 100 in January
```
</details>

### Part 2 · Writing and adding to a file (20 min)

**The idea.** The second argument to `open` says what you'll do:

| Mode | Does | If the file exists |
|---|---|---|
| `"r"` (the default) | read | reads it; an error if it doesn't exist |
| `"w"` | write | **empties it first** |
| `"a"` | add (append) | keeps it, and writes at the end |

`f.write(text)` writes exactly the text, and **adds no newline**: put `"\n"` at the end yourself. `print(..., file=f)` writes a line like `print` does, newline included.

These are R02's `>` and `>>`, in Python.

**Worked example.**

```python
with open("report.txt", "w") as f:
    f.write("Umoja chama, December\n")
    f.write("Members: 5\n")

with open("report.txt", "a") as f:
    print("Contributions: KSh 3,500", file=f)

with open("report.txt") as f:
    print(f.read())

with open("report.txt", "w") as f:
    f.write("Oops")
with open("report.txt") as f:
    print(f.read())
```

```
Umoja chama, December
Members: 5
Contributions: KSh 3,500

Oops
```

The second `"w"` emptied the report before writing `Oops`. Nothing warned: that's how `"w"` works.

**Try it.**

1. Add a new member, `Mwangi`, to `members.txt`, then read the file back and print how many members it has now.
2. Write a file `owing.txt` with one line per member, `NAME: KSh 0`, using the names in `members.txt`. Read it back and print it.

<details><summary>Hint 1 for 1</summary>

Mode `"a"`, and `"Mwangi\n"` with its newline.
</details>

<details><summary>Answer to 1</summary>

```python
with open("members.txt", "a") as f:
    f.write("Mwangi\n")
with open("members.txt") as f:
    print(len(f.read().splitlines()), "members")
```

```
6 members
```
</details>

<details><summary>Answer to 2</summary>

```python
with open("members.txt") as f:
    names = f.read().splitlines()
with open("owing.txt", "w") as f:
    for name in names:
        print(f"{name}: KSh 0", file=f)
with open("owing.txt") as f:
    print(f.read())
```

```
Wanjiku: KSh 0
Otieno: KSh 0
Akinyi: KSh 0
Kamau: KSh 0
Chebet: KSh 0

```
</details>

### Part 3 · Reading a traceback (15 min)

**The idea.** When Python meets an error it can't handle, it stops and prints a **traceback**. Read it **from the bottom up**:

1. **The last line** says what went wrong: the kind of error, then a message. `ValueError: invalid literal for int() with base 10: 'abc'`.
2. **Just above it**, the line of your program that failed, with `^^^^` under the exact part.
3. **Above that**, how the program got there: each `File "main.py", line N, in NAME` is one function call, outermost at the top.

The kinds you'll meet most: `ValueError` (right type, wrong value), `TypeError` (wrong type), `KeyError` and `IndexError` (P05, P03), `FileNotFoundError`, `ZeroDivisionError`, `NameError` (P01).

**Worked example.**

```python
def amount_from(line):
    name, amount = line.split(",")
    return int(amount)

def total(lines):
    t = 0
    for line in lines:
        t += amount_from(line)
    return t

print(total(["Wanjiku,500", "Kamau,abc"]))
```

```
Traceback (most recent call last):
  File "main.py", line 11, in <module>
    print(total(["Wanjiku,500", "Kamau,abc"]))
          ~~~~~^^^^^^^^^^^^^^^^^^^^^^^^^^^^^^
  File "main.py", line 8, in total
    t += amount_from(line)
         ~~~~~~~~~~~^^^^^^
  File "main.py", line 3, in amount_from
    return int(amount)
ValueError: invalid literal for int() with base 10: 'abc'
```

From the bottom: a `ValueError`, because `int()` was given `'abc'`. It happened in `amount_from`, line 3. `amount_from` was called by `total` (line 8), which was called from the top of the program (line 11). The first payment was fine; the second wasn't.

**Try it.** Read each traceback before you look at the code's cause. Run them one at a time.

1. 
```python
with open("member.txt") as f:
    print(f.read())
```
2. 
```python
present = 0
members = 9
print(members / present)
```

For each: what kind of error, which line, and the fix?

<details><summary>Answer to 1</summary>

```python
with open("member.txt") as f:
    print(f.read())
```

```
Traceback (most recent call last):
  File "main.py", line 1, in <module>
    with open("member.txt") as f:
         ~~~~^^^^^^^^^^^^^^
FileNotFoundError: [Errno 44] No such file or directory: 'member.txt'
```

`FileNotFoundError`: there's no `member.txt` (the file is `members.txt`). Fix the name. (`Errno 44` is the number in HAMWE's Python; on the laptop it's `Errno 2`, same meaning.) On the laptop, also check you're in the right folder (`pwd`, `ls`).
</details>

<details><summary>Answer to 2</summary>

```python
present = 0
members = 9
print(members / present)
```

```
Traceback (most recent call last):
  File "main.py", line 3, in <module>
    print(members / present)
          ~~~~~~~~^~~~~~~~~
ZeroDivisionError: division by zero
```

`ZeroDivisionError`, line 3. Dividing by zero has no answer. Fix: check `present` first, `if present > 0:`.
</details>

### Part 4 · Catching an error: `try` and `except` (25 min)

**The idea.** When you expect an error (a bad line in a file, a missing file), you can **catch** it, deal with it, and carry on:

```
try:
    lines that might fail
except ValueError:
    what to do instead
```

- Python runs the `try` block. If a `ValueError` happens there, it jumps to the `except` block instead of stopping. If nothing goes wrong, the `except` block is skipped.
- Name the kind of error you expect. An `except` with no kind, or `except Exception`, catches **everything**, including your own typos, and hides them.
- `except ValueError as err:` gives you the error, so you can print its message.
- Keep the `try` block short: just the line that might fail.

**Worked example.**

```python
lines = ["Wanjiku,500", "Kamau,abc", "Otieno,1000", ""]
total = 0
for line in lines:
    try:
        name, amount = line.split(",")
        total += int(amount)
    except ValueError as err:
        print(f"Skipped {line!r}: {err}")
print("Total:", total)

try:
    with open("budget.txt") as f:
        print(f.read())
except FileNotFoundError:
    print("No budget.txt yet: starting with an empty budget")
```

```
Skipped 'Kamau,abc': invalid literal for int() with base 10: 'abc'
Skipped '': not enough values to unpack (expected 2, got 1)
Total: 1500
No budget.txt yet: starting with an empty budget
```

Two different `ValueError`s were caught: `int('abc')`, and the empty line, which split into one piece, not two. Both lines were skipped with a reason, and the total is the good lines'. `{line!r}` puts the line in quotes, so an empty one shows as `''`.

**Try it.** Read `payments.txt`. Print the total of the lines that have a proper amount, and for each bad line, a message saying which line number it was (count from 1) and what it held.

<details><summary>Hint 1</summary>

`for number, line in enumerate(f, start=1):` gives each line with its number. Strip each line before you split it.
</details>

<details><summary>Answer</summary>

```python
total = 0
with open("payments.txt") as f:
    for number, line in enumerate(f, start=1):
        line = line.strip()
        try:
            name, amount = line.split(",")
            total += int(amount)
        except ValueError:
            print(f"Line {number} skipped: {line!r}")
print("Total:", total)
```

```
Line 5 skipped: 'Kamau,abc'
Line 7 skipped: ''
Total: 3500
```
</details>

### Part 5 · Raising an error of your own (15 min)

**The idea.** A function that's given a value it can't use should say so loudly, not carry on with a wrong answer. `raise` stops it with an error of your choosing:

```
if amount <= 0:
    raise ValueError(f"amount must be positive, not {amount}")
```

The caller can catch it like any other error. This is P04's `assert` grown up: `assert` is for checking your own code while you build it, and `raise` is for bad values coming in from outside.

**Worked example.**

```python
def record(name, amount):
    if not name:
        raise ValueError("a payment needs a name")
    if amount <= 0:
        raise ValueError(f"amount must be positive, not {amount}")
    return f"{name}: KSh {amount:,}"

print(record("Wanjiku", 500))
for name, amount in [("Otieno", -200), ("", 300), ("Kamau", 1000)]:
    try:
        print(record(name, amount))
    except ValueError as err:
        print("Refused:", err)
print(record("Chebet", 0))
```

```
Wanjiku: KSh 500
Refused: amount must be positive, not -200
Refused: a payment needs a name
Kamau: KSh 1,000
Traceback (most recent call last):
  File "main.py", line 14, in <module>
    print(record("Chebet", 0))
          ~~~~~~^^^^^^^^^^^^^
  File "main.py", line 5, in record
    raise ValueError(f"amount must be positive, not {amount}")
ValueError: amount must be positive, not 0
```

The loop caught each refusal and carried on. The last line wasn't inside a `try`, so the error stopped the program with a traceback: a value no one should have passed.

**Try it.** Write `fine_for(days_late)` that returns `days_late * 10`, and raises a `ValueError` with a clear message when `days_late` is negative. Test it: `assert fine_for(3) == 30`, then call it with `-2` inside a `try` and print the message.

<details><summary>Answer</summary>

```python
def fine_for(days_late):
    if days_late < 0:
        raise ValueError(f"days late can't be negative: {days_late}")
    return days_late * 10

assert fine_for(3) == 30
try:
    fine_for(-2)
except ValueError as err:
    print("Refused:", err)
```

```
Refused: days late can't be negative: -2
```
</details>

### Part 6 · Putting it together: a payments report (20 min)

**The idea.** A real program in four steps: **read** the file, **check and convert** each line (skipping bad ones with a reason), **total** per member with a dictionary (P05), and **write** a report.

**Worked example.**

```python
totals = {}
skipped = []
with open("payments.txt") as f:
    for number, line in enumerate(f, start=1):
        line = line.strip()
        if not line:
            continue
        try:
            name, amount = line.split(",")
            totals[name] = totals.get(name, 0) + int(amount)
        except ValueError:
            skipped.append(str(number))

with open("report.txt", "w") as out:
    print("Payments by member", file=out)
    for name in sorted(totals):
        print(f"{name:<8} {totals[name]:>6,}", file=out)
    print(f"Total    {sum(totals.values()):>6,}", file=out)
    if skipped:
        print("Skipped lines:", ", ".join(skipped), file=out)

with open("report.txt") as f:
    print(f.read())
```

```
Payments by member
Akinyi      300
Chebet    1,000
Otieno    1,500
Wanjiku     700
Total     3,500
Skipped lines: 5

```

`continue` (P03) skipped the empty line quietly: it isn't an error, just a gap. `", ".join(skipped)` joins a list of strings with `, ` between them, which is why each line number was kept as a string, `str(number)`.

**Try it.** Change the program so that the report also says how many payments each member made, like `Wanjiku    700  (2 payments)`.

<details><summary>Hint 1</summary>

A second dictionary, `counts`, filled in the same loop with `counts.get(name, 0) + 1`.
</details>

<details><summary>Answer</summary>

```python
totals = {}
counts = {}
with open("payments.txt") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        try:
            name, amount = line.split(",")
            totals[name] = totals.get(name, 0) + int(amount)
            counts[name] = counts.get(name, 0) + 1
        except ValueError:
            pass

for name in sorted(totals):
    word = "payment"
    if counts[name] > 1:
        word = "payments"
    print(f"{name:<8} {totals[name]:>6,}  ({counts[name]} {word})")
```

```
Akinyi      300  (1 payment)
Chebet    1,000  (1 payment)
Otieno    1,500  (2 payments)
Wanjiku     700  (2 payments)
```

`pass` means "do nothing": the bad line is skipped without a message. Kamau's line was bad, so Kamau isn't in the report at all.
</details>

### Break it (25 min)

Cause each fault **on purpose**: run the program as given. For each one, write three lines in the box under it:

- what Python said (or did)
- why
- the fix

Then open the check.

1. A file that isn't there.
```python
with open("payment.txt") as f:
    print(f.read())
```

<details><summary>Check 1</summary>

`FileNotFoundError: [Errno 44] No such file or directory: 'payment.txt'` (on the laptop the number is 2). The name is wrong: the file is `payments.txt`. On the laptop, also check the folder you ran Python from.
</details>

2. A newline left on.
```python
with open("members.txt") as f:
    names = list(f)
print("Kamau" in names)
```

<details><summary>Check 2</summary>

No error: `False`, though Kamau is in the file. Each line still ends in `\n`, so the list holds `'Kamau\n'`, not `'Kamau'`. Fix: `names = f.read().splitlines()`, or `.strip()` each line.
</details>

3. `"w"` where `"a"` was meant.
```python
with open("members.txt", "w") as f:
    f.write("Mwangi\n")
with open("members.txt") as f:
    print(f.read())
```

<details><summary>Check 3</summary>

Only `Mwangi`: the other five names are gone. `"w"` emptied the file before writing. Fix: `"a"` to add. On the laptop there's no undo, unless the file is in Git (R05).
</details>

4. Reading after the `with` block.
```python
with open("members.txt") as f:
    first = f.readline()
print(f.read())
```

<details><summary>Check 4</summary>

`ValueError: I/O operation on closed file.` The `with` block closed the file when it ended. Fix: do all the reading inside the block (indented under `with`).
</details>

5. A number with a comma.
```python
amount = int("1,000")
```

<details><summary>Check 5</summary>

`ValueError: invalid literal for int() with base 10: '1,000'`. `int()` takes digits only. Fix: `int("1,000".replace(",", ""))`, or catch it as a bad line.
</details>

6. `write` with a number.
```python
with open("report.txt", "w") as f:
    f.write(3500)
```

<details><summary>Check 6</summary>

`TypeError: write() argument must be str, not int`. `write` takes text only. Fix: `f.write(str(3500) + "\n")`, or `print(3500, file=f)`.
</details>

7. Lines that run together.
```python
with open("out.txt", "w") as f:
    for name in ["Wanjiku", "Otieno", "Akinyi"]:
        f.write(name)
with open("out.txt") as f:
    print(f.read())
```

<details><summary>Check 7</summary>

No error: `WanjikuOtienoAkinyi` on one line. `write` adds no newline. Fix: `f.write(name + "\n")`, or `print(name, file=f)`.
</details>

8. An `except` that catches too much.
```python
total = 0
for line in ["Wanjiku,500", "Otieno,1000"]:
    try:
        name, amount = line.split(",")
        totl += int(amount)
    except Exception:
        print("Skipped a bad line")
print("Total:", total)
```

<details><summary>Check 8</summary>

Both lines "skipped", and `Total: 0`, though both lines are fine. The real error is a typo, `totl`, a `NameError`, and `except Exception` caught it and hid it. Fix the typo, and catch only what you expect: `except ValueError:`. Then a typo shows up as a traceback, where you can see it.
</details>

9. The `try` around too much.
```python
try:
    with open("payments.txt") as f:
        total = 0
        for line in f:
            name, amount = line.strip().split(",")
            total += int(amount)
    print("Total:", total)
except ValueError:
    print("The file has a bad line")
```

<details><summary>Check 9</summary>

`The file has a bad line`, and no total at all. The first bad line (Kamau's) jumped straight out of the whole loop. Fix: put the `try` inside the loop, around just the conversion, so each bad line is skipped and the rest still count.
</details>

10. Raising, and catching the wrong kind.
```python
def record(amount):
    if amount <= 0:
        raise ValueError("amount must be positive")
    return amount

try:
    record(-5)
except TypeError:
    print("Refused")
```

<details><summary>Check 10</summary>

A traceback ending `ValueError: amount must be positive`. The `except` was waiting for a `TypeError`, so the `ValueError` went straight past it. Fix: `except ValueError:`, the kind the function raises.
</details>

### Your one-page summary (10 min)

Keep this. Under each line, add one line in your own words.

| | |
|---|---|
| `with open(name) as f:` | open, and close when the block ends |
| `f.read()` / `.splitlines()` | the whole file / its lines, no `\n` |
| `for line in f:`, `line.strip()` | each line; strip the `\n` |
| `open(name, "w")` / `"a"` | write (empties it first) / add at the end |
| `f.write(text + "\n")`, `print(..., file=f)` | write a line |
| a traceback | read from the bottom: kind, message, line |
| `try:` ... `except ValueError as err:` | catch what you expect, carry on |
| `raise ValueError("why")` | refuse a bad value, loudly |
| `enumerate(f, start=1)` | each line with its number |

**Three habits**

1. Read a traceback from the bottom up before changing anything.
2. Catch the kind you expect, around the one line that can fail.
3. `"w"` empties: stop and check before you use it on a file you care about.

### Do it cold (10 min)

No notes, no AI, no scrolling back. Time yourself. Write one program that:

1. Reads `members.txt` and writes `register.txt`, with each member's name and a blank box: `[ ] Wanjiku`.
2. Reads `payments.txt` and prints the number of good payments, the number of bad lines (not counting the empty one), and the total of the good ones.
3. Prints `register.txt` at the end.

<details><summary>What it should print</summary>

```python
with open("members.txt") as f:
    names = f.read().splitlines()
with open("register.txt", "w") as f:
    for name in names:
        print(f"[ ] {name}", file=f)

good = 0
bad = 0
total = 0
with open("payments.txt") as f:
    for line in f:
        line = line.strip()
        if not line:
            continue
        try:
            name, amount = line.split(",")
            total += int(amount)
            good += 1
        except ValueError:
            bad += 1
print(good, "good,", bad, "bad, total", total)

with open("register.txt") as f:
    print(f.read())
```

```
6 good, 1 bad, total 3500
[ ] Wanjiku
[ ] Otieno
[ ] Akinyi
[ ] Kamau
[ ] Chebet

```
</details>

If it took over 10 minutes, or you had to look anything up, mark it **needed help**.

### Explain-back (5 min)

Out loud, two minutes, no notes: *"A treasurer's file has some bad lines. How does your program read it, skip the bad lines with a reason, and still give the right total?"*

### Comeback variants

- **Part 1.** Print the longest line in `minutes.txt` and how many characters it has.
- **Part 2.** Write `apologies.txt` with two names, then add a third, then print the file.
- **Part 3.** Run `int("12.5")` and read the traceback: kind, message, fix.
- **Part 4.** Read three amounts from a list of strings `["500", "", "1,000"]`, total the good ones, and say which failed.
- **Part 5.** Write `percent(part, whole)` that raises `ValueError` when `whole` is 0, and test both cases.
- **Part 6.** From `payments.txt`, write `top.txt` naming the member who paid the most, and the amount.

### Self-check quiz C02.Q06

1. What does `with` do for a file, and why use it?
2. What's the difference between `f.read()` and `for line in f`?
3. Why does `"Kamau\n" == "Kamau"` give `False`, and how do you fix it?
4. What happens to a file opened with `"w"`? With `"a"`?
5. Why does `f.write("Wanjiku")` three times give one long line?
6. Which line of a traceback do you read first, and what does it tell you?
7. What does `try`/`except ValueError` do when there's no error?
8. Why is `except Exception:` (or a bare `except:`) risky?
9. Why keep the `try` block to the line that can fail?
10. When should a function `raise` an error, rather than return something?
11. What's the difference between `assert` and `raise`?
12. What does `enumerate(f, start=1)` give in a loop?

**Done when:** every part is read; the Break it notes are written; Do it cold is done in 10 minutes without help; the explain-back is done; Q06 ≥ 80%.

**Then, outside:** *100 Days of Code*, Day 13 (debugging) on Sat 23 Jan, after R09; Day 24 (files, directories and paths) on Sat 13 Feb. Both without AI, as HAMWE plan items with those dates.

---

## Answer key

<details><summary><b>C02.Q01</b></summary>

1. `Members: 12`, with one space, which `print` adds between the things it's given.
2. `7` is an int (a whole number), `7.0` is a float (a decimal), `"7"` is a string (text).
3. `17 // 5` is `3` (5 fits three times) and `17 % 5` is `2` (what's left over).
4. `/` always gives a float, even when it divides exactly.
5. `5050` (two strings joined) and `100` (two numbers added).
6. `25`: 10, then 30, then 25.
7. Still `50`. `total` was worked out when that line ran; changing `rate` later doesn't redo it.
8. `amount2` and `my_amount`. `2amount` starts with a digit; `my-amount` reads as `my` minus `amount`.
9. `f"KSh {amount:,.2f}"`
10. `44`, because `n` is the text `"4"`. Use `int(n) * 2` (or `n = int(input(...))`).
11. `NameError`, `SyntaxError` (an unterminated string), `ValueError`.
12. The last line: it names the kind of error and says what's wrong. Then the line number and the `^` marks show where.
</details>

<details><summary><b>C02.Q02</b></summary>

1. `=` stores a value under a name; `==` asks whether two values are equal.
2. `False`, `True`, `False` (text is never equal to a number).
3. With `x = 2`: only `print("done")`. With `x = 9`: `print("big")`, then `print("done")`.
4. Exactly one: the block of the first condition that's true, or `else` if none is.
5. 12000 is also `>= 1000`, so that check is true first and the `>= 10000` check is never reached.
6. `day == 6 or day == 7` (or `6 <= day <= 7`).
7. It tests `(day == 6) or 7`. A non-zero number counts as true, so the `or` is always true.
8. When both parts are true: at least 6 months **and** at least 3000 saved.
9. `answer.strip().lower() == "yes"`
10. `input` gives text, and Python won't compare text with a number using `>`. Use `int(input("Age? ")) > 18`.
11. A line ending in a colon (`if`, `elif`, `else`) must be followed by at least one indented line, and there wasn't one.
12. `<class 'bool'>`
</details>

<details><summary><b>C02.Q03</b></summary>

1. `Otieno` and `Akinyi`.
2. The index counts steps from the start, and the first item is no steps away.
3. Nothing (`None`). It adds `"Kamau"` to the end of the list itself.
4. `False`.
5. Three times; `5`.
6. 1 to 12. `range(10, 0, -2)` gives 10, 8, 6, 4, 2.
7. Inside the loop it's reset to 0 every time round, so only the last item is left in the total.
8. After the loop, not indented under it, so it runs once, with the finished total.
9. When you don't know in advance how many times: repeat until something happens, like an answer typed or a balance reaching zero.
10. It leaves the loop at once.
11. A `for` was given a number, not a list or a `range`. Use `range(…)`.
12. Nothing inside the loop changes its condition. Ctrl + C.
</details>

<details><summary><b>C02.Q04</b></summary>

1. It stores the body under the name and runs nothing. The body runs each time the function is called, with brackets.
2. `name` and `amount` are the parameters; `"Kamau"` and `500` are the arguments.
3. Arguments given by name can come in any order.
4. 50, the default.
5. `print` shows a value on the screen, for a person; `return` hands it back to the code that called, which can use it.
6. `None`.
7. `return 0` ends the function at once.
8. The subtraction is worked out and thrown away. Without `return`, the function gives back `None`.
9. `extra` is local to the function: it exists only during the call.
10. Assigning to `count` inside the function made it local, and it was read before it had a value. Better: pass it in as a parameter and return the new value.
11. It stops the program with `AssertionError`.
12. It hides Python's own `sum` function for the rest of the program, so a later `sum(…)` fails with `'int' object is not callable`.
</details>

<details><summary><b>C02.Q05</b></summary>

1. `d["Otieno"]`. If Otieno isn't a key, a `KeyError` stops the program.
2. `0`. Without the second argument, `None`.
3. The keys.
4. A key. `.items()` gives each key with its value (or `.values()` for the values alone).
5. A tuple can't be changed after it's made; a list can. Tuples are for small fixed groups.
6. `return total, count` sends back one tuple; `total, count = summary(...)` unpacks it into two names.
7. `counts[name] = counts.get(name, 0) + 1`
8. A key must never change, and a list can. Use a tuple: `d[("Wanjiku", "April")]`.
9. `{"a", "b"}`: a set keeps each value once.
10. `came & paid`: those in both. `came - paid`: those who came but didn't pay.
11. An empty dictionary. `set()` makes an empty set.
12. Python can't keep its place in a dictionary that changes size under it. Loop over a copy of the keys, `for k in list(d):`, or build a new dictionary.
</details>

<details><summary><b>C02.Q06</b></summary>

1. It opens the file and closes it when the block ends, even if an error happens, so nothing is left open or half-written.
2. `f.read()` gives the whole file as one string; `for line in f` gives one line at a time, each ending in `\n`.
3. The line read from the file still ends in a newline. `.strip()` it, or read with `.read().splitlines()`.
4. `"w"` empties the file first, then writes. `"a"` keeps what's there and writes at the end.
5. `write` adds no newline. Add `"\n"` yourself, or use `print(..., file=f)`.
6. The last: the kind of error and its message. Then the line above it, which failed.
7. Nothing: the `try` block runs, and the `except` block is skipped.
8. It catches every error, including your own typos (`NameError`), and hides them as if they were the bad data you expected.
9. So only the error you expect is caught, at the place you expect it, and one bad line doesn't skip the rest.
10. When it's given a value it can't use, coming in from outside: carrying on would give a wrong answer.
11. `assert` checks your own code while you build it; `raise` refuses bad values coming in from outside, with a message the caller can catch.
12. Each line together with its number, counting from 1: `number, line`.
</details>
