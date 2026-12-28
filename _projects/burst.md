---
title: AtomicBSR (Burst Super-Resolution)
section: computer-vision
order: 1
tools: PyTorch, DCNv4, Lucas-Kanade
animation: burst
when: 2026, Stevenson Lab. Manuscript in preparation with Robert Stevenson
result: 43.66 dB PSNR on SyntheticBurst with 199.6 GFLOPs (6.54M parameters). On par with BSRT-L (43.62 dB PSNR, 774 GFLOPs, SOTA open-weight) at a quarter of the compute
made_with: PyTorch, Notre Dame CRC, Purdue Anvil (AI, GPU)
credit: "Photo: [Main Building](https://commons.wikimedia.org/wiki/File:Main_Building_at_the_University_of_Notre_Dame.jpg) by Matthew Rice, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Cropped, made noisy and rebuilt here. These versions carry the same license."
---
I developed AtomicBSR, a fully custom burst super-resolution model. It takes 14 small, noisy raw frames, and fuses and upscales them into a photo four times the resolution.

- Splits compute between the keyframe and burst for FLOP efficiency
- Uses a classical prior (Lucas-Kanade) and a learned corrector (pyramidal DCNv4) to align the burst
- Uses operator-matched paths to fuse images together (consensus, innovation, back-projection)
- Trained and tested on SyntheticBurst (NTIRE21). The Golden Dome above is the network's real output from degraded frames
