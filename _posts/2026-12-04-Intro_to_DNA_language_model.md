---
layout: distill
title: "Reading the Genome with Language Models: Notes from 2026"
description: The popular DNA language models Dongwei has looked into this year.
tags: workshops
giscus_comments: true
date: 2026-12-10
map_location: "Houston, Texas, USA" # where the post is pinned on the blog world map
map_lat: 29.717
map_lng: -95.402
map_author: dongwei # profile whose photo is shown on the map
featured: true
thumbnail: assets/img/dongweiBlog/cshl-dna.jpg

authors:
  - name: Dongwei Li
    affiliations:
      name: Department of Computer Science, Rice University


toc:
  - name: Introduction
  - name: Evo 2
  - name: MSA Transformer
  - name: Conclusion
  - name: Special Thanks

---

## Introduction

Hi! I’m Dongwei Li, a third-year PhD student in the Treangen Lab, where my research focuses on applying machine learning and Large Language Models (LLMs) to genomic problems. In this post, I’ll share a brief overview of the popular DNA language models I’ve explored in 2026 and break down the mechanisms behind how they work a little bit. These are all written based on my understanding of their papers and codebases, so please feel free to correct me if I misunderstood anything.

{% include figure.liquid loading="eager" path="assets/img/dongweiBlog/cshl-dna.jpg" alt="DNA double-helix sculpture at Cold Spring Harbor Laboratory" caption="A DNA double-helix sculpture on the campus of Cold Spring Harbor Laboratory. Took this photo at a conference." class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="55%" %}

---

## Evo 2

