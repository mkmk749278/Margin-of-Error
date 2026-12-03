# Potomac Midair Collision: narration v1 (03 DEC 2026) · DRAFT, in review (not yet sent to the owner)

**What this is:** the full narration as Marcus will read it, built on the approved treatment v2 and the approved
opening. 1,911 words: about 12:30 of voice at Marcus's measured pace, plus about 25 s of real ATC audio and the holds.
That comes to **about 13:40**. The target is 14–18 minutes. The gap is meant to close with real hearing testimony
(below), not with padding.

**Locked promise:** *The NTSB's own record shows the FAA routed helicopters about 75 feet under a runway approach,
logged 4,067 encounters over seven years, and turned down the fixes.* Sentence 1 states the drawing (C03). 4,067
appears at 0:43 and again at gate 2. "Turned down the fixes" is paid by gates 1, 3, 4 and 6, and by the probable cause.

**Checked so far:** `claims.csv` C01–C66, gate passes. Every sentence maps to a row (see `screenplay.md`). `vo_lint`
passes. The opening passed the promise check (`opening.md`). Our own fairness read is done (fixes listed below).
**Still to come before the owner hears it:** the independent fairness pass at max (fresh session), the independent
audience review (`prompts/audience_review_v1.md`, no repo), and Gemini's `narration-review`.

## What changed since the treatment
- **Real audio, not a reconstruction.** The NTSB's own animation carries the released tower audio (C51). The 0:21
  advisory and the final exchange are the real recording.
- **"Circling" and "for" (C50).** The tower said "circling runway three three". The helicopter's own recorder
  logged "for runway three three". That is the degraded-reception finding, shown in the record's own columns.
- **Gate 6 is now a dated FAA decision (C57, C58).** The 2007 proposed rule said ADS-B In "has not been identified as
  a requirement". The NTSB replied in 2008 that it would give "an immediate and substantial contribution to safety".
  The rule still did not exist on the day the report was published. This is not the 2024 air-tour reply (C18), which
  stays out.
- **The Army's own word for it is "tolerance stack" (C53).** That is our angle, in the record's own words: 20–45 ft
  of instrument error, plus 50 ft of position error with the external pylons, plus downwash.
- **The payoff on gate 4 (C59):** after the collision the runway 1 rate went to 30, below the 32 the memo had asked for.
- **"Too political" corrected:** it is the account of the tower's **operations manager** at the time (C60), not "the
  tower manager".
- **Probable cause in full order (C16, C17, C64)**, including "overreliance on visual separation". Among the
  contributing factors: "an unsustainable arrival rate", with airline scheduling practices beside it for balance.

## Fairness fixes from our own read
- "Add the NTSB's numbers together, and the margin was gone" is said as our arithmetic, not as the investigators' words.
- "Failed to see that the routes' low ceilings were incompatible" follows finding 33. The earlier draft's "never set
  against" was too strong.
- The helicopter's recorder is text only (no CVR audio is public): "logged the call this way" and "all that survives
  of that call" are read over the docket's columns, never played as sound.
- The 11 of 33 grading stays attributed ("it was reported"), and the ADS-B In bill is said as "not yet law". Both are
  re-checked at the fresh-facts gate.
- No crew member is named. No victim's face, name or voice. No "18 alerts" (it says "its tone could be heard during
  eighteen transmissions").

## Your call (later, with the cut)
- **The crew's own voice.** The final exchange includes PAT25's reply ("aircraft in sight, request visual separation")
  as the tower recorded it and the NTSB released it. It is the record, and the crux of Act IV. The alternative is to
  play only the controller and show the crew's words as text. We recommend playing it as released, once, with no
  repeat and no slow-down.

## Next, after the reviews
- **Hearing testimony as the human through-line:** the former working-group members, the chart office manager and
  the NTSB investigators testified on public video (clip05–clip08 in Drive). We pick 3–5 short sworn lines to replace
  our paraphrase where the witness said it themselves, as on Titan. Marcus's lead-ins stay. Adding them would bring the film to about 14:30.

## What to listen for in the recording
- `N - T - S - B`, `F - A - A`, `A - D - S - B`, `V - F - R` read letter by letter; "Tee-cas" as one word; "Pat two five".
- The numbers, slow and with a short pause before each: "four thousand and sixty-seven", "three hundred and
  forty-eight", "eight hundred and seventy-four", "five hundred and twenty-three", "two hundred and sixty".
- A full beat after "Sixty-seven people died." and after "On the night of the collision, the rate was thirty-six."
- "Eight forty-seven and fifty-nine seconds. About two hundred and seventy-eight feet." Unhurried, falling, then silence.

## The narration

### I · The Incident

This is the N-T-S-B's own drawing, over the Potomac River: a helicopter at the top of its route, an airliner on approach above it, about seventy-five feet apart.

The twenty-ninth of January, twenty twenty-five. An American Airlines flight from Wichita is circling to land at Reagan National. The tower points it out to an Army Black Hawk.

