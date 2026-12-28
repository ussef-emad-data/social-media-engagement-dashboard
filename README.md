# Social Media Engagement Dashboard

A Python analysis of 12,000 social media posts, with an interactive dashboard that runs in the browser. University team project. I built it end to end.

![Dashboard](screenshots/dashboard.jpg)

The dataset is machine-generated, so the numbers show how the analysis works. They say nothing about the real platforms.

## What I did

- Removed 1,720 duplicate rows, which left 10,280 posts.
- Cleaned the post text and added hour, text length and word count.
- Split posts into high and low engagement at the median engagement rate.
- Checked which columns move with engagement, ran a t-test and reduced ten features with PCA.
- Built the dashboard with JavaScript and Plotly, with filters for platform and engagement level.

## What the data shows

- Average engagement is close across the five platforms, from 0.263 on Twitter to 0.295 on YouTube.
- Post length has almost no relation to engagement.
- High-engagement posts had fewer impressions on average (about 28,700 against 71,100). That is partly expected, because a rate falls when impressions rise.
- PCA needs 8 of the 10 components to keep 90% of the variance, so the features overlap very little.

## Run it

The dashboard loads a JSON file, so it needs a local server:

```
python -m http.server
```

Then open http://localhost:8000.

To run the notebook, put `Social Media Engagement.csv` next to it. The raw file is not included here. You need pandas, seaborn, scikit-learn and scipy.

## Files

- `social_media_engagement.ipynb`: cleaning, analysis, t-test and PCA
- `index.html`, `css/`, `js/`: the dashboard
- `data/`: the processed data the dashboard reads

Ussef Emad Hamdy, Computer Science (Data Science), Helwan National University
