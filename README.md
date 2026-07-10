# Big Deadline Chrome Cover

Big Deadline Chrome Cover replaces Chrome's New Tab page with a cinematic countdown to any date you care about: a glowing day counter over a slowly drifting aurora, with glass hours/minutes/seconds cards that tick digit by digit.

It ships with a default countdown to January 29, 2028, but the title, date, labels, and colors are all meant to be edited. Animations respect your system's reduced-motion setting.

## Customize

Open `config.js` and edit the values in `DEADLINE_COVER_CONFIG`:

```js
window.DEADLINE_COVER_CONFIG = {
  headline: "days to figure it out",
  deadline: "2028-01-29T00:00:00",
  finishedLabel: "the deadline is here",
  labels: {
    days: "days",
    hours: "hours",
    minutes: "minutes",
    seconds: "seconds"
  },
  palette: {
    background: "#050b0a",
    headline: "#eef7f2",
    countdown: "#f2fbf6",
    secondary: "#7f948c",
    timerSurface: "rgba(148, 210, 189, 0.06)",
    accentA: "#7bf1c4",
    accentB: "#59d6e6"
  }
};
```

Use the `deadline` format `YYYY-MM-DDT00:00:00` for a local-time countdown.

The date shown on the page is formatted automatically from `deadline` in your locale. To display custom wording instead, add a `dateLabel: "..."` field.

`accentA` and `accentB` drive the day counter's gradient, the aurora glow, and the date pill — change those two to re-theme the whole page in one move.

## Install locally

1. Open Chrome and go to `chrome://extensions`.
2. Turn on **Developer mode** in the top-right corner.
3. Click **Load unpacked**.
4. Select this folder: `/Users/agasthyakrishna/Documents/Chrome Extension`.

If you want to see it whenever Chrome opens, set Chrome's startup behavior to open the New Tab page:

1. Open `chrome://settings/onStartup`.
2. Choose **Open the New Tab page**.
