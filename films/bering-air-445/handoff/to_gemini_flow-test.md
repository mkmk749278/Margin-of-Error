---
repo: Margin-of-Error
slug: bering-air-445
task_type: second-opinion
created_ist: 2026-12-21 11:44 IST
return_path: bering-air-445/handoff/from_gemini.md
---

# Request for Gemini: second-opinion, bering-air-445

## What this is
A test the owner asked for (21 DEC 2026): can Flow (Veo) give us shots that look like real footage, made directly,
with no code? This is a look-see only. Nothing goes into the film from this round; we compare it with our own 3D shots.
**Make the clips yourself in Flow, as photoreal as Flow allows, and upload them to Drive.**

## Where to put the clips
Drive `Margin-of-Error/bering-air-445/flow-test/` (create the folder). Name them `flow_01_ramp_take1.mp4`,
`flow_01_ramp_take2.mp4`, `flow_02_ice_take1.mp4` and so on. Two takes of each shot, the best model and the highest
resolution Flow offers (1080p if possible), 8 seconds each, no audio needed. Keep the prompt you used for each take.

## Hard limits for every clip
- A generic aircraft only: no airline livery, logo, name, registration or tail number; never "Bering Air", never N321BA.
- No people's faces, no crash, no wreckage, no victims, no rescue scene. Nothing that could pass as real footage of
  the actual accident.
- No text, captions or watermarks drawn into the picture (Flow's own SynthID is fine).

## The shots (start from these prompts; sharpen them for realism, and tell us what you changed)
1. **Ramp (our hero shot).** "Photoreal documentary footage, handheld-steady slow dolly-in, 8 seconds. A white
   single-engine high-wing turboprop utility airplane with wing struts, a long nose, a three-blade propeller, fixed
   tricycle landing gear and a cargo pod under the fuselage, no markings of any kind, parked on a snow-covered gravel
   ramp at a remote Arctic village airstrip, late afternoon in February. Light snow, flat grey overcast, faint low sun
   on the horizon, frost on the wings. Shot on a 35 mm cinema camera, natural colour, film grain. No people."
2. **Leading-edge ice (the mechanism).** "Photoreal macro, 8 seconds, slow track along the leading edge of a white
   high-wing airplane's wing in flight inside grey cloud. The leading edge is a thin dull-grey titanium panel with a
   fine laser-drilled porous strip. Rough white rime ice builds up along it in real time, ridges forming as
   supercooled droplets strike. Natural light, documentary realism, no text."
3. **Tail ice.** "Photoreal, 8 seconds, low angle from behind on the horizontal tail of a white single-engine
   high-wing airplane in flight through cloud and freezing drizzle, ice accreting on the tail's leading edge, slight
   buffeting. Documentary realism, no markings."
4. **The paper.** "Photoreal, 8 seconds, slow push-in on a printed aviation weight-and-balance form on a clipboard on
   a worn counter in a small Arctic airport office, cold fluorescent light, a pen beside it, handwritten numbers in
   the boxes, shallow depth of field. No company name, no logo, no legible personal names."
5. **Over the sea ice.** "Photoreal aerial footage, 8 seconds, a small white single-engine high-wing airplane seen
   from far behind and above, flying low over broken pack ice on a grey sea in February, low cloud and light snow,
   dusk light. No markings. Documentary realism."

## What we want back in from_gemini.md
1. The Drive links of every clip and the exact prompt for each take.
2. Your own honest rating of each clip out of 10 for "would a US/UK viewer believe this is real footage?", and what
   gives it away (hands, text, warped propeller, wrong shape, physics of snow or ice).
3. What Flow costs per clip on the owner's plan, and how many clips are left this month.
4. Anything Flow refused or could not make.

## How to answer (every task)
Save the answer as `from_gemini.md` (a file or a Google Doc named from_gemini) at the `return_path` above. If you
cannot write to Drive, email the whole answer instead, subject `[GEMINI-RESULT] <repo> bering-air-445 <task_type>`.
Start with this front matter, then the sections:
```
---
repo: <repo>
slug: bering-air-445
task_type: <task_type>
completed_ist: YYYY-MM-DD HH:MM IST
verdict: APPROVED | FIXES_REQUIRED | DO_NOT_PROCEED
---
```
1. Verdict in one sentence. 2. Findings, most serious first, each with a timestamp (file, mm:ss) or line, what you
saw or heard, why it matters to the viewer, and the exact fix. 3. What is good and must be kept. 4. Anything you
could not open or check (say so; never guess). Every fact you report carries the URL of the page you opened.
