+++
title = "GPU Goldmines: Tunable WebGPU Kernels for Edge LLM Inference"
description = "Tunable WebGPU kernels for matrix multiplication and attention, for LLM inference in the browser and in llama.cpp."
weight = 1
date = 2026-10-01

[extra]
thumb = "goldmines"
authors = ["Rithik Sharma", "Reese Levine", "Zheyuan Chen", "Ananthajit Srikanth", "Yanwen Xu", "Tyler Sorensen"]
venue = "arXiv"
year = 2026
pdf = "https://arxiv.org/pdf/2610.17321"
arxiv = "2610.17321"

# Shown above the paper as "At a glance". State only what the paper supports
[extra.summary]
rows = [
    { name = "Problem", text = "WebGPU runs the same kernel on GPUs from any vendor, but a kernel tuned for one GPU or browser can run far below its best on another." },
    { name = "Approach", text = "GPU Goldmines runs tunable kernels in the browser, tries their parameters exhaustively or with a search, and keeps every measurement in one database. The database then picks settings for known devices and matrix sizes, and gives the search a head start on new ones." },
    { name = "Finding", text = "Matrix multiplication is the most sensitive to tuning: settings moved from one GPU to another keep 77% of the best performance on average. Tuned per device, its kernels are 7.0× faster than those of ONNX Runtime and 1.41× faster than those of llama.cpp (geometric means). Prompt processing (prefill) in llama.cpp becomes 1.48× faster, and decode speed does not change." },
    { name = "Applies to", text = "LLM inference with WebGPU on consumer devices, mainly the prefill stage of chat workloads. The 7.0× result needs the experimental WebGPU extension for hardware matrix units." },
    { name = "Tested on", text = "Exhaustive tuning on RTX 5080, RX 7900 XT, Arc B580, and Apple M2, with matrix sizes from Llama 3.2 1B and Qwen3 0.6B." },
]
relevant_to = [
    "LLM inference in the browser and on consumer GPUs",
    "WebGPU compute kernels for matrix multiplication and attention",
    "Autotuning GPU kernels and reusing tuning data",
    "Performance portability across GPU vendors and browsers",
]
keywords = [
    "WebGPU",
    "WGSL",
    "LLM inference",
    "edge inference",
    "matrix multiplication",
    "flash attention",
    "autotuning",
    "performance portability",
    "GPU kernels",
    "cooperative matrix",
    "subgroups",
    "llama.cpp",
    "ONNX Runtime",
]
+++

## Abstract

As demand for LLM inference grows and consumer GPUs grow more capable, edge deployment is becoming increasingly attractive. WebGPU is compelling in this setting because it offers cross-platform portability and browser accessibility. However, these same strengths also make high performance difficult to achieve, as an implementation that performs well in one context may not perform well in another. To address this, we present GPU Goldmines, a framework for specifying, executing, and tuning WebGPU kernels. We instantiate GPU Goldmines with kernels for key LLM building blocks: matrix multiplication, matrix-vector multiplication, and flash attention. We characterize performance across diverse devices, shapes, and browsers, and use the resulting database to accelerate subsequent autotuning and configuration selection. On shapes drawn from Llama and Qwen models, our matrix multiplication kernels outperform ONNX Runtime and llama.cpp WebGPU kernels by 7.0x and 1.41x geometric mean, respectively, and deliver end-to-end improvements of 1.48x in the prefill stage of llama.cpp for chat workloads.

## Cite

```bibtex
@misc{sharma2026goldmines,
  title     = "{GPU} Goldmines: Tunable {WebGPU} Kernels for Edge {LLM} Inference",
  author    = {Sharma, Rithik and Levine, Reese and Chen, Zheyuan and Srikanth, Ananthajit and Xu, Yanwen and Sorensen, Tyler},
  year      = {2026},
  eprint    = {2610.17321},
  archivePrefix = {arXiv},
  url       = {https://arxiv.org/abs/2610.17321}
}
```
