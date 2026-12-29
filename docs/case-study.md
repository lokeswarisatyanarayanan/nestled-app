# Nestled case study

A house app for two. I designed and built it for my husband and me.

| | |
| --- | --- |
| My part | Product, UX, UI and the app itself |
| Users | Two people in one house |
| First version | August 2025, a grocery list |
| Redesign | December 2026 |
| Tools | Claude Design, Claude Code, Expo, Firebase |

The pictures here are design screens with sample names. A few rows in them, like Online orders and
Probably due, are designed but not built yet.

## The problem

The first version was only a grocery list. A house needs more than that: what is running out at
home, who paid for what, and small messages that are not worth a phone call. I wanted those in one
place, quick enough to use while standing in the kitchen.

## Four versions of Home

![Four versions of the Home screen](case-study/home-versions.jpg)

1. Too much. Small text, two chrome buttons with no labels, and a note I could not read on the tape.
2. Easier to read. Bigger text, a plain font on the tape, and Write a note at the top because I kept
   looking for it.
3. Too loud. I wanted the app to have more character, so the headings got heavy. They fought with
   everything else, and Money fell off the bottom of the screen.
4. Now. Lighter type, the same colours, and three groups: last note, shopping, money.

## What I found by using it

### Adding something did not feel like adding

I added an item from Home and nothing seemed to move. The suggestions also opened under the field,
behind the keyboard.

Now the field opens its own page with the keyboard up. You can add several things in a row, each
with Undo. Back on Home, the list shows the newest two.

![Adding to the list, before and after](case-study/adding.jpg)

### The kitchen had fourteen buttons for seven things

Every row had Low and Out, even when nothing was wrong. The page was also behind a button, so it was
easy to forget.

Now it sits next to the list. What is running out comes first, and each row has one label. Tapping
it goes from Fine to Low to Out. Rows stay where they are while you tap, so the next tap does not
land on the wrong thing.

![The kitchen, before and after](case-study/kitchen.jpg)

### Most of the app did not react

The dial and the cassette felt good to press. Rows, tabs and small buttons did nothing. Now every
press moves, and most have a buzz or a sound. Both can be turned off.

### Unpaid money vanished on the first of the month

This one came from reading the code, not from the screen. The balance only counted the current
month, so anything unpaid would have disappeared when the month changed. It now counts everything
since the last time we settled, and either person can start settling.

## Bills from a picture

Typing every bill is the kind of job people stop doing. So a bill can start from a screenshot of a
grocery app or a photo of a paper receipt.

The text is read on the phone and the picture is deleted straight after. Reading can go wrong, so
nothing is saved until you have checked it.

![Adding a bill from a picture](case-study/receipt.jpg)

## Rules I worked from

I used Nielsen Norman Group's heuristics, Apple's Human Interface Guidelines and WCAG. These
changed the design the most:

| Rule | What changed |
| --- | --- |
| Group related things | Flat lists became titled sections |
| Keep places visible | Kitchen moved next to the list, and the tabs stay on every main page |
| Show the state, do not make people remember it | Each kitchen row says Fine, Low or Out |
| Let people back out | Cancel puts your changes back |
| Easy to press and read | Buttons are at least 44 by 44, and text contrast is at least 4.5 to 1 |

The [full list](../design/system/usability-rules.jpg) has what was broken and what it does now.

## The look

Paper, ink and one dark red. The cassette and the payphone come from Eternal Sunshine of the
Spotless Mind and from old objects I had saved. When they got in the way of reading, reading won.
That is why the tape on Home is small now.

The [design system](../design/system) has the type, colours, buttons, motion and sounds.

## How I worked with AI

Claude drew the screens and wrote most of the code. I decided what the app should do, used it, said
what was wrong and threw versions away. Versions 1 to 3 are here because I rejected them.

## What is left

- Test it properly. So far the problems came from me using it. The next step is five small jobs on
  the second phone, with no help from me.
- Regular buys: suggest milk before it runs out.
- A monthly limit on online orders, so we go out and buy things more often.
