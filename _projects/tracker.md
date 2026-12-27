---
title: LoRa GPS tracker
section: hardware
order: 3
tools: KiCad, FreeRTOS, LoRa
picture: tracker.webp
picture_text: Circuit board layout with red traces on dark blue
popup_picture: tracker-large.webp
popup_picture_text: The full circuit board layout
when: Fall 2025, embedded systems
result: Custom board running FreeRTOS firmware
made_with: KiCad, FreeRTOS, Raspberry Pi Pico 2
---
A battery-powered board that reports its position over long-range radio.

- Custom KiCad board around a Raspberry Pi Pico 2, with USB-C and LiPo power management.
- Firmware rebuilt from a simple loop into layered FreeRTOS tasks.
