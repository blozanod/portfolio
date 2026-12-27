---
title: A JEPA world model for driving
section: computer-vision
order: 3
tools: PyTorch, V-JEPA 2.1, transformers
animation: jepa
beside: The newest one looks ahead instead. A world model watches a few moments of driving, is told what the driver does next, and predicts the four seconds that follow. I gave mine one token whose only job is the distance to the car in front, so you can read its guess and check it.
when: 2026, graduate computer vision with Adam Czajka. Paper in preparation
result: The lead token makes it react 2.4 times as strongly at four seconds, though still less than physics says it should
made_with: PyTorch, V-JEPA 2.1, transformers, OpenScene driving data
---
Shown a few moments of driving and told what the driver does next, it predicts the following four seconds.

- It predicts in its own internal picture of the scene, not in video frames.
- One token, the lead token, has a single job: say how far away the car ahead will be.
- The test: replay the same scene, but brake. Does the gap to the car ahead open the way physics says?
