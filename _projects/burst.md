---
title: Burst super-resolution
section: computer-vision
order: 2
tools: PyTorch, Mamba, DCNv4
animation: burst
when: 2026, Stevenson Lab. Paper in preparation with Robert Stevenson
result: 43.66 dB on SyntheticBurst, on par with BSRT-L at about a quarter of the computation
made_with: PyTorch, Mamba, DCNv4, Purdue's Anvil supercomputer
credit: "Photo: [Main Building](https://commons.wikimedia.org/wiki/File:Main_Building_at_the_University_of_Notre_Dame.jpg) by Matthew Rice, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped, made noisy and rebuilt here. These versions carry the same license."
---
Takes 14 small, noisy raw frames and merges them into one photo at eight times the size.

- Lines the frames up first, because a hand never holds a camera still.
- Then combines what each frame saw that the others missed.
- Every path in the network has one job, so the training logs show which ones earn their keep.
- The Golden Dome above is my network's real output, from 14 simulated noisy frames.
