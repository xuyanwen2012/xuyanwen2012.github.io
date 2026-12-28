+++
title = "About"
description = "Yanwen Xu's background: GPU compute engineer at Samsung, Ph.D. from UC Santa Cruz, game developer, and fencing coach."
template = "page.html"
+++

I am a **GPU compute engineer at Samsung Advanced Computing Lab**. I earned my **Ph.D. in Computer Science & Engineering** from the University of California, Santa Cruz, advised by Professor [**Tyler Sorensen**](https://users.soe.ucsc.edu/~tsorensen/). My dissertation is [_Right Place, Right Time: Accelerating Edge Computation on Modern Heterogeneous SoCs_](https://escholarship.org/uc/item/5g35v26x).

My research focuses on tightly coupled CPU-accelerator systems, especially GPU/FPGA platforms with shared or unified memory. I am interested in compiler and runtime techniques that let programmers express irregular, performance-sensitive workloads without giving up control over the machine.

## Personal projects

### Built with AI agents (2026)

- [**igpu-roofline**](https://github.com/xuyanwen2012/igpu-roofline) measures the compute, bandwidth, and latency limits of mobile and integrated GPUs with Vulkan.
- [**vk-kernel-wiki**](https://github.com/xuyanwen2012/vk-kernel-wiki) is a knowledge base that AI coding agents search when they optimize Vulkan compute kernels.
- [**inside-780m**](https://github.com/xuyanwen2012/inside-780m) is an [interactive page](https://xuyanwen2012.github.io/inside-780m/) that explains how the Radeon 780M works and follows a compute shader through it.
- [**wmma-verify**](https://github.com/xuyanwen2012/wmma-verify) checks from the SPIR-V whether Vulkan shaders that use cooperative matrices compute what they should.
- [**radeon-780m-tools**](https://github.com/xuyanwen2012/radeon-780m-tools) finds out where the time of a Vulkan compute shader goes on the Radeon 780M.
- [**vkrgss**](https://github.com/xuyanwen2012/vkrgss-rs) runs RPG Maker XP, VX, and VX Ace games on Linux, macOS, and Android, and draws each frame in one Vulkan compute dispatch. One of them is [my own game from 2015](@/games/2.md).

### Before agentic AI (2013–2019)

- [**Games**](@/games/_index.md): before my Ph.D., I built custom RPG Maker engines and was the lead programmer of a Unity game. They still shape how I think about systems: real-time interaction, tooling, scripting, performance constraints, and making complex behavior editable by people.

## Outside computing

I am a competitive fencing athlete and certified coach. I earned my _Instructor at Arms in Foil_ diploma in 2022 and _Provost at Arms_ in 2024.
