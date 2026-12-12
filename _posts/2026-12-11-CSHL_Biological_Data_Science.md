---
layout: distill
title: "Cold Spring Harbor Laboratory Biological Data Science 2026"
description: Yin Min and Dongwei travel to Long Island for the CSHL Biological Data Science Meeting 2026.
tags: Conference
giscus_comments: true
date: 2026-12-11
map_location: "Cold Spring Harbor, NY, USA" # where the post is pinned on the blog world map
map_lat: 40.8583
map_lng: -73.4667
map_author: ymthant # profile whose photo is shown on the map
featured: true
thumbnail: assets/img/cshl/cshl_entrance.jpg

authors:
  - name: Yin Min Thant
    affiliations:
      name: Department of Computer Science, Rice University


toc:
  - name: Introduction
  - name: What is CSHL Biological Data Science?
  - name: Our Stay at CSHL
  - name: Presenting and Networking
  - name: Talk Highlights
  - name: Lobsters and Looking Ahead

---

## Introduction
In early November 2026, [Dongwei](https://treangenlab.com/profiles/dongwei/) and I traveled to Cold Spring Harbor on Long Island, New York to attend the CSHL Biological Data Science Meeting. Beautiful fall foliage and a packed program awaited us there, with sessions spanning algorithms, machine learning, functional and spatial genomics, population genetics, and personalized medicine.

{% include figure.liquid loading="eager" path="assets/img/cshl/cshl_entrance.jpg" alt="Entrance sign for Cold Spring Harbor Laboratory, founded 1890" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="55%" %}

---

## What is CSHL Biological Data Science?
The [CSHL Biological Data Science](https://meetings.cshl.edu/meetings.aspx?meet=DATA) is a scientific meeting organized by the [Cold Spring Harbor Laboratory](https://www.cshl.edu/) that brings together a multidisciplinary community of researchers from academia and industry, including computational scientists, bioinformaticians, and translational and clinical researchers, to discuss the infrastructure, software, and algorithms behind large-scale biological data analysis, from genomics to imaging. The meeting takes place every two years, alternating with [CSHL Genome Informatics](https://meetings.cshl.edu/meetings.aspx?meet=INFO). This year, the meeting took place Nov 4-7.

---

## Our Stay at CSHL
We stayed offsite at the Banbury Center, CSHL's 55-acre satellite campus about 4.4 miles from the main campus. Our home for the week was Robertson House, a breathtaking 26-room Georgian manor with a view of the harbor out back. The grounds were so peaceful that we even crossed paths with a few curious deer friends along the way. A conference shuttle took us to and from the main campus every day, and the CSHL staff, our shuttle driver included, made sure we always felt welcome.

<div class="row mt-3">
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/cshl/robertson_house.jpg" alt="Robertson House, a large Georgian manor at the Banbury Center" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/cshl/cshl_harbor.jpeg" alt="View of the harbor from the back lawn of Robertson House" class="img-fluid rounded z-depth-1" %}
  </div>
  <div class="col-sm mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/cshl/cshl_deer.jpg" alt="A deer standing on the grounds of the Banbury Center" class="img-fluid rounded z-depth-1" %}
  </div>
</div>

---

