---
title: Rubik's Cube Solver
section: hardware
order: 1
tools: TSMC 180nm, SystemVerilog, Cadence
animation: rubik
when: Fall 2026, Digital Integrated Circuits
result: Taped out for fabrication in Spring 2027
made_with: TSMC 180nm, SystemVerilog, Cadence Flowtool, Xcelium, Genus, Innovus, Modus, Voltus, Tempus
---
In a team of 3, I proposed, designed, and synthesized a chip that receives a shuffled Rubik's cube, verifies it, solves it (Old Pochmann), and streams the output moves. It's written in SystemVerilog, and I used Cadence Flowtool, Xcelium, Genus, and Innovus in TSMC 180nm technology.

- Performed ATPG and ensured fault coverage using Modus
- Performed power and timing analysis using Voltus and Tempus
- Passed Design for Manufacturability and tapeout checks