* **Paper:** [Genome modelling and design across all domains of life with Evo 2 (*Nature*, 2026)](https://www.nature.com/articles/s41586-026-10176-5)
* **GitHub:** [arcinstitute/evo2](https://github.com/arcinstitute/evo2)

Evo 2 is the first genomic foundation model I explored, and it has become very popular in 2026. Released by the [Arc Institute](https://arcinstitute.org/tools/evo) and NVIDIA, it is one of the largest open-source biological foundation models available—featuring up to 40 billion parameters, a 1M-token context window, and pretraining across over 9.3 trillion nucleotides (from the OpenGenome2 dataset spanning bacteria, archaea, eukarya, and bacteriophages). The 40B model was trained on 2,048 NVIDIA H100 GPUs, which is an incredibly huge number.

Evo 2 uses the [**StripedHyena 2** multi-hybrid architecture](https://developer.nvidia.com/blog/understanding-the-language-of-lifes-biomolecules-across-evolution-at-a-new-scale-with-evo-2/). Across its layers, it interleaves three variants of Hyena convolutional operators to capture patterns from local to global scales—**SE** (Short Explicit), **MR** (Medium Regularized), and **LI** (Long Implicit)—alongside multi-head attention (MHA) layers.

It is a **causal** next-token prediction (autoregressive) model. At each step, Evo 2 outputs logits and a softmax probability distribution over its vocabulary. Rather than using a 4-token vocabulary (just `A`, `C`, `T`, `G`), Evo 2 uses single-nucleotide byte-level tokenization with a 512-token vocabulary (built around ASCII byte values plus special/reserved tokens).

{% include figure.liquid loading="lazy" path="assets/img/dongweiBlog/evo-evo2-architecture-comparison.png" alt="Evo and Evo 2 Architecture Comparison" caption="Evo vs. Evo 2 architecture. Evo 2 (StripedHyena 2) interleaves short explicit (SE), medium regularized (MR), and long implicit (LI) Hyena operators with rotary attention, while the original Evo uses only LI blocks. Figure from the Evo 2 paper." class="img-fluid rounded z-depth-1 d-block mx-auto" zoomable=true %}

To see if Evo 2 could fit into my research, I ran a few experiments.

Based on my results, Evo 2 performs noticeably better on conserved regions than on divergent ones. This makes intuitive sense, as conserved sequences offer more homologous training data and more consistent evolutionary patterns for the model to learn.

We also wondered if Evo 2's per-position entropy tracked with actual mutation rates. We tested this across all tokens—skipping the very beginning of the sequences where there isn't enough left context—and found no strong link between the two.

While Evo 2 doesn't directly align with my current project, other ongoing work in the lab is actively utilizing it. Overall, I think it is a useful tool; we just need to determine the best ways to apply it.

Setting up the local environment for Evo 2 (which relies on custom kernels and Linux/CUDA dependencies) can be tricky. To save time before configuring local GPUs, I recommend testing and scoring sequences via the NVIDIA hosted APIs or [web interface](https://arcinstitute.org/tools/evo/evo-designer) first. 

For local reference, we successfully deployed the Evo 2 40B model on an NVIDIA H200 and the smaller 7B model on an L40S. Keep in mind that memory usage scales heavily with the context length you use. While the 40B model performed better than the 7B model on our task, the gap wasn't huge. Also, from looking at the codebase, while the model itself can be split across multiple GPUs, the outputs from worker GPUs are gathered back onto GPU 0 (cuda:0) for the final calculation—creating a memory bottleneck on GPU 0 for long sequences. 

Additionally, eukaryotic viruses (including human- and animal-infecting viruses) were intentionally excluded from Evo 2's training data for biosecurity reasons—only bacteriophages (viruses that infect bacteria) were included. As a result, applying Evo 2 out-of-the-box to human or animal viral genomics tasks may yield suboptimal results.

In the end, please feel free to correct me if I misunderstood any part of the implementation, and I'm open to any discussion if you have different results.

---

## MSA Transformer

* **Paper:** [MSA Transformer (Rao et al., ICML 2021)](https://proceedings.mlr.press/v139/rao21a/rao21a.pdf)

The MSA Transformer is a much lighter model with only 100M parameters. The most interesting method for me is how it adapts and optimizes the attention mechanism for **Multiple Sequence Alignments (MSAs)** rather than single sequences.

Unlike standard language models that process a single 1D sequence of length $L$—requiring $O(L^2)$ self-attention complexity—an MSA is a 2D matrix consisting of $M$ aligned sequences (rows) of length $L$ (columns):

* **Naive Full Attention:** Flattening the MSA into $M \times L$ tokens and computing all-to-all self-attention scales as **$O(M^2 L^2)$**, which quickly becomes prohibitive in memory and compute.
* **Axial Attention:** Instead of attending to every token in the 2D grid simultaneously, MSA Transformer alternates between **row attention** (attending across the $L$ positions within each sequence) and **column attention** (attending across the $M$ sequences at each aligned position). This reduces attention complexity to **$O(M L^2) + O(L M^2)$**.

{% include figure.liquid loading="lazy" path="assets/img/dongweiBlog/msa-transformer.png" alt="Model Structure of MSA Transformer" caption="Row, column, and tied row attention in MSA Transformer, alongside a single MSA Transformer block. Figure from Rao et al., 2021." class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="80%" zoomable=true %}

Because all sequences in an MSA are homologous and share a common evolutionary structure, their pairwise residue interactions follow similar patterns. MSA Transformer exploits this by using **tied row attention**:

* Rather than computing a separate $L \times L$ attention map for every single row, the model sums the query-key dot products across all $M$ rows to compute **one shared attention map**.
* This drastically reduces memory overhead and acts as a structural regularizer, preventing the attention heads from overfitting to individual sequences. *(Column attention remains untied so the model can freely weigh relationships between different homologs at a given position.)*

Another problem introduced by MSAs is that in an MSA, **column order** represents the sequential position of amino acids and carries critical structural information, whereas **row order** is arbitrary—the sequences form an unordered set.

MSA Transformer handles this in two ways:

* **1D Positional Embeddings Only:** Positional embeddings are applied strictly along the column axis (sequence length $L$) and omitted entirely along the row axis ($M$). Without row positional encodings, axial attention is naturally **permutation-equivariant** with respect to row order—shuffling the rows does not change the model's representations.
* **MSA Subsampling:** Because biological MSAs often contain thousands of redundant sequences, the model randomly subsamples a smaller, diverse subset of rows during training (and uses diversity-maximizing subsampling at inference) to stay within memory limits while preserving evolutionary signal.

---

## Conclusion

In 2026, I also explored other genomic language models—such as DNABERT and GPN-MSA—and built custom language models for my own research projects. I see a lot of untapped potential in this space and am excited to see how the field evolves in the future.

---

## Special Thanks

This blog was written under the mentorship of Disco, a seasoned expert in Reinforcement Learning (RL). Her mastery of reward-based behavior is unmatched: she can detect the sound of the treat cabinet opening in under a second, yet develops selective hearing the moment I call her name.

{% include figure.liquid loading="lazy" path="assets/img/dongweiBlog/expert-photo.JPG" alt="Expert Headshot: Disco, a gray long-hair cat" caption="Disco, our resident RL expert, unimpressed by my reward signal." class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="40%" %}
