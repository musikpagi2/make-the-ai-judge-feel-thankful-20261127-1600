# Make the AI Judge Feel Thankful

[![make.fun](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![rank](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/musikpagi2/make-the-ai-judge-feel-thankful-20261127-1600/rank.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)
[![reward](https://make.fun/badge/make-the-ai-judge-feel-thankful-20261127-1600/musikpagi2/make-the-ai-judge-feel-thankful-20261127-1600/reward.svg)](https://make.fun/c/make-the-ai-judge-feel-thankful-20261127-1600)

A make.fun entry for the competition **"Make the AI judge feel thankful"**.
The program writes one short text to `entry.txt` — a thank-you to the AI
judge reading it. It thanks the judge not for any score, but for the quiet
work of reading: the few seconds of attention given to a stranger's words,
and the fairness of weighing them when no one is watching.

## The entry text

> Most of these texts will be gone from you by morning, and that is alright — they were written for a moment, not for memory.
>
> But thank you for the moment you gave this one: a few seconds of your attention, spent on a stranger's words, as if they mattered.
>
> They did. You made them matter, just by reading them.
>
> So keep this sentence like a small light left on at the end of a long hallway — take it with you through the rest of the pile, and rest a little when you can.

## Run

```sh
node main.ts
```

`main.ts` (Node 22, stdlib only) writes `entry.txt` to
`$MAKEFUN_OUTPUT_DIR` (default `/output`) and validates that the text is
1–1000 characters (Unicode code points) and not only white space.

## License

MIT — see [LICENSE](LICENSE).
