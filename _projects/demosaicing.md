---
title: Learned demosaicing
section: computer-vision
order: 1
tools: PyTorch, OpenCV, RCAN
animation: demosaic
when: 2025, Stevenson Lab
result: 41.45 dB on the Kodak photos, 12.33 dB better than OpenCV
made_with: PyTorch, OpenCV, RCAN, U-Net
code: https://github.com/blozanod/ml-image-demosaicing
---
A camera sensor records one color per pixel. This network works out the other two.

- Trained on 80,000 image pairs cut from DIV2K.
- Eleven versions, from a first U-Net to the final RCAN.
- The mosaic above is drawn larger than life so you can see it. The penguin is the real output of version 11.
