---
title: JEPA Driving World Model
section: computer-vision
order: 3
tools: PyTorch, V-JEPA 2.1, DriveStudio
animation: jepa
beside: I'm currently working on predicting future states using a world model. I test counterfactuals to see how the model reacts to non-expert driving, and measure it using interpretable learned tokens that predict the distance and relative velocity between the ego and lead cars.
when: 2026, Graduate Computer Vision with Adam Czajka. Manuscript in preparation
result: The lead token and registers make the model react 2.4 times as strongly under counterfactuals. Synthetic clips aim to push it further to close the gap to the real physical response
made_with: PyTorch, V-JEPA 2.1, OpenScene, DriveStudio
---
JEPA models, though very promising for robotics, are uninterpretable because they operate in latent space. I added a lead distance predictor to directly interpret whether the model is learning a physics-adjacent quantity (if it can predict the distance between ego and lead correctly, it should be learning some Newtonian kinematics). However, its response failed on counterfactual, non-expert driving.

- Trained an autoregressive transformer for rollout and distance predictions
- Added lead and register tokens to increase rollout prediction quality
- Using DriveStudio to generate synthetic counterfactual clips
