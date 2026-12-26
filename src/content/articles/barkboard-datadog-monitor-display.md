---
title: "BarkBoard, a Datadog monitor display that sits on my desk"
description: "I put my Datadog monitors on a cheap ESP32 touchscreen. Then the screen froze while everything behind it kept working."
pubDate: 2027-01-19
category: "Web Development"
tags: ["esp32", "datadog", "hardware", "web serial", "side projects"]
draft: true
---

While I was working on [Skelly Hunt](/projects/skelly-hunt), I was working with a little ESP32 board called the CYD. That stands for Cheap Yellow Display, which is a pretty accurate name. It's a microcontroller with Wi-Fi and a 2.8" touchscreen already attached, so you can skip the wiring and go straight to putting things on a screen.

I was looking up ideas for reporting data on them when I stumbled across [pagerduty-cyd](https://github.com/justynroberts/pagerduty-cyd), which puts PagerDuty on the same board. I work at Datadog, so you can probably see where this is going.

[BarkBoard](https://github.com/kyletaylored/barkboard) is the Datadog version, with a different design. It shows which monitors are alerting, open incidents, who's on call, and how your SLOs are doing (basically, how much failure you've got left before you've broken your promise). Tap a monitor and you get a live chart. You can mute it from there, or start a Bits investigation, which is Datadog's AI going off to look for the cause. I wanted to try out some of those newer Bits APIs, so this was a good excuse.

It's a personal project that I made for fun, so don't expect a support line.

`[KYLE: photo or short video of it running on your desk goes here]`

`[KYLE: before this publishes, confirm your employer is fine with the post, the name, the Bits artwork, and the line near the end about giving some to customers]`

## You don't get much to work with

If you're new to microcontrollers, you don't realize how little memory and processing power you have. This board has about 320KB of memory in total. I gave the part that draws the screen 64KB of it, and that has to cover every page, every row in every list, and every animation.

So you end up learning about a bunch of things you never have to think about on the web: which of the two cores is doing what, how much memory each task gets, how to draw to a screen without stalling everything else, what Wi-Fi and Bluetooth cost you just by being on, and where to store things so they survive a reboot.

And when you get it wrong, it doesn't always tell you.

## The screen froze, but it was still working

Every now and then, I'd switch to the SLO or On-Call page and the whole screen would lock up. Touch stopped responding. It didn't crash and it didn't reboot. But when I looked at the serial log (the text the board sends back over USB), it was still happily calling the Datadog API like nothing was wrong.

That was the clue. The ESP32 has two cores, and BarkBoard uses one for the network and the other for the screen. The network side was fine. The screen side was stuck.

I use a library called LVGL to draw everything. When it runs out of its 64KB, the default behavior is to sit in an endless loop so it doesn't corrupt anything. Which is fair, except LVGL's logging is off by default, and the watchdog (the thing that reboots a stuck board) was only watching the other core. So it froze and nothing was around to notice.

I turned on LVGL's logging, and there it was right before the freeze: `Out of memory`.

What pushed it over was scrolling text. Long titles slid across their row so you could read the whole thing, and each one needed a little extra memory. Multiply that by every row on six pages and it was just enough. I took the scrolling out and cut long titles short, and that fixed it.

There's a version of the UI that runs on a computer for testing, and it never would have caught this one, because it gets a much bigger pool of memory. You need the actual board.

## A couple of smaller ones

**The filter that returned nothing.** To save memory, you can tell the JSON library to only keep the fields you need while it reads a response. For a few deeply nested responses, it kept nothing at all. There was no error, it just looked like there was no data. I turned the filter off for those and moved on.

**The em dash.** The board only has a small set of characters it can draw, and one label had an em dash in it, which wasn't in the set. Every time that label redrew, it logged a warning, dozens of times a second.

`[KYLE: you told me you never use em dashes. Was this one the LLM? If so, there's a joke here and it should be yours.]`

There are more of these in the [build log](https://github.com/kyletaylored/barkboard/blob/main/docs/CHALLENGES.md) if you like reading about other people's problems.

## Flashing it from the browser

This was my first time working with Web Serial, which lets a web page talk to a device over USB. I looked at how other ESP projects do their web flashers for inspiration, and tried to make the experience a bit nicer on top.

So you don't need to install anything to try it:

1. Plug the board in with a USB cable.
2. Open the [flasher](https://kyletaylored.com/barkboard/flash/) in Chrome or Edge.
3. Pick a version, connect, and flash it. It takes about two minutes.
4. Join the Wi-Fi network the board creates, and point it at your own.
5. Open the address on the screen and paste in your Datadog keys.

If you don't have a board, there's a [live demo](https://kyletaylored.com/barkboard/flash/#demo) on the same page. It's the same UI code compiled to run in your browser, with made-up data.

`[KYLE: what did you change or add in the flasher that the others didn't have? One or two sentences.]`

## How much of this was AI?

Most of the code was written with an LLM. It was great at iterating over errors.

But it's a physical device, so there's still a human in the loop. Somebody has to flash the board, tap the screen, and see that it's frozen. The agent can't tell that nothing is happening on a screen it can't see.

## What's next

It's not widely used, and that's fine. I gave a few away to customers I work with, and they found it pretty entertaining.

I was also inspired by the Claude desktop buddy, so I may make another version that's closer to that.

If you've got one of these boards sitting in a drawer, [give it a whirl](https://kyletaylored.com/barkboard). And if you've put something fun on one, I'd love to see it!
