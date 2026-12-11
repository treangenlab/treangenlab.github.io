---
layout: distill
title: "Checking a paper's claims faster with AI"
description: My experience of a workflow for checking a paper's conclusions with an AI assistant to boost paper reading speed and quality check.
tags: paper-review AI LLM
giscus_comments: true
date: 2026-12-10
map_location: "Houston, Texas, USA"
map_lat: 29.717
map_lng: -95.402
map_author: ehuang
featured: false

authors:
  - name: Wenyu (Eddy) Huang
    affiliations:
      name: Department of Computer Science, Rice University

toc:
  - name: The workflow
  - name: What the checks turned up
  - name: Mistakes and lessons
  - name: What stays with the reader
  - name: What changes and what does not
---

When reading a methods paper, one of the questions I care about is if I can rely on its conclusions, and how much? Answering it requires checks that everyone knows but takes time that often restrict us to explore more methods or dig deeply enough. An AI assistant that can read the files makes those checks fast and smooth to run on multiple papers at the same time.

I'd like to describe the workflow I have been practicing with, what it turned up on using examples from five recent papers and preprints in my field, and the mistakes I made along the way. I use Claude, but nothing here depends on the tool.

## The workflow

The quick check uses the main text only and produces a one page card per paper.

1. **Pin the version.** Record which PDF is being read. One preprint I read changed its title, its table numbering and some baseline numbers between versions.
2. **List the main conclusions.** Three to five, taken from the abstract and the discussion.
3. **Point to the evidence.** For each conclusion, the figure or table in the main text that carries it.
4. **Recompute what can be recomputed.** Averages, ratios and percentages from the values the paper prints. The arithmetic runs in code, not by eye.
5. **Compare wording with evidence.** Is the conclusion stated more strongly than the result behind it?
6. **Assign a support level.** Supported, partly supported, or cannot tell from the main text.

The card ends with two short lists: what to keep in mind when citing the paper, and what was not checked. Three rows from real cards, with details removed:

| Conclusion | Support | Evidence | What the check found |
| --- | --- | --- | --- |
| The tool is about five times faster than the standard pipeline | Supported | A results table | All ratios recompute. The averages are geometric means, as the methods state |
| The method improves two downstream programs | Partly supported | Three figures | True on newer data. On older data it is slightly worse inside one of the two programs |
| The first method of its kind | Cannot tell | Abstract | Needs a literature search, which the quick version skips |

A deeper check goes through the supplement, the code repository, a search for prior work and a second independent pass. I use that for papers I plan to dive into or potentially to use.

## What the checks turned up

On four papers, the quick version judged 18 conclusions: 9 supported, 6 partly supported, and 3 that the main text could not settle. It recomputed 25 numbers, and 24 matched. These counts are the assistant's output. I checked each example below against its source page before including it.

**Most numbers hold.** In the paper with the most tables, 16 of 17 numbers recomputed. Knowing that is worth as much as finding a mismatch.

**An average that looked wrong and was not.** One of the papers reported an average speedup of about 5 times. The plain mean of the ratios in its table is about 8. Before flagging it, the check looked for an ordinary explanation and found one: the methods say the averages are geometric means. The lesson is to ask which kind of average a headline uses and read through the specific parts of the paper to validate.

**A share of what?** An abstract said about one third of the tool's results were also found by the standard tool. The table's rows sum to 100, so that figure is a share of all results from both tools combined. As a share of the new tool's own results, the same table gives much higher values on four of five datasets. The number was correct, but the sentence describes it against the wrong base, and that understates the agreement. So the authors undersold their tools (welp!)

**Abstract broader than body.** One abstract claimed the method does better on one sequencing platform than any competitor does on another. The body tested two samples: **slightly** better on one, slightly worse on the other. A second abstract said the method improves two downstream tools, while the body reported **only** one setting where it did slightly worse. Both conclusions hold in a narrower/argubly form.

