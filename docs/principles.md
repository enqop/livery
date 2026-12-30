# Principles

## The hold

Take the letters q, o and p from Enqop, who makes Livery. Keep the two stems and the circle between them. That is how every interface built with it says "this one": the current thing is held.

You see it on the open tab, the page you are on, the chosen row and the step you have reached. When you choose something else, the hold slides there. It is always the same sign with the same meaning, so people learn it once.

Each theme draws it in its own way. Enqop fills the shape with ink, so nothing on the page is darker. Onyx puts two small lights beside it. Dusk holds a pill between two short stems. What stays is that there is one of it, and that it moves.

## Things have a body

A control looks like something a hand could use. The key of a switch is white and catches light. A button gives way. A row you pick up tilts and throws a longer shadow, and its neighbours make room.

What can be moved has a colour of its own, `grip`. In Enqop it is orange, and it is on the ball of every slider. Nothing else gets it, so people know what to take hold of.

That is also the limit. Text, tables and forms stay flat and quiet. A page has one or two things to play with, and the rest is there to be read.

## The signal colour means now

Every theme has one colour that is louder than the rest. It marks what is current, selected or live. It is never decoration, never a heading and never the fifth line in a chart.

A page where three things are green has three things that are happening. A page where everything is green says nothing.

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

Something moves because it came from somewhere or went somewhere: the hold slides from the old tab to the new one, a sheet comes from its edge, a pressed button gives way. Nothing keeps moving once it has arrived. With reduced motion switched on, everything is there at once. [Motion](motion.md) has the classes.

## Nobody is left out

Every control works with a keyboard and has a name. Colour is never the only sign. Text reaches 4.5:1 and edges 3:1, in every theme, in light and in dark, and `enqop-livery check` fails when a theme doesn't. Chart colours stay apart for people with red or green colour blindness.
