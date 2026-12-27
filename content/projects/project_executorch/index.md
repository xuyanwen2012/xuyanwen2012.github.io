+++
title = "Cooperative matrix in ExecuTorch"
description = "I introduced the cooperative-matrix path in the Vulkan backend of PyTorch's on-device runtime, then added kernels for 4-bit LLM inference on Intel Xe2 and NVIDIA GPUs."

[extra]
logo = { image = "executorch-logo.svg", alt = "ExecuTorch logo" }
venue = "PyTorch, 2026"
links = [
    { name = "My part", url = "/projects/project-executorch/" },
    { name = "Pull requests", url = "https://github.com/pytorch/executorch/pulls?q=is%3Apr+is%3Amerged+author%3Axuyanwen2012" },
    { name = "Poster", url = "https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854" },
]
+++

[ExecuTorch](https://github.com/pytorch/executorch) is PyTorch's runtime for phones and other edge devices, and its Vulkan backend runs models on the GPU. I introduced the backend's cooperative-matrix path, which reaches the GPU's matrix-multiply hardware through the `VK_KHR_cooperative_matrix` extension. Its main use is prefill, the stage where an LLM reads the prompt.

## Merged work

- **May 2026, the first path** ([#19009](https://github.com/pytorch/executorch/pull/19009)): floating-point linear and matmul layers can use cooperative matrices on GPUs that support them. Anything else keeps the existing kernels.
- **July 2026, quantized linear** ([#19892](https://github.com/pytorch/executorch/pull/19892)): the path covers layers with 4-bit and 8-bit weights. A maintainer merged my change as [#21069](https://github.com/pytorch/executorch/pull/21069).
- **November 2026, Intel Xe2 and NVIDIA** ([#24000](https://github.com/pytorch/executorch/pull/24000)): 4-bit linear kernels shaped for each GPU family. The backend selects them from what the driver reports, not from the device name. The pull request has the measurements.

Work in review is in [my open pull requests](https://github.com/pytorch/executorch/pulls?q=is%3Apr+is%3Aopen+author%3Axuyanwen2012).

## Poster

["Day-1 Cooperative Matrix Support in ExecuTorch: Accelerating On-Device Inference on Mobile GPUs"](https://events.linuxfoundation.org/pytorch-conference-north-america/program/schedule-posters/?id=1294854), with Pavan Kumar Lanka and Sicheng Stephen Jia. PyTorch Conference North America, October 2026.