## Presenting and Networking
One of the highlights of the meeting was getting to watch Dongwei present a poster on [Olivia](https://github.com/treangenlab/Olivia), for which she is the lead developer. Olivia automates primer design for multiplex tiled amplicon sequencing of pathogens using learned sequence representations. Seeing people stop by, ask questions, and get excited about a tool built in our own lab was a proud moment for all of us. 

{% include figure.liquid loading="lazy" path="assets/img/cshl/dongwei_olivia_poster.JPG" alt="Dongwei presenting her Olivia poster" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="50%" %}

On the other hand, I came without a poster. As a first-year PhD student, my goal was simply to meet people and learn what others in the field were working on. One of the most interesting conversations I got to be part of actually stemmed from Dongwei's poster: we met [Dr. Yunheng Han](https://scholar.google.com/citations?user=-KieaLoAAAAJ&hl=en), a postdoctoral associate from [Dr. Christina Boucher](https://scholar.google.com/citations?user=wpPBcf4AAAAJ&hl=en)'s [lab](https://www.christinaboucher.com/) at the University of Florida, who was presenting a [preprint](https://www.biorxiv.org/content/10.64898/2026.02.03.703607v1) on a tool for designing multiplex PCR primers that stay effective across diverse and evolving pathogen variants. Given how closely their work overlapped, Dongwei and Yunheng had plenty to talk about, and I learned a lot just by listening in.

I also met several graduate students from [Dr. Ilya Korsunsky's lab](https://www.korsunskylab.org/) working in spatial biology, a field I knew little about before the trip. Moreover, I talked with people at every stage of the journey, from PhD students just starting out to those wrapping up their dissertations, as well as a few who had already moved into industry. Hearing how each of them navigated their own path was just as valuable as the science itself. Surprisingly, most of these conversations didn't happen at the poster sessions at all, but over shared meals at Blackford Hall and on the shuttle rides between Banbury and the main campus.

This was a very different experience from my previous conference. Just a month earlier, in October, I traveled to ASM BIG in Washington, DC ([read about that trip here](https://treangenlab.com/blog/2026/ASM_BIG/)), where I presented a poster of my own. Without a poster to prepare and defend this time, I felt much less pressure and had more freedom to wander, sit in on talks outside my area, and strike up conversations without worrying about getting back to my poster board.

---

## Talk Highlights
One talk that stuck with me was [Dr. Michael Love](https://mikelove.github.io/)'s. While walking through his lab's tools for long-read RNA-seq analysis, he raised a question on many of our minds: if an LLM can write analysis code in seconds, why build new frameworks at all? His answer was that humans still need to read and trust that code, and that well-designed, tested tools keep it readable and reliable. Beyond the science, I loved that instead of AI-generated figures, Dr. Love used hand-drawn illustrations by his nine-year-old son, Isaiah, whose worm-like "florms" asked the big question of the talk: "Is this the END for human coding?" It was a refreshing and fitting choice for a talk arguing that humans still belong in the loop.

<div class="row mt-3 justify-content-center">
  <div class="col-sm-8 mt-3 mt-md-0">
    {% include figure.liquid loading="lazy" path="assets/img/cshl/florms_by_isaiah_love.png" alt="Hand-drawn slide showing a green and a blue worm-like creature; the green one asks 'Is this the END for human coding?' and the blue one shouts 'WHAT'S the POINT?!' next to a crossed-out 'HUMAN CODING'" class="img-fluid rounded z-depth-1" %}
  </div>
</div>
<div class="caption">
  Illustration by Isaiah Love, from Dr. Michael Love's talk "Frameworks for multi-sample long-read RNA-seq analysis" at CSHL Biological Data Science 2026 (slide 2). <a href="https://mikelove.github.io/assets/michael-love-bds-2026.pdf">Slides available here.</a>
</div>

Another talk I really enjoyed was by [Dr. Aaron Quinlan](https://quinlanlab.org/), whose lab developed [bedtools](https://github.com/arq5x/bedtools2) and [mosdepth](https://github.com/brentp/mosdepth), two tools I've used in my own work, so it was exciting to hear him speak in person. His talk asked whether the rate at which we accumulate new mutations is itself inherited. What caught my attention was the dataset: 22 four-generation CEPH/Utah pedigrees, a rare resource that makes high-confidence mutation rate estimates possible. As a student working with wastewater data, I've learned firsthand that good data matters just as much as good methods, so this point hit close to home.

---

## Lobsters and Looking Ahead
The last full day of the meeting ended on a high note with a cocktail hour and banquet, where everyone was served a whole lobster and left to crack it open themselves. Watching a room full of scientists carefully dissect their dinners was a sight to see and a fun way to bond with new friends over a shared struggle.

{% include figure.liquid loading="lazy" path="assets/img/cshl/cshl_lobster.jpg" alt="A whole red lobster on a plate at the CSHL banquet dinner" class="img-fluid rounded z-depth-1 d-block mx-auto" max-width="50%" %}

I'm grateful to my PI, [Dr. Todd Treangen](https://treangenlab.com/profiles/treangen/), for encouraging me to attend, and to the [Rice University Department of Computer Science](https://csweb.rice.edu/) for funding my trip through the first-year PhD student travel grant. 

Beyond the Biological Data Science meeting, CSHL hosts [many meetings and courses](https://meetings.cshl.edu/) throughout the year across a wide range of topics, and I'm already hoping for another chance to come back, maybe to present my own work or to take one of their courses. Until then, I'll hold on to the people I met, the conversations I had, and a few unforgettable days by the harbor.