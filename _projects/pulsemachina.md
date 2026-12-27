---
title: PulseMachina vibration sensor
section: predictive-maintenance
order: 2
tools: STM32, ADXL1002, Bluetooth LE
animation: senior
popup_picture: pulsemachina-diagram.webp
popup_picture_text: "Block diagram: a sensor node on the motor, a host station with alarms and trends, and the machine learning work behind them"
wide: true
when: 2026 to 2027, senior design
result: "In progress: the system is mapped out, the board comes next"
made_with: STM32L4R9, ADXL1002, Bluetooth LE
---
A small box that bolts onto a motor, learns what healthy vibration feels like, and speaks up when that changes.

- An accelerometer on the motor housing listens along one axis.
- Every second, an autoencoder on the board itself scores how unusual the last second was.
- Scores and alarms go to a host station over Bluetooth. If the link drops, a microSD card keeps up to eight hours.
