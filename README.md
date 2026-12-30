# Law Bridge Zambia website

A website for Law Bridge Zambia, a student-led group in Lusaka that connects law students with practising lawyers and helps the community learn about the law. I was the group's volunteer web developer and graphic designer from May 2023 to January 2024.

**See it: https://law-bridge-chikoma.vercel.app**

![The home page with its bridge drawing](docs/screenshot.png)

This is a portfolio copy, redesigned in December 2026. It is not the group's official website, and the page says so.

## What changed from my first version

| Before | Now |
| --- | --- |
| 28 MB, with the same video stored twice | Under 200 KB |
| The form said “Thank you” but sent nothing | The form checks each answer and writes a message to copy |
| Black text on a dark video, icons from three outside services | Readable text, one drawing, nothing loaded from other sites |
| Photos of members, stock photos and a private email address | Removed |

## How the code is arranged

| File | What it does |
| --- | --- |
| [`index.html`](index.html) | The page and its words |
| [`src/message.js`](src/message.js) | Checks the form and writes the message |
| [`src/app.js`](src/app.js) | Connects the form to the page |
| [`test/message.test.js`](test/message.test.js) | 5 tests |

Plain HTML, CSS and JavaScript, with no packages to install.

## Run it

```bash
npm start      # then open http://localhost:8000 (uses Python's built-in server)
npm test       # needs Node 22 or newer
```

## Limits

There is no server, so messages are copied by hand. An earlier version of this file described a PHP and MySQL staff area. That code was never in this repository, so I took the description out.

## How it was built

The redesign was made in December 2026 with help from Claude, an AI assistant.
