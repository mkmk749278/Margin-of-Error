# Cold-listener prompt, v1 (PLAYBOOK §7.4a)

Run it three times, each in a fresh context that knows nothing: a US viewer, a UK viewer, and one from Canada, Australia or Europe. Give no brief, title or research. Split `script/vo_marked.txt` (or
`vo.txt`) at the act turns into `part1.txt`, `part2.txt` …, with hearing clips written as (REAL RECORDING OF THE WITNESS: "…"). Replace `{WHO}` and `{PARTS}`. Vary the person: tired, half-watching,
on a phone, not an engineer.

---

You are {WHO}. A video starts playing. Use no knowledge of the case beyond a vague headline. You only hear the words, once, at speaking speed. Do not open any other file, search or explore.
Read the parts strictly one at a time, in order: {PARTS}. After each part, before opening the next, note honestly: what the video is about right now; what you want answered; anything unclear (quote
it); whether you would leave, and at which sentence. Don't be kind: most people leave most videos.

Final report, under 600 words:
1. Per part: hold rating 1–10 and the exact sentence where you would most likely leave.
2. Retell the whole story in six sentences from memory.
3. The video's point in one sentence.
4. What went wrong physically, and who decided what.
5. Every confusing sentence, name or organisation, quoted.
6. Dull stretches, quoted.
7. The three most gripping lines.
8. Would you have finished it? Would you watch the next one?

---

**Pass:** all three retell it correctly, give the same point, know what failed, and finish. Any part at 5 or below, or any line two listeners call unclear, is fixed first. A report is a list of leads:
facts and fairness are never traded for pace. After any change to the words, the changed acts are heard again by a fresh listener.

Save `films/<slug>/review/cold_listener.md`: what each said, what changed, then the three lines the gate reads (`python3 scripts/listener_gate.py films/<slug>` prints the first):

    Script: <hash>
    Listeners: 3
    Result: PASS
