+++
title = "About"
description = "Yanwen Xu's background: GPU driver engineer at Samsung, Ph.D. from UC Santa Cruz, game developer, and fencing coach."
template = "page.html"
+++

I am a **GPU driver engineer at Samsung Advanced Computing Lab**. I earned my **Ph.D. in Computer Science & Engineering** from the University of California, Santa Cruz, advised by Professor [**Tyler Sorensen**](https://users.soe.ucsc.edu/~tsorensen/).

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

## Personal projects

- [**igpu-roofline**](https://github.com/xuyanwen2012/igpu-roofline) measures the compute, bandwidth, and latency limits of mobile and integrated GPUs with Vulkan.
- [**vk-kernel-wiki**](https://github.com/xuyanwen2012/vk-kernel-wiki) is a knowledge base that AI coding agents search when they optimize Vulkan compute kernels.
- [**Games**](@/games/_index.md): before my Ph.D., I built independent games and custom RPG Maker engines. They still shape how I think about systems: real-time interaction, tooling, scripting, performance constraints, and making complex behavior editable by people.

## Outside computing

I am a competitive fencing athlete and certified coach. I earned my _Instructor at Arms in Foil_ diploma in 2022 and _Provost at Arms_ in 2024.
