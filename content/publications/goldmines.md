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
takeaway = "Tunes WebGPU kernels for LLM inference on each GPU and browser, and keeps the measurements so that the next device starts ahead."
story = [
    { title = "One kernel, many GPUs", figure = "goldmines-1", text = "WebGPU runs the same kernel on every GPU, but each GPU and browser has its own best settings." },
    { title = "Measure and keep", figure = "goldmines-2", text = "GPU Goldmines runs in the browser, tries the settings of a kernel, and keeps every measurement in one database." },
    { title = "Start ahead", figure = "goldmines-3", text = "A search that starts from the database finds good settings in about half as many tries, on average over five GPUs.", source = "Table 5", href = "https://arxiv.org/pdf/2610.17321" },
]
fits = [
    "LLM inference with WebGPU, in the browser or in llama.cpp",
    "Prompt processing (prefill), most of all for short chat prompts",
    "GPUs from different vendors, without installing anything",
]
limits = [
    "Decode speed does not change",
    "The fastest kernels need an experimental WebGPU extension for hardware matrix units",
]
earlier = [
    { name = "OpenTuner, CLTune, Kernel Tuner", text = "Search on the device being tuned, with little ability to carry the results to another device." },
    { name = "GPTune, CLBlast", text = "Also reuse tuning data across devices, but do not target WebGPU, where the browser and its compiler change performance too." },
    { name = "nnJIT", text = "Tunes WebGPU kernels at run time, mainly one version of matrix multiplication." },
]
relevant_to = [
    "LLM inference in the browser and on consumer GPUs",
    "WebGPU compute kernels for matrix multiplication and attention",
    "Autotuning GPU kernels and reusing tuning data",
    "Performance portability across GPU vendors and browsers",
]
keywords = [
    { name = "Workloads", terms = ["LLM inference", "edge inference", "matrix multiplication", "flash attention", "GPU kernels"] },
    { name = "Methods", terms = ["autotuning", "performance portability", "cooperative matrix", "subgroups"] },
    { name = "Code", terms = ["WebGPU", "WGSL", "llama.cpp", "ONNX Runtime"] },
]

[extra.summary.tested]
title = "Settings tuned on one GPU lose speed on another"
note = "Share of its best speed that each GPU reaches in matrix multiplication (Fig. 1). Tuned for each GPU, these kernels are faster than those of ONNX Runtime and llama.cpp, and prefill in llama.cpp gets faster."
first = "Tuned on"
results = ["Run on RTX 5080", "Run on RX 7900 XT", "Run on Arc B580", "Run on Apple M2"]
devices = [
    { name = "RTX 5080", hardware = "NVIDIA, discrete", results = ["100%", "92%", "71%", "68%"] },
    { name = "RX 7900 XT", hardware = "AMD, discrete", results = ["93%", "100%", "79%", "75%"] },
    { name = "Arc B580", hardware = "Intel, discrete", results = ["76%", "84%", "100%", "78%"] },
    { name = "Apple M2", hardware = "Apple, integrated", results = ["66%", "71%", "71%", "100%"] },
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
