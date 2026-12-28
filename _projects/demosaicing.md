---
title: Learned Image Demosaicing
section: computer-vision
order: 2
tools: PyTorch, OpenCV, DIV2K
animation: demosaic
when: Fall 2025, Stevenson Lab
result: 41.45 dB PSNR on Kodak dataset, 12.33 dB better than OpenCV's standard method
made_with: PyTorch, OpenCV
credit: "Mosaic above is drawn larger than life for rendering purposes. The penguin output is generated using RCAN."
code: https://github.com/blozanod/ml-image-demosaicing
---
This is where I learned how to design and train ML models. I degraded DIV2K images with a Bayer mosaic, then augmented and cropped them.

- Trained a custom U-Net over 10 versions for a PSNR of 38.04 dB
- Tested L1 + Perceptual Loss Functions (VGG-19, Sobel Filters)
- Tested RCAN to push PSNR to 41.45 dB
