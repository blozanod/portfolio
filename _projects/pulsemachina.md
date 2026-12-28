---
title: PulseMachina Anomaly Detector
section: predictive-maintenance
order: 2
tools: STM32, ADXL1002, KiCad, C++
animation: senior
popup_picture: pulsemachina-diagram.webp
popup_picture_text: "Block diagram: a sensor node on the motor, a host station with alarms and trends, and the machine learning work behind them"
wide: true
when: 2026-2027, senior design
result: "In progress: system is mapped out, board in development"
made_with: STM32L4R9, ADXL1002, Bluetooth LE, KiCad, C++
---
I'm developing a sensor system that bolts onto a motor. It reads and logs vibration signals, captures RMS and an FFT, and uses an autoencoder to differentiate between healthy and anomalous behavior.

- Sensor with an ADXL1002 accelerometer mounted to the motor
- Onboard autoencoder processes indicators and raw signal for anomaly prediction
- Host station receives signal and motor state over Bluetooth LE, and outputs a dashboard for operator access
