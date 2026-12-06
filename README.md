# The Agent Automated Your Misunderstanding

[![Hot Take](https://make.fun/badge/u-pucuys-hot-take-adf310bb)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![make.fun](https://make.fun/badge/hot-take)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)
[![Entry](https://make.fun/badge/entry)](https://make.fun/competitions/u-pucuys-hot-take-adf310bb)

> "The agent didn't break your build, it just automated the exact misunderstanding you typed into the prompt."

## How it works

`main.ts` writes one line to `/output/entry.txt`. The line is checked first: it must be 1 to 199 characters and not only whitespace. The file is written with no trailing newline, so the text the judge reads is exactly the line above.

## Why this line

Round 2 climbed from #1051 to #432 with a specific angle on a daily practice — reviewers skimming pull requests. Round 3 turns the blame around completely: it does not accuse the reviewer, it accuses the prompter. The build broke because the prompt itself carried the misunderstanding, and the agent simply carried it out faithfully. The reversal lands in the last five words: "you typed into the prompt."