**A headline carried by older data.** One paper's average gain came mostly from datasets made with an older version of the technology. On the single dataset from the current version, the gain over the headline baseline was about 7%. The paper printed all of this. The card only puts it next to the headline.

**One mismatch between text and tables.** A sentence overstated a ratio about 17% higher than the paper's own tables show. Although, it changes nothing about the conclusion.

**Good practice is worth recording too.** One paper tested its model on species it was not trained on, and compared it with two other tools besides its baseline. The card specifically notes both points. A reader can then see that the paper's results come from a fair test, not only that they look good or cherry-picked results.

What the deeper version adds. Before this trial, I read a fifth paper, a preprint, with the deeper version, including its supplement and code. All its F1 values in the supplement recomputed from precision and recall. The text described a runtime overhead as under 1%, but two rows of its own table were slightly above 1%. And the sample named in its data table differed from the one its download script fetched.

## Mistakes and lessons

1. **I started with an audit.** My first version hunted for problems due to the prompt settings. It asked for supplements and code, and planned a second pass by a separate agent. That is too heavy for everyday reading, and it treats the paper as a suspect. The quick version asks what holds up and lists the limits beside it.
2. **Asked to criticize, an AI will criticize.** Every paper has something and the AI models often "guess" the users' intentions and progress towards satisfying us. The fix was to keep prompts organized and objective, start from the paper's own conclusions, report passes along with failures, and rule out an ordinary explanation before flagging anything.
3. **The AI stated an inference as a fact.** In an earlier read it told me that competing tools were shown across settings and that one had not been tuned. I asked where the paper said so. It did not, and the AI had inferred both points. Now every statement on a card carries a page, table or figure, and anything inferred is marked as such. This is something should be extended to general usages of AI models - always require sources and check by yourself.
4. **Limitations are not errors.** Something a paper did not do, or showed only on older data, goes under "keep in mind". Only a conflict between a statement and the paper's own evidence counts against a conclusion.
5. **The paper's format limits the check.** Of the 25 recomputed numbers, 17 came from the one paper with full result tables in the main text. Two papers reported results in figures and supplementary tables, so their cards rest on reading.
6. **An AI's own experiment is a question, not a finding.** In the deeper read, the assistant reimplemented a core step and tested it on synthetic input. The result was interesting and unreviewed, so it went into the discussion as a question.
7. **Claims of being first need a different tool.** The quick version marks them "cannot tell" and moves on.

## What stays with the reader

An AI check produces leads, not evidence. Four steps come after it:

1. **Verify at the source.** I ask the AI for the exact sentence, table cell or line of code behind each flagged item, then open it myself. Until I have seen it, it is a claim about the paper and not a fact about it.
2. **Ask what was not checked.** No flags is not a pass. I confirm which tables, scripts and claims the AI covered and which it skipped.
3. **Weigh it.** I decide whether the issue changes the conclusion or only the wording. Simple explanations always come first: a typo, a version change, or a default that is standard in the field.
4. **Own the conclusion.** I decide which of the paper's claims I will rely on or repeat, and I keep a short record of what was checked and what was not.

## What changes and cautions

The checks are old. What is new is their cost, which is now low enough to run them on every paper I read closely and not only on the ones that look suspicious.

The judgment should always be made by yourself: which conclusions matter, what a narrower claim means for your own work, and whether to trust a paper enough to build on it. Goh and colleagues argue that AI shifts bioinformatics expertise away from running workflows instead of replacing it \[1\]. Reading papers works the same way.

One caution that I think we should hold for sharing results like these. A card is a reading aid. Posting a list of flags about a paper without checking each one at the source, and without discussing with the authors first, turns a useful tool into an unfair one.

&#91;1\] Goh WWB, Polster A, Wong L, Cvijovic M. [Rethinking bioinformatics expertise in the era of artificial intelligence](https://doi.org/10.1038/s41746-026-02777-1). npj Digital Medicine 9, 398 (2026).
