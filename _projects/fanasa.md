---
title: Predictive maintenance at Fanasa
section: predictive-maintenance
order: 1
tools: PyTorch, Chronos-2, LightGBM, sktime
animation: fanasa
when: Summer 2026, internship in Monterrey
result: How much they help grows with the size of the fleet and the quality of the labels
made_with: PyTorch, Chronos-2, MOMENT, TimesFM, Moirai-2, TTM, LightGBM, sktime
code: https://github.com/blozanod/TSFM-pdm-benchmark
---
When will this machine fail? The number to watch is RUL, remaining useful life. I tested whether big pretrained models predict it better than small ones built for the job.

- Five foundation models against gradient boosting, MiniRocket and an LSTM, on 15 public datasets.
- Used a language model to turn old maintenance notes into training data, and built a Power Apps system so new ones arrive ready to use.
- Wrote the 12-month plan for which sensors to install first.
