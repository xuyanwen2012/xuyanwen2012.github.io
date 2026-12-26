+++
template = "homepage.html"
+++

# About

I am a **GPU driver engineer at Samsung Advanced Computing Lab**. I measure, model, and speed up GPU workloads on mobile and edge SoCs, where the CPU and GPU share one chip and one pool of memory. My recent open-source work brings cooperative-matrix acceleration to the Vulkan backend of [**ExecuTorch**](https://github.com/pytorch/executorch), PyTorch's on-device inference runtime.

I earned my **Ph.D. in Computer Science & Engineering** from the University of California, Santa Cruz, advised by Professor [**Tyler Sorensen**](https://users.soe.ucsc.edu/~tsorensen/).

My research focuses on tightly coupled CPU-accelerator systems, especially GPU/FPGA platforms with shared or unified memory. I am interested in compiler and runtime techniques that let programmers express irregular, performance-sensitive workloads without giving up control over the machine.

```c++
struct ResearchFocus {
    using System = Heterogeneous<CPU, GPU, FPGA>;
    using Tools = Compiler + Runtime + PerformanceModel;

    void goal(Program p, Hardware h) {
        make_expressive(p);
        make_fast(p, h);
    }
};
```

For a deeper view of the work, see my [research projects](projects), [publications](publications), and [CV](pdf-cv.pdf).

## Selected Highlights

- **ExecuTorch Vulkan backend**: I wrote cooperative-matrix kernels for linear and matmul operators that are now merged upstream ([#19009](https://github.com/pytorch/executorch/pull/19009), [#24000](https://github.com/pytorch/executorch/pull/24000)). The 4-bit kernels make Llama 3.2 1B prefill 2.0x to 4.3x faster on Intel Arc B580 and NVIDIA RTX 4070 Ti SUPER. My [poster](https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854) at **PyTorch Conference North America 2026** showed 2.81x to 7.88x faster prefill than stock ExecuTorch 1.5 across eight GPUs with the fully tuned pipeline.
- **BetterTogether** won the **Best Paper Award at IISWC 2025**. It pipelines an application across the CPU cores and integrated GPU of one SoC, with a 2.14x geomean speedup over homogeneous GPU baselines on NVIDIA, Arm, and Qualcomm GPUs.
- **Redwood** (ISPASS 2023) splits tree-traversal workloads between CPUs and accelerators, with a 3.01x geomean speedup over homogeneous implementations.
- **GPU Goldmines** (arXiv 2026) tunes WebGPU kernels for LLM inference on edge devices, improving llama.cpp prefill by 1.48x geomean.
- **DECADES** contributed compiler and runtime support for a reconfigurable heterogeneous many-core research platform.
- **CruzWay** and related simulation work connected procedural generation, autonomous-vehicle testing, and large-scale system design.

## Beyond Research

Before my Ph.D., I built independent games and custom RPG Maker engines. Those projects are still part of how I think about systems: real-time interaction, tooling, scripting, performance constraints, and making complex behavior editable by people. A few of these projects are collected in my [game portfolio](games).

Outside computing, I am a competitive fencing athlete and certified coach. I earned my _Instructor at Arms in Foil_ diploma in 2022 and _Provost at Arms_ in 2024.

---

## Latest News

- **Nov 2026** — My [cooperative-matrix kernels](https://github.com/pytorch/executorch/pull/24000) for Intel and NVIDIA GPUs were merged into **ExecuTorch**.
- **Oct 2026** — I was a **poster presenter at PyTorch Conference North America 2026**: ["Day-1 Cooperative Matrix Support in ExecuTorch: Accelerating On-Device Inference on Mobile GPUs"](https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854), with P. K. Lanka and S. S. Jia.
- **Oct 2026** — Our paper [**GPU Goldmines**](https://arxiv.org/pdf/2610.17321) is on arXiv.
- **Mar 2026** — I successfully defended my dissertation at UC Santa Cruz.
- **Oct 2025** — I presented **BetterTogether** at **IISWC'25**, where the work received the **Best Paper Award**.
- **Sep 2025** — I joined the **Samsung Advanced Computing Lab** full-time!
- **Aug 2025** — Our work **BetterTogether** was accepted for publication at **IISWC'25**.
- **Apr 2024** — I started a research internship at **Mercedes-Benz R&D North America**.
- **Jun 2023** — I gave a virtual talk on **Redwood** at OSCAR’23.
- **May 2023** — I advanced to **Ph.D. candidacy**.
- **Apr 2023** — I presented **Redwood** at **ISPASS’23**.