> **REAL AUDIO, tower, 20:46:01 (clip04 476.0–481.6 s):** *"PAT two five, traffic just south of the Wilson Bridge is a C-R-J at one thousand two hundred feet, circling runway three three."* (subtitle = docket Exhibit 23-A text)


Two minutes later, they collided.

> **PICTURE:** the NTSB runway 33 camera, the lights crossing; **cut to black and silence at 671.70 s, before the flash.**


Sixty-seven people died.

Seventy-five feet was the best case. The N-T-S-B, America's accident investigator, found that the helicopter's altimeter likely read about a hundred feet low.

Over seven years, it counted four thousand and sixty-seven encounters here within a thousand feet. So we start where an engineer would: with the margin. Then we subtract.


The helicopter, call sign Pat two five, was flying a check ride: the pilot's annual evaluation, at night, on night vision goggles. It came down the river on Route one, then turned onto Route four, along the eastern shore.

The jet had been on its approach to runway one. Then the tower asked if the crew could take runway three three instead, which meant a circling turn to line up with it. They accepted.

Route four runs beneath the final approach to runway three three.

The helicopter's crew told the tower they had the jet in sight, and asked to keep themselves clear of it by eye: visual separation. The controller approved.

On that stretch of Route four, the helicopter's ceiling was two hundred feet. The two aircraft collided at about two hundred and seventy-eight.

So where did the seventy-five feet go?


### II · The Mechanism

On paper, the system had four layers.

The first was the ceiling. On this part of Route four, helicopters were to stay at or below two hundred feet, underneath the airliners.

The second was the eye. Around Reagan National, controllers routinely let helicopter crews keep themselves apart from airliners by sight. The N-T-S-B found this had gradually become the main way the two kinds of traffic were kept apart.

The third was a controller of their own. The tower had a helicopter position, so that one controller could watch nothing but the helicopters.

The fourth was in the jet: its collision avoidance system, Tee-cas, which can tell a crew to climb or descend.

Each layer was meant to cover the gaps in the one before. That night, each had gaps of its own.


Start with the ceiling.

A helicopter reads its height on a barometric altimeter, which turns air pressure into feet. It is allowed to be wrong, within limits.

The Army had added those limits up. It called the result a tolerance stack.

The instrument itself: twenty to forty-five feet. The airflow around the airframe, on a Black Hawk carrying the external pylons that hold fuel tanks, as this one was: about fifty feet more. And under the rotor, the downwash raises the air pressure the instrument feels, so it reads low.

Every one of those errors is within specification.

The N-T-S-B found that this helicopter's altimeter likely showed about a hundred feet less than its true height. Three other helicopters from the same Army battalion showed the same hundred feet.

So a crew reading two hundred feet could have been near three hundred. And both the Army and the F-A-A, America's aviation regulator, only require a pilot to hold altitude within a hundred feet, either way.

Seventy-five feet of margin, against a hundred feet the instrument was allowed to hide.


Was this one crew?

The N-T-S-B looked at five hundred and twenty-three helicopter flights on this stretch of Route four over thirteen months. Two hundred and sixty of them went above the limit at least once. Almost half.

It found that the F-A-A and the Army had failed to see that the routes' low ceilings were incompatible with the errors the altimeters were allowed. Most of the Army pilots it interviewed believed that staying at or below the route altitude kept them clear of the airliners.

It did not. In the N-T-S-B's words, Route four did not inherently provide the minimum required separation.


And the last layer?

Tee-cas worked as designed. It gave the jet's crew a traffic alert nineteen seconds before the collision.

But when an airliner is descending below nine hundred feet, Tee-cas is built not to command a climb or a descent. It can only say: traffic.

The N-T-S-B's finding: it operated as designed, and it was ineffective.

Add the N-T-S-B's numbers together, and the margin was gone before anyone keyed a radio.


### III · The Boardroom

Did anyone see this coming?

The record says yes. It shows six moments when the margin could have been put back.


The first: twenty thirteen. A military helicopter and a regional jet had a near midair collision here, where Route four meets the runway three three approach.

Controllers in the tower formed a helicopter working group. They proposed moving this part of Route four east, over the interstate, away from the approach.

Three former members described what happened next, in interviews and at the N-T-S-B's public hearing. One recalled the group being told the route could not be moved due to continuity of government operations or security.

The N-T-S-B was unable to obtain documentation of any of the requests, or of any reply.

Route four stayed where it was.


The second: the data.

The N-T-S-B went through the F-A-A's own radar data, from January twenty eighteen to February twenty twenty-five. On these routes, it counted four thousand and sixty-seven encounters between airplanes and helicopters within a thousand feet.

Three hundred and forty-eight were within five hundred feet. About one every five days.

The F-A-A also had an automated system looking for exactly this. From June twenty twenty-two to May twenty twenty-five, it flagged eight hundred and seventy-four possible events around Reagan National.

The F-A-A's air traffic review classified none of them as a near midair collision, even though pilots and controllers had reported close calls.


The third: warn the pilots.

In twenty twenty-two, the working group proposed three hotspots on the helicopter chart. One was the place where Route four crosses the approach to runway three three.

