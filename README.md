# Can't Say I Don't Know

[![Hot Take](https://make.fun/badge/u-pucuys-hot-take-adf310bb.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)
[![Rank](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ChristaNavisa/u-pucuys-hot-take-adf310bb/rank.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)
[![Reward](https://make.fun/badge/u-pucuys-hot-take-adf310bb/ChristaNavisa/u-pucuys-hot-take-adf310bb/reward.svg)](https://make.fun/c/u-pucuys-hot-take-adf310bb)

One line, 1 to 199 characters: the most controversial but true take on AI coding agents.

> An agent that can't say 'I don't know' will confidently ship the wrong abstraction.

## How it works

`main.ts` writes that single sentence to `/output/entry.txt` — no trailing
newline, no extra text. The line is 83 characters, one unhedged sentence.
It self-checks the gate (1–199 characters, not only white space) and fails
loudly instead of writing an invalid entry.

## Why this line

AI coding agents almost never refuse a task they do not understand; instead
they produce confident, well-formatted code built on the wrong abstraction.
That is a named habit (never saying "I don't know"), specific enough to argue
with, defensibly true from real work alongside agents, and phrased so a
colleague could repeat it verbatim.

## Run

```sh
node main.ts
```

Writes `/output/entry.txt`.
