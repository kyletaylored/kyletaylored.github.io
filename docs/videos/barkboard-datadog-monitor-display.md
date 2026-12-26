# Video: the screen that froze but kept working

**Post:** [`barkboard-datadog-monitor-display.md`](../../src/content/articles/barkboard-datadog-monitor-display.md), planned for January 19, 2027
**Story:** BarkBoard's screen locked up while the network kept running, and scrolling text turned out to be the cause.
**Work related:** Yes. Say "I work at Datadog" in the video and put it first in the caption.
**Before filming:** Connect the board to a demo Datadog account, so no real alerts, names or customers show up.

## Script

About 85 seconds. Change any words you wouldn't say.

| Time | Say | Show | Text on screen |
|---|---|---|---|
| 0 to 4s | This screen was completely frozen, but it was still talking to the internet. | Finger tapping the screen, close up | Frozen, but still working? |
| 4 to 13s | So this is BarkBoard. It sits on my desk and shows me my Datadog monitors. I work at Datadog, but this one's just a personal project for fun. | Board on the desk, then swiping through pages | I work at Datadog. This is a personal project. |
| 13 to 26s | It runs on a board that costs about ten bucks, and the part that draws the screen gets 64 kilobytes of memory. That's it. One photo on your phone is way bigger than that. | Back of the board, then a phone photo next to it | 64 KB for the whole screen |
| 26 to 42s | Every now and then I'd switch pages and the whole thing would lock up. It didn't crash, it didn't reboot, and there was no error. But in the logs, it was still pulling in data the whole time. | Switching pages, then the serial log scrolling on a laptop | No crash. No reboot. No error. |
| 42 to 58s | Turns out, this chip has two cores. One does the network, and the other one draws the screen. The screen side ran out of memory, got stuck in a loop, and nothing was set up to tell me. | Two sticky notes, "network" and "screen", then cross out "screen" | Core 0: network. Core 1: screen. |
| 58 to 74s | And what pushed it over? Scrolling text. Long titles would slide across the screen, and every one of them took a little more memory. I took the scrolling out, and it stopped freezing. | Monitor list with cut-off titles, tapping around happily | It was the scrolling text |
| 74 to 85s | You can try it in your browser without buying anything. So what would you put on a screen like this? | The live demo in a browser, then back to the board | What would you put on it? |

The freeze is fixed now, so the opening shot is a re-creation. Tap an area that doesn't do anything, and don't claim it's the original footage if someone asks.

## Other hooks to film

1. My desk gadget kept freezing, and scrolling text was the reason.
2. This whole screen runs on 64 kilobytes of memory. Then I added scrolling text.

## Shots to get

- [ ] Board on your desk, wide
- [ ] Close-up of a finger tapping the screen
- [ ] Swiping through all six pages
- [ ] Tapping a monitor to open its chart
- [ ] Back of the board
- [ ] Laptop with the serial log scrolling (`make monitor`), with nothing private in it
- [ ] Sticky notes for the two cores
- [ ] Live demo in the browser
- [ ] Flashing a board from the browser (for the long version, and it's a good second short)
- [ ] One photo of the board for the post

## Captions

**YouTube Shorts title:** My ESP32 screen froze but the Wi-Fi kept working

**TikTok:** I work at Datadog, and this is a personal project. ESP32 screen freezing with no error? Here's what mine turned out to be. #esp32 #cheapyellowdisplay #lvgl #maker #sideproject

**Instagram:** I work at Datadog, and this is a personal project. What would you put on a tiny desk screen? This one shows my monitors, and it had a pretty weird bug. Link to the build is in my bio. #esp32 #maker #electronics #sideproject

**Facebook:** (same video, link in the first comment)

> I work at Datadog, and this is a personal project I built for fun. It's a little screen that sits on my desk and shows my monitors. The idea came from someone who did the same thing for PagerDuty. Mine had a pretty weird bug where the screen would freeze but the Wi-Fi kept going, and it took a while to work out why.

**Threads:** (with a photo)

> I work at Datadog, and I made a little desk screen for my monitors as a personal project. I looked at a bunch of other ESP32 web flashers first, and wanted mine to look less technical so everyday people might actually try it.
>
> If you've got one of those cheap yellow display boards, what did you put on it?

**X:** (with the video, link in a reply)

> I work at Datadog, and I put my monitors on a tiny desk screen for fun. It kept freezing with no error, and the Wi-Fi never stopped working.
>
> It was the scrolling text.

**LinkedIn:** (with a photo or the video)

> I work at Datadog, and I built a little desk display for my monitors as a personal project.
>
> The best bug was the screen freezing while the network kept working. No crash, no reboot, no error. The chip has two cores, and the one drawing the screen had run out of memory and got stuck in a loop. Nothing was set up to tell me.
>
> The cause was scrolling text. I took it out, and it stopped freezing.
>
> I used AI for a lot of the build. It was great at iterating over errors, but a human still had to be in the loop to flash the board and see what it did.
>
> The full write-up is on my site.

## Long version

Worth doing for this one, about 7 minutes. Film the short first.

1. **0:00 BarkBoard running:** swipe around, open a chart
2. **0:30 Where it came from:** Skelly Hunt, the CYD boards, and the PagerDuty version. Say you work at Datadog.
3. **1:15 How little you have to work with:** 320KB total, 64KB for the screen
4. **2:00 The freeze:** the clue in the log, two cores, `Out of memory`, scrolling text
5. **4:00 Flashing it from the browser:** do a whole one on camera
6. **5:30 What the AI was good at,** and where you had to step in
7. **6:30 What's next,** and ask what people have put on theirs
