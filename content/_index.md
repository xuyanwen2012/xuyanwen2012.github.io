+++
template = "homepage.html"

[extra]
lead = "I am a GPU driver engineer at Samsung Advanced Computing Lab, working on Vulkan and OpenCL for Exynos. In open source, I write and tune Vulkan compute kernels for on-device inference. My Ph.D. at UC Santa Cruz was on scheduling and performance modeling for chips that combine CPUs and GPUs."
+++

## Selected work

### ExecuTorch

Cooperative-matrix kernels for 4-bit LLM inference on Intel Xe2 and NVIDIA GPUs, merged into the Vulkan backend of PyTorch's on-device runtime. Each GPU needs its own tiling and memory layout, and the runtime chooses between them by what the driver reports.

<p class="links"><a href="https://github.com/pytorch/executorch/pull/24000">Pull request</a> <a href="https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854">PyTorch Conference poster</a></p>

### BetterTogether

A scheduler that pipelines one application across the CPU cores and GPU of a mobile chip. Processors that share a chip change each other's speed, so it profiles them while they are all busy. [Best Paper Award](https://iiswc.org/iiswc2025/), IISWC 2025.

<p class="links"><a href="/publications/pdf-iiswc.pdf">Paper</a> <a href="/publications/pdf-iiswc-slides.pdf">Slides</a> <a href="https://github.com/ucsc-redwood/better-together">Code</a></p>

### GPU Goldmines

Tunable WebGPU kernels for LLM inference in the browser and in llama.cpp, with Rithik Sharma, Reese Levine, and others.

<p class="links"><a href="https://arxiv.org/abs/2610.17321">Paper</a></p>

### Redwood

A framework for tree-traversal workloads on shared-memory chips: the CPU walks the tree while the accelerator computes the nodes. ISPASS 2023.

<p class="links"><a href="/publications/pdf-ispass.pdf">Paper</a> <a href="/publications/pdf-ispass-slides.pdf">Slides</a> <a href="https://github.com/ucsc-redwood/redwood-aio">Code</a></p>

More on the [Research](@/research.md) page and in the full list of [publications](@/publications/_index.md).

## News

- **Nov 2026**: The Intel and NVIDIA kernels were merged into ExecuTorch.
- **Oct 2026**: I presented ["Day-1 Cooperative Matrix Support in ExecuTorch"](https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854) at PyTorch Conference, with Pavan Kumar Lanka and Sicheng Stephen Jia.
- **Mar 2026**: I defended my dissertation at UC Santa Cruz.
- **Oct 2025**: I presented BetterTogether at IISWC.
- **Sep 2025**: I joined Samsung Advanced Computing Lab full-time.

<details>
<summary>Earlier</summary>

- **Apr 2024**: I started a research internship at Mercedes-Benz R&D North America.
- **Jun 2023**: I gave a virtual talk on Redwood at OSCAR.
- **May 2023**: I advanced to Ph.D. candidacy.
- **Apr 2023**: I presented Redwood at ISPASS.

</details>
