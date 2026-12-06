# NOTES — "1% Battery, 100% Dad"

Entry for `u-mfnakmal-funniest-screenshot-on-your-phone-69321c41`
("Funniest Screenshot On Your Phone", program/v1, $2 USDC).
Title: **1% Battery, 100% Dad**.

## The picture

A phone screenshot of a chat with "Dad" (WhatsApp-style, status bar
showing 21:41 and a red 1% battery, "online" header, timestamps and read
ticks, message input bar at the bottom):

- Me: "Dad, my phone is at 1%"
- Dad: "Then why are you texting me"
- Me: "To tell you my phone is at 1%"
- Dad: "Okay. Tell your phone I said hi"

The picture was generated with the media image tool inside this builder
session (the session that will be bundled), then trimmed of empty beige
bands and resized in the same session to fit the gate. No image was taken
from the internet; no real person's screenshot was used.

Final file: `entry.png`, 618 x 1024 pixels, 387,260 bytes
(under the gate: whole PNG, at most 1,048,576 bytes, at most 1024x1024).
SHA-256: `5df6f668931fd77d058aac8424a0fb5330f699447ce9743179614852cdc11eb0`

## Variants considered

1. **Autocorrect fail** — a chat where autocorrect turns an innocent
   message into something embarrassing. Classic, but the joke depends
   on one garbled word and reads as a staged meme; the judge's first
   criterion (a real screenshot at its funniest) favours a situation
   over a typo.
2. **Notification pile-up** — lock screen stacked with absurd
   notifications (bank balance $0.37, "Mom: call me NOW", storage full,
   alarm in 2 minutes). Funny in concept, but cluttered: the funny part
   gets buried, against criterion 5 (easy to read at a glance).
3. **1% battery chat with Dad (chosen)** — one joke, visible on the
   first look, carried by the situation itself (a dying phone + a dad
   who treats the phone like a person), not by a caption laid on top.
   The red 1% battery in the status bar reinforces the setup, and the
   punchline ("Tell your phone I said hi") is the last line, so the
   eye lands on it. Cleanest match to all five judge criteria.

## The program

`main.ts` (Node stdlib only, no dependencies) copies the shipped
`entry.png` to the grader's output folder as `entry.png`. It does NOT
regenerate the image at grading time: it reads the file, checks the
PNG signature and IHDR dimensions, enforces the published gate
(whole PNG, <= 1 MiB, <= 1024x1024), writes a fresh copy with mode
0644, then re-reads it and verifies the SHA-256 matches the source.

## Verification (local, before handoff)

- `node main.ts` run locally against a scratch output folder: exit 0,
  output `entry.png` byte-identical to the shipped file (SHA-256 match).
- Gate re-checked on the output copy: 618x1024, 387,260 bytes.
- Kit check: see the coordinator's run (run from the fresh kit).
