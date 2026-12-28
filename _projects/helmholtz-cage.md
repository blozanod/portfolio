---
title: IrishSat GOAT Lab Helmholtz Cage
section: hardware
order: 4
tools: C++, Arduino, Raspberry Pi
picture: cage.webp
picture_text: A cube-shaped frame wound with copper wire, with a sensor on a small tripod inside
popup_picture: helmholtz-poster.webp
popup_picture_text: "GOAT Lab poster: how the Helmholtz cage works, with photos of the cage, its driver and magnetometer boards, and plots of the canceled field"
wide: true
when: 2024-2025
result: Control system outputs desired magnetic fields to ±0.1 µT accuracy using a Low Earth Orbit simulator
made_with: RPi 5, Arduino Uno R4, Arduino Nano, UART, Bluetooth, I2C, Python, C++, MATLAB
---
This is an IrishSat project to cancel Earth's magnetic field and simulate orbital magnetic fields. We iterated from breadboard to PCB, and I developed the communication between an Arduino Nano, Uno R4, and Raspberry Pi 5.

- Arduino Nano reads a calibrated magnetometer and sends data over Bluetooth to the Pi 5
- Pi 5 runs the PID feedback loop and sends target commands to the Uno R4
- Uno R4 generates real-time PWM signals for H-bridge control of the cage without OS overhead
