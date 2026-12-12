# Clawd Pep Talk

A sticker-sheet theme for the Claude Code desktop app: pixel Clawds cut out with a white border on a dark desk mat, and a speech bubble where one of them says something encouraging. The line changes every twenty minutes, all day.

![Pixel Clawd stickers with stars and hearts on a dark background, and a white speech bubble with a short encouraging line](assets/preview.gif)

> **Unofficial fan theme.** Clawd is Anthropic's mascot. This theme is not made by, endorsed by, or affiliated with Anthropic.

## What it does

- **A new line every twenty minutes.** Seventy-two short, original lines, three an hour, matched to the hour on your own clock: "Coffee in, ideas out." in the morning, "One more push and it clicks." in the afternoon, "Big ideas love late hours." at night.
- **Only encouragement.** Nothing tells you to rest, sleep, eat, or step away.
- **A different Clawd for each part of the day.**

  | Time | Clawd | Greeting |
  | --- | --- | --- |
  | 10 PM to 5 AM | in a nightcap | Late night |
  | 5 AM to 9 AM | with a mug of coffee | Good morning |
  | 9 AM to noon | in a headband | Morning push |
  | Noon to 2 PM | in sunglasses | Midday |
  | 2 PM to 6 PM | with stars in its eyes | Good afternoon |
  | 6 PM to 10 PM | in a party hat | Good evening |

- **Stickers.** Two smaller Clawds, one waving and one holding a heart, with stars and hearts around them. They bob gently, and the stars glint.
- **Where the bubble sits.** Low and a little in from the right edge, so it stays clear of the chat and of the panel the app can open down its right side.

Use dark mode. With Reduce Motion on, the stickers hold still and the lines still change with the clock.

## Install

At the prompt of a Claude Code terminal session:

```
/plugin install clawd-pep-talk --marketplace claudefoliothemes/clawd-pep-talk
```

From a shell:

```
claude plugin install clawd-pep-talk --marketplace claudefoliothemes/clawd-pep-talk
```

In the desktop app, click **+** next to the prompt box, then **Plugins**, **Add marketplace** with `claudefoliothemes/clawd-pep-talk`, then **Add plugin**. Restart the app if the theme does not show straight away.

To remove it:

```
claude plugin uninstall clawd-pep-talk
```

## What is in it

| File | What it does |
| --- | --- |
| `hooks/register.tsx` | Sets the colors and the backdrop, and starts the picture at your local time |
| `hooks/scene.js` | The picture: the stickers, the bubble, and all seventy-two lines |
| `hooks/make-colors.js` | Builds the full color set from a few base colors |

The theme runs no commands and makes no network calls. It is a picture, not a shader, so it costs next to nothing to show.

## More themes

This one stands on its own. The ClaudeFolio collection of original themes is at [claudefolio.com/themes](https://claudefolio.com/themes).

## License

The code is MIT licensed. The license covers the code and this drawing of the stickers; it grants nothing in the Clawd character, which belongs to Anthropic.