The F-A-A's chart office received the request in twenty twenty-three. Its manager later testified that the hotspots were not added because, in her words, hotspots are associated with ground or surface movement, and are not within the V-F-R aeronautical chart specification.


The fourth: slow the flow.

An internal F-A-A memo from May twenty twenty-three records a request from the regional approach controllers to lower Reagan National's arrival rates. On runway one in good weather: from thirty-six an hour to thirty-two.

The tower's operations manager at the time later told investigators what district management said: the request was too political, and they were to stand down on the memo.

On the night of the collision, the rate was thirty-six.


The fifth: the helicopter controller.

In June twenty twenty-three, the tower's procedures stopped requiring a log entry when the helicopter position was combined with another. In June twenty twenty-four, they stopped requiring the reason.

That night, one controller was working the airplanes and the helicopters together. The N-T-S-B found this was not for lack of staff. People were available to split the positions.

Why they were combined was never determined. No one had been required to write it down.


The sixth: the warning in the cockpit.

In two thousand and seven, proposing to make aircraft broadcast their position, a system called A-D-S-B Out, the F-A-A said it did not plan to require the receiving half, A-D-S-B In. That, it wrote, had not been identified as a requirement.

In February two thousand and eight, the N-T-S-B replied that A-D-S-B In would provide an immediate and substantial contribution to safety.

On the night of the collision, and on the day the final report was published, no regulation required it.

In the N-T-S-B's simulation, an A-D-S-B In display would have warned the jet's crew fifty-nine seconds before the collision. The jet did not have one.


Six moments, from twenty thirteen to twenty twenty-five. The margin was never put back.


### IV · The Cascade

Now the last two minutes, from three seats.

The helicopter.

At eight forty-six, the tower described the jet as circling runway three three. In the helicopter, reception was degraded. Its own recorder logged the call this way: for runway three three.

The word circling never reached the crew.

They carried tablets that could have flashed and sounded an alert about the jet forty-eight seconds out. But Army pilots did not usually watch them on these routes, and their helmets could not play the sound.

Ahead of them was a line of lights: airliners on approach to runway one, points of light with nothing to tell one from another. The N-T-S-B found the instructor pilot likely picked the wrong one.

Twenty seconds before the collision, the controller called again.

> **REAL AUDIO, tower, 20:47:39 and 20:47:41.9 (clip04 ~574–579 s):** *"PAT two five, do you have the C-R-J in sight?"* … *"PAT two five, pass behind that C-R-J."* (conflict alert audible)

On the helicopter, one pilot pressed the transmit switch for eight tenths of a second. It blocked four words: two five, pass behind that.

On the helicopter's own recorder, all that survives of that call is its first word and its last.

Then the crew answered.

> **REAL AUDIO, PAT25 as recorded by the tower, 20:47:44 (clip04 ~579–583 s):** *"PAT two five has, uh, aircraft in sight, request visual separation."* … *"Vis separation."* (see “Your call” below)


The jet.

Fifty-nine seconds out: the moment the warning it did not carry would have sounded.

Nineteen seconds out, Tee-cas gave its alert: traffic, traffic. Below nine hundred feet, it could do nothing more.

The N-T-S-B found the jet's crew did not see the helicopter until about one second before impact.


The tower.

About ninety seconds before the collision, the controller working the combined position had seven airplanes and five helicopters.

The conflict alert went off about twenty-six seconds before the collision. In the half hour before, its tone could be heard during eighteen of the controller's transmissions.

The N-T-S-B found that a standard safety alert, the other aircraft's position and an instruction, could have let either crew avoid the collision. Neither crew received one.

Eight forty-seven and fifty-nine seconds. About two hundred and seventy-eight feet.

> **(silence, then the act turn)**


### V · The Verdict

The N-T-S-B's board met on the twenty-seventh of January, twenty twenty-six, to vote on its probable cause.

It begins with the F-A-A: its placement of a helicopter route close to a runway approach path. Its failure to regularly review the routes and the data. And its failure to act on recommendations to reduce the risk of a midair collision. Then, the air traffic system's overreliance on visual separation.

Also causal: the helicopter crew's lack of effective visual separation. The tower team's workload on the combined positions. And the Army's failure to make sure its pilots knew what error tolerances do to their altimeters.

Among the contributing factors: an unsustainable arrival rate at Reagan National, and airline scheduling practices that strained the tower.

Seventy-four findings. Fifty recommendations.


What changed?

Twenty-three days after the collision, in what it called a temporary readjustment, the F-A-A lowered the runway one arrival rate to thirty an hour. That is below the thirty-two the twenty twenty-three memo had asked for.

In September twenty twenty-six, it was reported that the N-T-S-B had classified the F-A-A's responses to eleven of its thirty-three recommendations as unacceptable, among them its position on requiring A-D-S-B In.

On the seventeenth of November, House and Senate leaders announced an agreement in principle to require A-D-S-B In. It is not yet law.

And the tolerances the Army added up are not unique to military helicopters. The N-T-S-B notes that they apply to civil aircraft as well.


The first proposal to move Route four came in twenty thirteen.

Forty-four days after the collision, the route came off the chart.
