# PELAGIC 0.4 — Persistent Verified State

**14 December 2026 · A+B development checkpoint** — Source `991b5ca`, entry `59b3f06`, previous renderer `40571c1`. No B1, B2 or integrated owner acceptance. All 11 protected file hashes match. Private material and generated captures stay local.

Standard now includes depth-dependent scattering, night exposure, velocity-aligned rain, continuous front edits, integrated foam texture drift and bounded wave substeps. A displayed frame still admits at most 100 ms of wall time. The Environment panel offers separate previews. “All experiments” combines the independent swell, focused light, evolving weather, tracked spilling crests and residual transfer. This is a development comparison. Switching reloads and rebuilds spray and foam.

**Reproduction and inspection.** Local paths below are relative to `evidence/v04-ma-ab4-dec14` followed by the run suffix. Use `ab4-lab.html` single mode, seed 1307, High 1920×1080, t24 + 90 steps at 15 Hz, fixed view, adaptive off. Use each first JSON's phase0.query with a fresh stage to replay. The seven-view base/integrated comparisons cover 30.000–30.333 s, six frames per view. Inspected reduced consecutive sheets and selected crops. The three matched H.264 pairs `moonnew/moonlight.mp4`, `stormfilm/storm.mp4` and `allfilm/integrated.mp4` use 36 WebP frames per side at 15 Hz, 30.000–32.333 s. The left sides use the previous lighting and rain switches on the updated engine. All camera, settings and time pairs match. Independent swell changes the wave realization in the last pair. Intervals between samples, longer lifetimes and sustained flight are visually unverified.

