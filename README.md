# Big Deadline Chrome Cover

Big Deadline Chrome Cover replaces Chrome's New Tab page with a clean countdown to any date you care about.

It ships with a default countdown to January 29, 2028, but the title, date, labels, and colors are all meant to be edited.

## Customize

Open `config.js` and edit the values in `DEADLINE_COVER_CONFIG`:

```js
window.DEADLINE_COVER_CONFIG = {
  headline: "days to figure it out",
  deadline: "2028-01-29T00:00:00",
  dateLabel: "January 29, 2028",
  finishedLabel: "the deadline is here",
  labels: {
    days: "days",
    hours: "hours",
    minutes: "minutes",
    seconds: "seconds"
  },
  palette: {
    background: "#f4fff8",
    headline: "#000f08",
    countdown: "#1c3738",
    secondary: "#4d4847",
    timerSurface: "rgba(139, 170, 173, 0.14)"
  }
};
```

Use the `deadline` format `YYYY-MM-DDT00:00:00` for a local-time countdown.

## Install locally

1. Open Chrome and go to `chrome://extensions`.
2. Turn on **Developer mode** in the top-right corner.
3. Click **Load unpacked**.
4. Select this folder: `/Users/agasthyakrishna/Documents/Chrome Extension`.

If you want to see it whenever Chrome opens, set Chrome's startup behavior to open the New Tab page:

1. Open `chrome://settings/onStartup`.
2. Choose **Open the New Tab page**.
