---
title: LoRa GPS Tracker
section: hardware
order: 3
tools: KiCad, FreeRTOS, C++
picture: tracker.webp
picture_text: Circuit board layout with red traces on dark blue
popup_picture: tracker-large.webp
popup_picture_text: The full circuit board layout
when: Fall 2025, Applied Embedded Systems
result: Custom board running FreeRTOS firmware
made_with: KiCad, FreeRTOS, Raspberry Pi Pico 2, LoRa, C++
---
This was a complete software and hardware project. It uses FreeRTOS to receive and transmit signals while keeping power consumption low. I selected the hardware components on DigiKey, and did the schematic and routing in KiCad.

- Iterated from superloop to interrupts to FreeRTOS for firmware
- Dual-source power path management (USB-C/LiPo) with LDO regulation and a buck converter for the battery
- Integrated a Raspberry Pi Pico 2, USB-C, GPS, and LoRa on the board over UART, I2C, and SPI