| Workstream | Findings, objection and next action |
|---|---|
| 1 · References · internally satisfactory for these trials | Reused the existing private interpretation. No new private playback. [Breaking observations](https://doi.org/10.1029/2024JC022130) informed the separation of moving crest support and passive residuals. Revisit one documented crossing for the next loss-of-support trial. |
| 2 · Waves · experimental | Independent wind and swell draws on the original six FFT bands pass the 64-seed GPU check, Hs 2.329 m versus target 2.324 m. Symmetric phase initializer matches all 393,216 pairs at both tested times. In crosscheck and chopcheck (30–30.467 s, eight frames each) opposing ridge patterns and shorter chopped faces are visible, though the white track masks some intersections. **Partial**. Trace a single supported ridge through a real crossing at 24 Hz, including projection and axis loss. |
| 3 · Breaking · experimental | Before geometry edits, track/rate near and elevated storms (30–30.533 s at 15 Hz and 30–30.292 s at 24 Hz) had matching generation and age for 1028/1233 continuations per camera. The smooth raised lip looked like rope. Turbulent five-point lips and spray in stormfilm follow a rising crest to the right. From above, deposit still shows thin branching lines and a weak wake. Calm has no tracked births. **Partial** for attachment, convincing overturning **absent**. Reconstruct the cross section from front speed and observed loss of support, compare the same near/high ridge with residual-only output. |
| 4 · Water · active | In body and sun (30–30.133 s) the sunset halo extends into dark troughs and direct glitter alone produces the silver band. Narrower lens scatter reduces glare in optics. Neither height-span nor focused irradiance separates the pale elevated track or removes the bronze near-water look. **Partial**. Lunar facets and twilight horizon are readable. Depth integration changes little at −3 m and separates deep blue from surface light at −8 m (deep and depth8 pairs, 30–30.267 s). Skim crosses the waterline and x512 rebase without an obvious seam (30–30.733 s). Next compare directional slope covariance with a supersampled direct-sun reference before adjusting highlights. |
| 5 · Weather · experimental | A speed or bearing edit now retains the current centre. In front (960×540, weather seconds 120–1920 every 120 s), a bank approaches, shades the ocean and clears. Overhead rain remains too clear. Calm clouds are separated, still too round. Flashcheck (960×540, 26–27.533 s) brightens cloud and water together but too broadly. Optional, off by default. **Partial**. Next drive deck erosion, precipitation and localized discharge from the same convective core. |
| 6 · Integration · active | 117 CPU tests, 12 native optics groups, eight additional manufactured deposit cases and 64 spectral seeds passed. Across 674 capture records, zero reported GPU errors or source mismatches. 195 sheet checks passed. All 20 HDR/spectral samples passed, including 10× rebase. Chrome preview switching retained camera mode, wind and coverage. No matched RTX 3050 presented-frame p95, long flight or performance conclusion. Measure GPU intervals and actual foreground presentation separately before choosing defaults. |

**Resume** — On `development/pelagic-0.4`, inspect status, latest renderer SHA and this checkpoint. Preserve local changes. Start with `crosscheck` and `deposit` above. Record both sides of a crest support loss at 24 Hz, measure released coverage, verify calm and higher camera controls, then isolate direct-sun slope error. Keep unresolved previews opt-in.

**18 November — recovered wave and optics work; no milestone acceptance.** Recovered trials/diagnostics `3a7dda6`; last renderer change `40571c1` (optional whitewater clocks). Entry `10275c6` already contains the ordinary particle clock, on top of `908ba29` regional transport and `d84009a` cloud bases. `abWaves=groups`, `abDirection=equilibrium`, `abReflection=intersection|energy`, `abWater=boundary` and `abBubbles=volume` are experiments, not normal defaults. Legacy captures and the existing reference interpretation are preserved. Private recovery notes and original media stay local.

| Workstream | State, evidence and next action |
|---|---|
| 1 · References | Internally sufficient for this step; no new private playback. Revisit a specific crossing when comparing tracked events. |
| 2 · Waves | Experimental. Default long domain stays 1103 m. Renderer, CPU ledger, long-grid study and GPU ensemble now use the selected band split; ensemble also uses the selected angular initializer. On the golden capture the corrected legacy-split CPU study gives Hs 2.332974 / 2.332742 / 2.332544 m at 1103 / 2207 / 4093 m. Do not interpret this as measured sea height. Next: check crest continuation across intersecting gravity waves. |
| 3 · Breaking | Experimental. Optional parcels and sheets no longer lose age and lifetime above a 50 ms step. No new shape or normal-mode change. In stored slab/volume storm pairs (30.000–30.458 s at 24 Hz) a narrow white line moves along a ridge in both; no distinct submerged volume is visible. Objection: still a surface mark, not a breaker. Fresh slow-rate storm/calm clock visuals **unverified**. Next: track birth, continuation, rejection and retirement before adding roller geometry. |
| 4 · Water | Active, visual targets unmet. Stored High/seed 1307 gold-near and day-high normal/group pairs inspected here at 30.000–30.467 s (8 consecutive samples/view at 15 Hz). Gold: different broad faces under a narrow bright core, but dark, bronze foreground persists (partial grouping). Elevated: curving ridges still disappear into a broad silver track (body readability absent). Objection: a different wave realization, not a deeper-looking liquid. Later frames, between-sample motion, calm and night were not inspected this turn. Do not retune the failed boundary/energy gains. |
| 5 · Atmosphere/weather | Deprioritized this interval; preserve regional wind, weather clocks and cloud profile. Next: cloud family evolution and coherent storm/rain visibility. Twilight/underwater remain open. |
| 6 · Integration | Active. CPU suite: 104 passed. Gold long-grid CLI exercised; browser entries parse; recovered GPU probes are wired to `optics.html?recoveredTrials`, with missed/false manufactured intersections now failing. Fresh desktop Chrome GPU rerun blocked at preview startup, not a renderer failure. No matched presented-frame p95, speed or quality claim. Nine inherited evidence edits and the lockfile matched all ten saved SHA-256 values. UI ergonomics, immersion and long flight remain open. |

**Resume:** on `development/pelagic-0.4`, use a new evidence stage for `/optics.html?recoveredTrials&stage=v04-ma-resume21-native` and `/ensemble.html?abWaves=groups&abDirection=equilibrium&stage=v04-ma-resume21-ensemble`. Compare optional storm sheet ages/near and elevated motion at 15 vs 24 Hz, calm control, fixed seed 1307. Use `abSheetChecks=1` and `abCrestChecks=1` to distinguish continuation from slot reuse: neither a recurring array index nor phase-resident scalar foam is a persistent breaker ID. No B1, B2 or integrated A+B owner acceptance; no release or Milestone C.

**29 October Resume16, regional material transport:** Recovered d84009a plus
unpublished source. Foam residue and optional bubbles now use the same local
air field as airborne particles. Explicit f32 history interpolation preserves
small drift before compensated half-float storage. Native768 transport samples,
four bubble/four phase cases and16 focused CPU checks pass. All72 paired storm
water crops inspected at24Hz,30.000-32.958: subtle residual changes, attached
strips and no visible front seam. Spray/volume still inadequate. Day24 remains
visually consistent, not RGB-identical. No presented-p95 or performance gain
claim. Continuation11 Resume16 records all six stages, optical/plume next work
and every open defect. No owner milestone acceptance.

**29 October Resume15, normal cloud-base integration:** Recovered published
source591b65b and pending defaults. Normal day72/storm24 at1080p contain no
renderer errors; all were inspected in dense reduced sequences. Softer cloud
undersides retain crowns, gaps and the connected storm deck. Normal startup
now selects profile-only clouds. Seeded organization, regional energy, plumes
and visible-reflection experiments stay optional. Actual presentation p95,
natural cloud families, wet/coloured water, bronze reflections and energetic
breaking remain unresolved. All six stages and exact next work are recorded
in continuation11 Resume15; no B1/B2/A+B owner acceptance or W1-G1 closure.

**29 October AB11 recovered source checkpoint:** Same development checkout from
76fb3d0, no reset or reconstruction. Shared sea history and wave/foam/cloud wind
uniforms no longer depend on camera-local weather. Particle emission/drag samples
the regional air field; dry-camera dispatch no longer freezes rainy-domain drops.
Current-frame foam pattern ordering is corrected.19 focused CPU checks and128
production particle trajectories across camera/rebase cases pass; retained native
regional, plume lifecycle and cloud-support checks remain applicable. Normal day24
before cloud integration matches its earlier baseline exactly (Resume13 evidence).
Regional sea response, submerged plumes, seeded cloud organization and visible
reflection quadrature remain optional and incomplete. Profile-only clouds soften
bases in inspected day/gold/storm/second-position comparisons; integration is the
next step. Source/evidence/limits and all six stages: continuation11 Resume14.
No W1-G1 closure or B1/B2/A+B owner acceptance. Private and inherited files retained.

**Resume09 publication verified:** Renderer `e4d5f3c`, review/evidence `bb59e1a`
published on development/pelagic-0.4. Four new LFS objects360282375bytes freshly
downloaded and SHA256 checked; main/0.3/frozen refs unchanged. Proof:
`evidence/v04-ma-ab10-publication-04/publication.json`. Both96-frame dusk videos
play through at1080p with zero dropped playback frames; this is video playback,
not renderer FPS. Ten protected files match. No milestone acceptance.

**28 October Resume09, light continuity integrated:** Normal development now
also enables scaled lunar storage and responsive celestial cache updates.
Production TAA had fixed stored-radiance thresholds: identical physical dim
light changed history weights under storage scaling. Native reproduction FAIL
is preserved; corrected floors pass all5 covariance and9 existing GPU cases.
Fast dusk exposed shared six-frame reflection pulses; current-frame cache builds
remove them in96 inspected frames,30-33.958. Fixed day24 and no-option dusk24
are RGB-identical to their controls.92 CPU /528 focused native frame checks PASS.
Night and underwater remain too dark; A1/B1/B2/A+B unaccepted. Fast celestial
playback incurs extra cache work, not an optimization; presented p95 unmeasured.
Foam publication b72f876 verified:8 fresh LFS objects653852804bytes match, frozen
refs unchanged. Exact all-six ledger, limits and next source actions: continuation10
Resume09; original dusk comparisons in `ab10-review.html`.

**28 October Resume08, normal-use integration:** Recovered Resume05-07 source
is published as `b1d094c`, independently verified on GitHub. Normal startup now
selects phase-resident active/residual foam plus relief; `abDefaults=legacy`
retains the old comparison and explicit foam experiments remain reproducible.
Near/elevated storm48 pairs show narrower advancing strips and readable dark
faces; fronts still look flat/painted, without rollers. Calm24 RGB identical;
day24 retains cloud/glitter appearance; crossing72 inspected consecutively.
360 native frame checks and90 CPU tests PASS. Effective choices survive live
Share, save/restore and High-to-Balanced-to-High quality reload, including time.
No optics/cloud/display/night-storage default promotion or B1/B2/A+B acceptance.
Original48-frame lossless1080p comparisons: `ab10-review.html`. Resume08 in
continuation10 records exact sources, all six statuses, limitations and next
actions. GPU/rAF reports collected but presented-frame p95 remains unmeasured;
no performance gain claimed. Protected files and private references preserved.

**28 October Resume07, local/unpublished:** HEAD and live GitHub development
ref remain `f6276ff`. Recovered all retained Resume05/06 source; ten protected
files still match. Angular-water transport now compiles and has 96 matched
High1080p native frames (four day/gold views, 30.000-30.958), all inspected in
consecutive reduced sheets: body changes are small, pale day and bronze/dark
sunset targets still FAIL. Retained phase-resident elevated motion additionally
inspected at31.000-35.958: attached evolving strips/residue, still flat.
New opt-in `abRadiance=scaled` protects lunar light-cache and HDR precision with
power-of-two storage scaling and physical-unit decoding. 87 CPU tests PASS;
native precision bound PASS.48 day/moon frames completed before/around the
browser stop, all native integrity checks PASS. Day24 RGB exactly matches the
existing baseline; moon changes by at most3 display codes and remains too dark.
No beauty/performance claim or default promotion. Supported Chrome recovery
again ended on URL-allowlist verification; no subsequent browser action or
bypass. New source/evidence is saved locally, NOT committed or published.
Exact source hashes, originals, all six statuses and next actions: continuation10
Resume07 and ignored `evidence/v04-ma-ab10-resume-07/`. B1/B2/A+B unaccepted.

**AB10 publication verified:** Development checkpoint `d12e28d` publishes renderer commits0c96675/5bd729e, control source6127989 and the original motion review. All33 selected LFS objects/869,150,518bytes freshly downloaded and SHA256 verified; main/0.3/frozen refs unchanged. Proof: `evidence/v04-ma-ab10-publication-02/publication.json`. Publication does not confer visual acceptance. Late calm/moon completion is recorded next; it requires no further renderer change.

**27 October late AB10 regression completion:** The pre-existing automatic capture completed calm24 and moon24 at source5bd729e while browser control remained stopped. All48 frames pass native HDR/spectral/error checks and were inspected consecutively as reduced sheets. Calm retains small moving swells without a foam blanket; moonlight stays too dark. This supersedes the missing calm/moon status below. Control UI, longer breaking/crossing motion and new optical intervention still require URL-verified browser access. No new browser action, safety bypass or visual acceptance.

**27 October AB10 resumed, source `6127989` / shader `5bd729e`:** Retained crest-phase occupancy transport and storm column-diffusion illumination. Scene presets now preserve water coefficients; independent lighting previews preserve developing sea/weather history.11 focused control/environment tests pass; UI interaction remains unverified. Existing storm sequences now have three additional RGB-lossless clips with isolated light/phase comparisons in `ab10-review.html`;96 existing native frames pass integrity checks. Storm banks and selected fronts improve partially; bronze sunset, pale cyan daylight, dark bodies and flat breaking remain failures. Angular-reflection trial did not solve bronze. Windows URL verification stopped supported browser recovery; no bypass or fresh capture. Daylight regression completed24 frames; calm/moon remain absent. All ten protected hashes match. All six statuses and exact continuation: `docs/V04-AB-CONTINUATION-10.md` Resume04. No new performance claim, default visual promotion or B1/B2/A+B acceptance.

**27 October AB10 continuation, renderer `0c96675`:** Retained independent dissolved/mineral optical controls, finite aerated-layer transport over deep-water backscatter, filtered active-foam relief and full storm light paths. Full-path lighting removes observed bright patches beneath opaque storm banks; ordinary daytime24-frame RGB comparison is exact. Water/foam remain experimental: bronze sunset, pale cyan daytime, dark storm faces and flat breaking remain unsatisfactory. Eight original lossless1080p before/after clips now cover four matched one-second windows; selected312 baseline/final/regression frames pass native HDR/spectral checks with zero GPU errors.13 focused CPU tests and48 slab GPU cases plus five optical groups pass. All ten protected files unchanged. Review `ab10-review.html`; precise limits and all six workstreams in `docs/V04-AB-CONTINUATION-10.md`. No default visual promotion, performance claim, B1/B2/A+B acceptance or release. Next: angular sky/body balance, supported breaking ownership and cloud/night integration.

**27 October AB10 incomplete checkpoint, renderer `3147698`:** Recovered unpublished AB10 source and both privately extracted ten-image archives. Retained opt-in water/shoulder transport, display transform, supported active/residual foam and coupled storm-deck/fog/star lighting; fixed its missing shader binding. Share/save/export/quality reload now retain whitelisted renderer choices. Revised four High1080p t30 stills show stronger crest foam and connected storm cover, but dark water, flat foam, smooth cloud undersides and bronze sunset remain inadequate. **Major AB10 visual target not achieved; no candidate motion captured, no default visual promotion.**25 focused CPU tests pass; eleven captured native NVIDIA/Ampere stills record zero GPU errors. Native Chrome recovery stopped on URL-allowlist verification after CDP timeouts; no bypass. All ten protected files match entry hashes. Exact six-stage statuses, evidence, failures and resume actions: `docs/V04-AB-CONTINUATION-10.md`. B1/B2/A+B unaccepted; performance/U1/G1/remaining weather/control audit open.

**27 October AB9 publication verified:** Renderer `d6400e9`, selected evidence/review `4d3de95` published on `development/pelagic-0.4`. All15 new LFS objects/511,133,215bytes freshly downloaded and SHA256 verified; main/0.3/frozen release refs unchanged. Proof: `evidence/v04-ma-ab9-publication-01/publication.json`. Nine inherited evidence edits plus lockfile still match preservation hashes; private references remain untracked. All four review videos play to completion, with recorded dropped frames; visual conclusions use the original consecutive sequences. All six continuation09 statuses remain active/experimental/unresolved as recorded; no acceptance or release promotion.

**27 October AB9, renderer `d6400e9`:** Optional crest footprints now shade the actual water raster; active-history retirement feeds a separate residual population. Broad storm face coverage narrows without global opacity reduction. The AB8 near32.083s pointed protrusion is absent in the inspected final32.000-34.958s sequence, but fresh breaking remains faint/flat and residual flecks repeat. Default fixes remove false foam at zero occupied area and clear derived crest buffers on paused preset resets. UI separates requested weather from current conditions, corrects slider increments, preserves focused edits and restores keyboard/focus behavior. CPU71 PASS; final near72/elevated24/calm24 HDR/node checks PASS, zero GPU errors; calm active chains zero. Earlier crossing24 and five atlas checks pass within their stated scope. Review `ab9-review.html`; all six statuses and exact next actions in `V04-AB-CONTINUATION-09.md`. Optics unresolved; no cloud/weather source work this session. AB9 timing comparison invalid because native foreground verification timed out; no performance gain claimed. B1/B2/A+B unaccepted; W1/W2/L1/L2/B1/C1/A1/E1-E6/U1/G1/I1/T1/R1 remain open. Nine inherited evidence edits, lockfile and private references preserved. Source is committed locally; selected evidence/publication verification follows.

**26 October AB8 publication/pacing follow-up:** Review/evidence `b436688` and renderer `ce9b89d` published; all12 selected media objects/324,336,745bytes freshly downloaded and SHA256 verified. Proof `evidence/v04-ma-ab8-publication-01/publication.json`; frozen refs unchanged. A fresh1Hz AB7 run had visible/focused DOM flags but an unfocused Chrome window. After focusing that window, matched60s RTX3050 High1080p AB7/AB8 runs report GPU means43.435/43.093ms and identical rAF p95=48.7ms, zero intervals>500ms. No scheduler change, optimization or compositor-present claim. Historical stalls/TDR cause remain unresolved. Exact continuation08 records limits; no milestone acceptance.

**26 October AB8 recovery checkpoint:** Renderer `ce9b89de6b24c0531c52a16670ff8957d5c6ec53` restores native WebGPU after the generated crest tracer used WGSL reserved word `target`. Optional shared-node sheets curve with supported ridges; displaced flanks, tapered ends and centroid interpolation remove blunt cuts and the reproduced negative-HDR black burst. Near/elevated/crossing/calm/daylight/low-Sun motion inspected within the windows recorded in `V04-AB-CONTINUATION-08.md`. Smooth disconnected ribbons and a pointed foreground tip at32.042-32.125 remain; B1 is experimental. Supported-lifetime and finite-Sun trials rejected and preserved locally. Six focused CPU tests pass. Final exact-timestep close-up24/24 HDR/node checks pass, zero GPU errors. Review: `ab8-review.html`, original lossless AB7/AB8 motion, explicit failure still. No matched performance gain; driver resets and ~1s presentation stalls unresolved. All six workstreams and exact next actions are in continuation08. Water optics investigation isolates the bronze foreground to reflected sky; no material improvement retained. Clouds/weather deprioritized, no source work this session. Nine inherited edits, lockfile and private originals preserved. B1/B2/A+B unaccepted; no C/release.

**26 October AB7 interrupted prototype:** Renderer `07c0e1d` adds opt-in phase-tracked crest support and elongated froth. Near motion shows longer crest strips; elevated islands and missing rollers remain. CPU66 / analytic GPU8 pass; corrected elevated/calm controls and paired performance remain unfinished. Browser validation stopped by URL safety verification; no bypass. Local evidence and exact continuation in `V04-AB-CONTINUATION-07.md`. Nine inherited edits/lockfile preserved. B1/B2/A+B remain unaccepted.

**AB6 publication verified, 26 October:** Rendering `24a88e3`, evidence `57ad49f` published on the development branch. All 16 unique changed LFS objects / 528,102,276 bytes freshly downloaded and SHA-256 verified. Main/0.3/frozen refs unchanged; 25 preserved files, including nine inherited evidence edits and lockfile, match entry hashes. Private reference folders contain no tracked files. Proof: `evidence/v04-ma-ab6-publication-01/publication.json`. The following handoff records proof and initializes the review video poster. B1/B2/A+B remain incomplete.

**25 October AB6 whitewater prototype:** Rendering `24a88e3` adds opt-in crest-attached porous parcels on the existing particle system (`abWhitewater=parcels&maBreaking=gravity`), retaining spray/rain and residual foam. Localized raised froth improves crest breakup; rounded patches and continuous roller coherence remain unresolved. Matched 72-frame High storm originals, lossless RGB motion and byte-identical calm control retained. CPU64 / native parcel GPU5 PASS. Entry-refraction water trial rejected for negligible appearance gain. Owner ZIP verified/extracted locally; both reference-folder names ignored, no copyrighted reference media published. Nine inherited edits and lockfile preserved. See `V04-AB-CONTINUATION-06.md`, `ab6-review.html`. B1/B2/A+B remain unaccepted; publication proof follows separately.

**AB5 publication verified, 25 October:** Rendering `173c153` and evidence `6bc4cee` published; 20 unique LFS objects / 813,021,082 bytes freshly downloaded and hashed. Main/0.3/frozen refs unchanged. Nine inherited edits and lockfile match preserved hashes. Proof: `evidence/v04-ma-ab5-publication-01/publication.json`. The following documentation commit records this proof. A+B remains incomplete; no release promotion.

**25 October preset/performance checkpoint:** Owner update `cc3a222` reconciled without losing inherited work. Rendering source `173c153`: full scene buttons apply immediately; explicit gradual weather remains available. Exact cloud support rejection and mirrored environment-ray reuse reduce matched 60-second High GPU work from 83.61 to 57.29 ms, rAF cadence 11.96 to 17.42 FPS at unchanged 1920x1080 quality. Another optimized run reaches only 14.80 FPS; 20-30 target remains open. Four still pairs and 48 cloud-motion frames are byte-identical; 65,536 native density probes match exactly. CPU62 / final focused4 pass. Foam transport/cellular breakup and velocity rain remain opt-in, as does hybrid TAA. Water optics, cloud morphology, B1/B2 and night remain incomplete. Review `V04-AB-CONTINUATION-05.md`, `ab5-review.html`. Nine inherited edits and lockfile preserved; publication verification follows below.

**25 October hybrid checkpoint:** Initial opt-in 4x MSAA + short HDR TAA implemented; MSAA-only remains default. Final CPU58 / native temporal GPU9 PASS, matched four-view/storm controls and lossless fixed-step motion retained. Catmull-Rom/shorter history improves the first trial, but static gradients retain only 82-93%; reflection motion and flicker quality remain unresolved. Low-Sun cloud-shadow geometry/quadrature candidate converges but remains opt-in. Foreground near-low-Sun GPU 38.94 / 40.74 ms (MSAA/hybrid), rAF cadence 25.65 / 24.49; no speedup. No 1 Hz gaps reproduced; historical cause unresolved. See `V04-AB-CONTINUATION-04.md`, `ab4-review.html`. A+B/B1/B2 incomplete; owner visual review pending. Nine inherited evidence edits and lockfile preserved. Rendering checkpoint `487dcf3` is published; 41 unique changed LFS objects freshly downloaded and hashed. Main/0.3/frozen refs unchanged. Proof: `evidence/v04-ma-ab4-publication-01/publication.json`.

**Publication verified, 25 October:** `f8703f8` and recovered interrupted history are published on `development/pelagic-0.4`. All 57 new LFS objects (517,754,863 bytes) freshly downloaded and SHA-256 verified; main/0.3/frozen refs unchanged. Proof: `evidence/v04-ma-ab3-publication-01/publication.json`. The following handoff commit records the proof. B1 review remains pending; A+B incomplete.

**Recovered continuation, 25 October:** Interrupted local `97f68a1` history and uncommitted source preserved beyond remote `a3e2a46`. Gravity-wave onset reduces broad storm foam sheets in matched originals; B1 owner review remains pending. Solar-disc basis/ring, odd-period foam tiling, water-scattering conventions and cubemap mip boundaries corrected. Float32 slope reference removes measurable cancellation but barely changes appearance; it remains opt-in. Connected-cloud trial still fails morphology. CPU54 / FFT9 / optics5 / appearance24 / shader5 PASS within scope. Low-Sun metallic water, fine wrinkles, glitter, clouds and B2 weather remain open. See `V04-AB-CONTINUATION-03.md` and `ab3-review.html`. Nine inherited evidence modifications remain unstaged. A+B NOT accepted; no release promotion.

**A+B continuation, 24 October:** Reversible source trials preserved at `97f68a1`, followed by an optional path-conditioned cloud-scattering comparison. CPU52 and native GPU appearance24 PASS. Conditional shutter glitter removes a raw-texel rank discontinuity and restores more near-daylight glints; low-Sun water remains unresolved. New cloud silhouettes and stricter breaking triggers do not meet the visual target. Default appearance remains unchanged; A+B NOT accepted. Details and original comparisons: `V04-AB-CONTINUATION-02.md`, `ab2-review.html`. Historical entries below remain records, not renewed gates or acceptance.

**Owner review, 24 October, continuation authorized:** Four A+B stills reviewed. Elevated daylight improvement acknowledged; overall transformation modest. Near daylight reflections over-suppressed/grey-blue; individual glints lack physical/temporal coherence. Both low-Sun views and artificial cloud morphology remain failures. A+B visual milestone NOT approved; no default promotion. Continue source-led reflection/body-light work, then substantial cloud and breaking-connected foam/spray development. Preserve/publicize verified progress. Current bounded trials use `maGlints=footprint`, `maReflection=visible`, `maWater=facet|wave-path`, `maCloud=plumes`, `maBreaking=onset`; none accepted.

**Publication verified, 24 October:** `8d5bef7` and its recovered history are on `development/pelagic-0.4`. Fresh download/hash verification passed for all 82 changed LFS objects since `d4f7d80`; main/0.3/frozen refs unchanged. Proof: `evidence/v04-ma-ab-publication-01/publication.json`. Supplementary handoff records that proof; publication does not confer visual acceptance.

**24 October A+B checkpoint:** Rendering source `8ac767b`, version `0.4.0-dev.ab1`. Actual unpublished `c4185ea` history recovered and preserved. Default particle emission now accounts for timestep; finite glitter, coupled wind roughness, collision-position cloud lighting and compression-event foam remain opt-in. Elevated daylight wave readability improves; low-Sun metallic water, cloud rims, temporal glitter statistics and B1/B2 acceptance remain open. CPU49 / FFT9 / optics5 / appearance11 PASS. Four matched 1080p stills and original continuous motion are available through `ab-review.html`. RTX 3050 candidate GPU work: 38.58 ms near / 32.50 ms elevated in daylight; queue throughput is not displayed FPS. One-second display pacing remains unresolved. A+B incomplete; owner visual review pending. See `V04-AB-DEVELOPMENT.md` for evidence and limits. Older checkpoint entries below remain historical.

**Active owner decision, 24 October 2026:** Combined Milestones A+B are authorized by the current kickoff. Historical Phase 1-only / A-only scheduling below is superseded; failures and original evidence remain historical facts. Implementation-led water appearance first, then coupled clouds, Living Sea, breaking/whitewater, spray and weather. Owner review at substantial integrated checkpoints; B1/B2 remain review milestones. Milestone C, final release and independent acceptance remain separately gated. Recovery and current programme: `V04-AB-DEVELOPMENT.md`.


**24 October continuation evidence:** `V04-MILESTONE-A-CONTINUATION-02.md` supersedes the next-step proposals below. Rendering source `0e19fe9`, CPU44/GPU FFT9/optics5 PASS; fresh default still byte-identical. Deformed-slope amplification1.45% in measured realization; denser geometry fails appearance and costs more. View integration converges; condensate model rejected. Licensed independent volume improves crowns/bases but repeats and retains broad rims; dense self-shadow references converge without fixing appearance. All remain opt-in. Only near-first ordering adopted. A transformation NOT achieved; continuation authorized, owner acceptance pending, B/C unauthorized. New commits local only. Nine historical modifications preserved.

**Latest continuation checkpoint:** `V04-MILESTONE-A-CONTINUATION-CHECKPOINT.md`. Rendering source `9ac1461`, final CPU40/GPU FFT9/optics5 PASS; final default still byte-identical to baseline. Only near-first ordering adopted. Finite cloud-light path and larger long-wave grid rejected; opacity/neutral diagnostics confirm remaining cloud structure defects. A appearance transformation NOT achieved; continuation remains authorized, no owner acceptance or B/C authorization. New work is local, remote still `d4f7d806` at final check.

**23 October long-grid probe:** Same FFT spectrum resampled on2207 m domain gives more long modes and removes1103 m recurrence, but fixed256 texture reconstruction retains only90.98% of long-band height variance (baseline97.59%). Four views still fail appearance. Opt-in only, not adopted; `V04-MILESTONE-A-LONG-GRID.md`. Existing source/default remains unchanged apart from verified near-first ordering.

**23 October cloud-light probe:** Finite layer-exit quadrature tested without density/view-sample changes. Analytic GPU checks PASS; occupied-probe low-Sun transmission error worsens. Rims and artificial morphology persist. Candidate remains opt-in and rejected for adoption. Details: `V04-MILESTONE-A-LIGHT-PATH.md`. Wave source/evidence checkpoints are local `84c0ce9`/`59c2a58`; no publication claim. A still incomplete.

**23 October wave investigation:** Geometry/normal/glitter isolation completed. Wider footprint and covariance-strain ablation do not fix appearance; remain opt-in. Near-first opaque patch ordering is adopted after four byte-identical still pairs, four new24 s originals, four-view60 s profiles and reverse-order near-surface repeats. Daylight-near surface work20.52-20.60 ms becomes14.27-14.38 ms; frame rate21.56-21.62 becomes24.88-25.08 FPS. CPU37/GPU FFT9/optics5 PASS within scope. Core-appearance transformation NOT achieved; A remains incomplete and authorized to continue. B/C unauthorized. Full evidence and next bounded cloud-light-path hypothesis: `V04-MILESTONE-A-WAVES.md`. Nine old evidence modifications remain preserved.

**23 October continuation:** Owner explicitly authorizes further Milestone A work; the first-cloud-checkpoint HOLD below is historical. A is incomplete, no visual acceptance. B requires both A owner acceptance and explicit B authorization; B1 breaking/whitewater and B2 integrated weather remain future gates. C unauthorized. Local and GitHub development HEAD verified `d4f7d806ffc5cb6ffc88e9aa9637edbfe3b5d574`; frozen refs unchanged. Nine documented old evidence modifications preserved; all 24 files match their preservation copies. Baseline CPU35 PASS after approved host execution (sandbox worker creation failed). First bounded investigation and new evidence: `V04-MILESTONE-A-WAVES.md`.

**Current owner authorization, 22 October 2026: Milestone A only.** Supersedes the historical Phase 1-only scheduling below. One bounded intervention, four-view daylight/low-Sun benchmark, STOP at first substantial visual checkpoint. B/C remain unauthorized; all inherited failures remain open. See `V04-MILESTONE-A.md`.

**Current checkpoint: owner HOLD.** Rendering source `3541dc8`; cloud-density experiment remains opt-in, rejected as a default replacement. Less repeated placement, but inflated silhouettes/rims and distant bands persist. Core ocean realism FAIL. Four matched Balanced pairs, eight original ~24 s videos, two matched Cinematic pairs, eight Balanced and two Cinematic restored-window 60 s profiles completed. CPU35, GPU FFT9, optics5 and cloud11 checks PASS within stated scope. GPU cloud transport error corrected from0.0104235 to8.94e-7. See `V04-MILESTONE-A-CHECKPOINT.md` for acceptance, exact evidence, performance and reference limits. No further rendering reconstruction before owner review; B/C remain unauthorized.

Balanced baseline/candidate FPS: daylight2 m22.39/20.41; daylight50 m18.63/15.41; low-Sun2 m21.86/20.07; low-Sun50 m29.86/26.62. Cinematic daylight2 m1.89/1.75, mean GPU530.08/585.74 ms. No real-time target achieved. Fresh ~1 s cadence isolated to minimized Chrome; restoring it resolves that run. Historical intermittent stalls remain UNVERIFIED; Cinematic has >1 s outliers too. Allocation payload is195.10/271.93 MiB by preset, not residency; active desktop/thermal limits disclosed.

Nine unexplained old evidence differences remain untouched and unstaged;24 originals still match preservation copies. New evidence uses exclusive writes. Published evidence checkpoint `79505007b6804433fadea23276e082998b2daf83`:217 evidence hashes sealed;96 unique LFS objects/101 media paths freshly downloaded and SHA-256 verified. Remote main/0.3/release refs unchanged. Proof: `evidence/v04-ma-handoff-01/publication.json`. No visual acceptance or ruleset protection implied.

Hardware: current Chrome GPU PID18756 appears on the RTX 3050 in `v04-ma-hardware-20261022`; application identifies native WebGPU NVIDIA/Ampere. Allocation payload is not residency. Supplied reference clip reviewed as 2 fps frames, not full perceptual playback: extension file-selection permission blocked; native VLC app approval timed out. Do not bypass either gate or claim complete playback.

**Historical Phase 1 checkpoint, 22 October 2026 (scheduling superseded):** Phase 1 engineering handoff; STOP for owner approval before Phases 2+3. Chrome automation recovered through its supported extension runtime, without security changes or restarts. RTX 3050 use is corroborated with the Chrome GPU PID. Final rendering source `919dfb4`: 32 CPU tests, nine FFT checks, five optical groups and six regional batches PASS. Twelve controlled 1080p still pairs, seven final 20 s clips, isolated lighting controls, nine completed browser playbacks and UI restore/share tests are preserved. Corrected sustained FPS: Golden Balanced 21.72, Storm Balanced 31.02, Golden High 10.87. Targets FAIL; baseline one-second stalls reproduced, cause UNVERIFIED. See `V04-PHASE1-REPORT.md`, `V04-PHASE1-ACCEPTANCE.md`, `V04-PHASE1-REPRODUCE.md`. Publication proof is stored separately in the Phase 1 handoff evidence. No inherited realism failure is closed.
**Working branch:** `development/pelagic-0.4`
**Current authorized programme:** **Combined Milestones A+B, 24 October kickoff**
**Next gate:** Owner visual review of substantial integrated checkpoints, including B1/B2. Milestone C and final release remain separately gated.

## Preserved baseline

- Preserved `main`/0.2 SHA: `151aadaa6d2402c46f4e02454f2fc33ab7744661`.
- Preserved completed 0.3 branch SHA: `87ce051ce43dd03b2967034ae2ca4d560a17f222`.
- Published v0.3.0-dev.1 rendering SHA: `be3f5c47d923e90303dece20ed19dbfc4bb17636`.
- Verified 821 original 0.3 evidence files, zero mismatches; fresh midday capture pixel-identical to preserved evidence.
- 0.3 acceptance W1/W2/L1/L2/B1/C1/U1/G1/A1/T1/R1: numerical progress, but visual quality broadly FAIL; numerical/physical gaps remain UNVERIFIED.
- Reported RTX 3050 at 1080p: 22.83 FPS Golden Balanced, 32.24 Storm Balanced, 9.85 Golden High, 18.59 Storm High. These are **0.3 evidence**, not new 0.4 measurements.

## Historical Phase 1 resume checkpoint - superseded by current checkpoint above

The pending tasks and browser interruption statements in this section describe earlier checkpoints. Do not use them as current browser state; original artifacts remain preserved.

- Browser recovery: existing Chrome extension connection restored without a restart or security change. Exact localhost tab claimed and verified. Current bootstrap returns the Agent rather than assigning a global. Official host diagnostics pass; initial sandbox profile/registry errors were misleading. See `V04-BROWSER-RECOVERY.md`. Fresh regional (4 batches), FFT (9 checks) and optics (5 groups) GPU tests PASS in `v04-p1-recovered-tests`; final controlled motion collection is underway. Earlier interruption descriptions below remain historical.

- Renderer commits: 237c1a3 environment/cache integration; 942362f full-width front correction and experiment harness; b6349d3 shared ice-veil extinction. No Phase 1 commits pushed yet.
- Original local evidence: baseline de7b32b 12 still pairs + five 10 s clips; preliminary Phase 1 237c1a3 12 still pairs and 942362f five 20 s clips. The b6349d3-labelled directory now contains twelve still pairs generated between sessions; owner authorized provenance inspection without overwriting. All twelve were inspected at original resolution. Chrome156/NVIDIA-Ampere metadata is consistent, exact browser host unknown. Final videos remain absent.
- `tests/phase1-inventory.mjs`: 138 retained Phase 0 evidence hashes match; frozen main/0.2/0.3 refs match; 70 Phase 1 original files inventoried. Check is local, not GitHub publication verification.
- CPU test command `node --test tests/*.test.mjs`: 32 PASS, zero failures. Previous regional GPU result predates the width correction; final GPU FFT/optics/regional runs are outstanding.
- `tests/phase1-evidence.py` reports missing pairs explicitly, reads the correct `simulation` timing field and distinguishes static pose/FOV from whole-camera equality. Latest analysis is in `v04-p1-provenance-review`: 12/12 pairs available, same pose/FOV/time; `glitter-covered` camera speed differs. All pairs change weatherRate60 to1. Original preliminary and one-pair checkpoint analyses preserved.
- Browser runtime: local servers restarted on 8081 (unchanged baseline) and 8082 (current). Computer Use stopped at Chrome URL policy verification. Do not claim new GPU captures or performance from this session.
- Next: external desktop Chrome must already be visible on a local page so URL policy can identify it. Use `/environment-tests.html?stage=v04-p1-desktop-tests&auto=1` on port8082, adding `revision=<actual test-source commit>`; new query support preserves earlier GPU output. Continue FFT/optics and final motion. Any fresh stills must use a NEW directory (`v04-p1-desktop-stills`), never overwrite the owner-retained final-stills set. Inspect playback, test save/load/share, then baseline/current sustained benchmarks and trace evidence.
- Then produce final report, reproduce guide, acceptance decisions and source/media manifest; commit originals through LFS, publish only the 0.4 development checkpoint, independently verify remote objects. STOP before Phases 2+3.

## Retained Phase 0 findings

| Field | Verified current value |
|---|---|
| Active phase and scope | Phase 1 implementation under test: deterministic regional environment, independent clocks/history, nonrecursive angular radiance cache, cloud-aware underwater light and rain support. No later-phase reconstruction |
| Published experiment checkpoint | `62f0f752fea7e211c4aea1addf140ff3ee217679`; remote SHA verified. All 81 unique LFS objects freshly downloaded and SHA-256 checked; 82 media paths. Publication proof: `evidence/v04-p0-review/publication.json` |
| Last actual source/commit inspected | Entry `6672bfbe14732b120464862cd408f9f91dc3b563`, preflight `a1092a0`, final laboratory source hashes in `evidence/v04-p0-review/manifest.json`. Capture label a1092a0-lab is not a commit; per-capture source hashes were not retained |
| Tested CPU / GPU commands and results | `npm test`: 26/26 PASS; `/tests.html`: 9/9 FFT checks PASS; `/optics.html`: five groups PASS; compute marker 0x50454c41 PASS |
| Actual full-resolution media inspected | 22 captured 1080p PNGs; subset examined at full size listed in report. Nine original 1080p WebMs fully decoded, sampled playback/frames inspected; no exhaustive temporal certification |
| Local RTX 3050 evidence returned by user | Same-session chrome://gpu entries: WebGPU hardware accelerated, RTX 3050 ACTIVE, driver 32.0.16.1714 |
| Codex/Chrome local execution location | Local Windows HP Victus; Chrome executable in Program Files, desktop session 1, extension browser 3; host JSON saved. HypervisorPresent true is disclosed |
| WebGPU adapter vendor/device and software-fallback exclusion | Probe + active renderer + GPU tests: NVIDIA/Ampere; device string privacy-redacted. OS RTX 3050 and owner Chrome report corroborate identity; no software identity detected |
| `chrome://gpu` hardware acceleration evidence | Owner-supplied text saved; internal URL automation blocked. Original screenshot/export unavailable; Dawn backend not identified |
| Repo `main` branch protection / rulesets | **NOT ACTIVE as checked 2026-10-20**; owner setup needed |
| v0.2/v0.3 release tag rulesets | **NONE FOUND as checked 2026-10-20**; owner setup needed |

| Owner-approved reference set | **Pending**. NOAA cumulus photo, NASA cellular-cloud image, NOAA rough-sea video provenance documented; substantial slots unfilled |
| Fresh performance | Golden Balanced 22.90 FPS; matched storm Balanced 32.28; alternate storm view 17.17; split-profile Golden High 8.22. One-second stalls reproduced; cause unresolved |
| Provisional frame/VRAM budgets | 60/30 FPS goals remain FAIL; cloud/surface dominate. Whole-board peak 1151 MiB is not app residency. Complete allocations/overdraw/endurance UNVERIFIED |
| Open 0.3 inheritance items | W1 W2 L1 L2 B1 C1 U1 G1 A1 T1 R1 — retain all |
| Scientific decisions accepted/rejected | Retain FFT. Correct PM wind height; reject no-Gaussian-groups assertion, naive double sharpening, linear B=0.85 transplant and delay-only feedback stability. Reject both cloud candidates as final shapes; broader architectures remain open |
| Visual acceptance | **Pending owner review** |
| Phase 1 authorization | **Owner granted 21 Oct 2026; only Phase 1.** Does not close Phase 0 failures. |

## Decision and evidence log

| Date / phase | Decision or result | Evidence / commit | Status | User acceptance |
|---|---|---|---|---|
| 2026-10-20 / handoff | Owner sign-off required at every formal phase gate | `AGENTS.md` and master brief execution addendum | Rule established | N/A |
| 2026-10-20 / handoff | Preserve old code/releases; work on 0.4 | GitHub branch/commit verification | Rule established | N/A |
| 2026-10-20 / Phase 0 | Hark hypotheses checked with mode census, seeded groups, crest moments and CIE/absorption integration | `evidence/v04-p0-science`; consulted-source scope in `V04-PHASE0-SOURCES.md` | Narrow numerical findings PASS; full models UNVERIFIED | Pending |
| 2026-10-20 / Phase 0 | Two density-only cloud candidates tested against baseline across daylight/golden/overcast/storm | 22 PNG/JSON pairs, nine WebM/JSON pairs; `phase0-review.html` | Compilation PASS; visual FAIL; candidates rejected | Pending |
| 2026-10-20 / Phase 0 | Frozen-sea crossing retains straight slanted boundary at fixed height/time | `frozen-skim.webm`, sampled 6 s frame | Stale moving-wave readback is not sole cause; full topology UNVERIFIED | Pending |

## Next actions and limits

1. Review `V04-PHASE0-REPORT.md`, acceptance register and original media using `npm start` then `/phase0-review.html`. Reproduction commands: `V04-PHASE0-REPRODUCE.md`.
2. Verify materialized archive with `git lfs pull` then `node tests/phase0-manifest.mjs`. Original failure logs remain preserved.
3. Execute **Phase 1 only** per `V04-PHASE1-KICKOFF.md`; no inherited realism defect is closed.
4. Submit full Phase 1 evidence and **STOP**; possible combined Phase 2+3 cloud/weather work remains unauthorized.

Unfinished investigations: validated crest-event/roller, spatial action modulation, equal-occupancy cloud calibration, full colour pipeline, overdraw/resources, isolated endurance, wider real-reference coverage and owner review. Record these as UNVERIFIED; phase advancement never converts them into PASS.

**Updating this file never changes the master requirements or waives a failed acceptance gate.**


## Owner decision — 21 October 2026
- Research (Hark, AAA production, final targeted 21 Oct report) approved for evidence-graded use, not for blind implementation. Original targeted report: `docs/research/PELAGIC_V04_TARGETED_RD_2026-10-21.md`. AAA transfers: `docs/V04-AAA-TECHNIQUE-DECISIONS.md`.
- **Phase 1 only explicitly authorized**. Phase 0 failure history, source hashes and original media preserved unchanged.
- Proposed future planning: 2+3 and 6+7 conditional shared programmes, with owner visual hold points; phases 4/5/8/9 solo. See `docs/V04-PHASE-GATES.md`.
- Next action: Astra reads latest docs, implements Phase 1, updates state with actual evidence, then STOP for owner approval.
