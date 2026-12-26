+++
title = "Research"
description = "Yanwen Xu's research on scheduling, performance modeling, and portable GPU kernels for chips that combine CPUs and GPUs."
template = "page.html"
+++

My research is about running one program well on chips where the CPU, the GPU, and other accelerators share memory. I did my Ph.D. at UC Santa Cruz with [Tyler Sorensen](https://users.soe.ucsc.edu/~tsorensen/).

<p class="links"><a href="/publications/">All publications</a> <a href="https://scholar.google.com/citations?user=dz62UqAAAAAJ">Google Scholar</a> <a href="/teaching/">Teaching, service, and talks</a></p>

## Scheduling across CPUs and GPUs

### BetterTogether

Splits an application into stages and pipelines them across CPU cores and the GPU, using profiles taken while the whole chip is busy. [Best Paper Award](https://iiswc.org/iiswc2025/), IISWC 2025.

<p class="links"><a href="/publications/pdf-iiswc.pdf">Paper</a> <a href="/publications/pdf-iiswc-slides.pdf">Slides</a> <a href="https://github.com/ucsc-redwood/better-together">Code</a></p>

### Redwood

Splits tree traversals so that the CPU walks the tree and the accelerator computes the nodes, on GPUs and FPGAs. ISPASS 2023, with related work at PACT 2022 and OSCAR 2023.

<p class="links"><a href="/publications/pdf-ispass.pdf">Paper</a> <a href="/publications/pdf-ispass-slides.pdf">Slides</a> <a href="https://github.com/ucsc-redwood/redwood-aio">Code</a> <a href="https://youtu.be/Ebvd9IFk1g8">OSCAR talk</a></p>

## GPU kernels that adapt to the device

### GPU Goldmines

Tunable WebGPU kernels for LLM inference, with Rithik Sharma, Reese Levine, and others. arXiv 2026.

<p class="links"><a href="https://arxiv.org/abs/2610.17321">Paper</a></p>

## Reconfigurable hardware

### DECADES

A reconfigurable many-core system led by Princeton and Columbia, funded by DARPA. I worked on compiler and runtime support for splitting programs between CPUs and FPGA or GPU accelerators.

<p class="links"><a href="/projects/project-decades/">My part</a> <a href="https://decades.cs.princeton.edu/">Project site</a></p>
