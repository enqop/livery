# Principles

## The hold

Take the letters q, o and p. Keep the two stems and the circle between them. That is the mark, and it is also how every interface built with Enqop UI says "this one": the current thing is a block of colour, held between two stems.

You see it on the open tab, the page you are on, the chosen row, the step you have reached, the end of a meter and the spinner. It is always the same sign with the same meaning, so people learn it once.

Each theme draws it in its own way. Dusk holds a pill between two short stems. Relay makes the stems thinner. What stays is that something is held.

## The signal colour means now

Every theme has one colour that is louder than the rest. It marks what is current, selected or live. It is never decoration, never a heading and never the fifth line in a chart.

A page where three things are yellow has three things that are happening. A page where everything is yellow says nothing.

The main action has its own colour, `primary`. Use `<Button variant="signal">` only for a button that starts something live, such as a run or a recording.

## Say it in words first

- A button is a verb and its object: "Delete project", not "OK".
- An error says what is wrong and how to fix it: "We can't find a DNS record for this domain. Add the CNAME first."
- An empty list says what belongs there and how to get the first one.
- A question before something final names the thing and what is lost with it.
- Write like a colleague who is standing next to the reader. Short words, whole sentences, no exclamation marks.

## Space before lines, lines before boxes

Group things with space first. Add a line when space isn't enough. Use a card when several subjects share a page and each needs its own edges. Never put a card in a card.

## One main thing per view

One `h1`. One `default` button. One thing in the signal colour, or a few when a few things really are live. When two things compete, decide.

## Motion explains

Something moves because it came from somewhere or went somewhere: the hold slides from the old tab to the new one, a sheet comes from its edge, a pressed button gives way. Nothing moves to decorate. With reduced motion switched on, everything arrives at once.

## Nobody is left out

Every control works with a keyboard and has a name. Colour is never the only sign. Text reaches 4.5:1 and edges 3:1, in every theme, in light and in dark, and `enqop-ui check` fails when a theme doesn't. Chart colours stay apart for people with red or green colour blindness.
