# Trafalgar, 21 October 1805: the clock, the sun, and the offsets per source

Claims are marked as in `chronology.md`: **[attested: …]**, **[modern: …]**,
**[inferred]**, and **[computed]** (my own calculation, method in §4). Files
named are in `research/downloads/` (fetched by `research/fetch.d/chronology.sh`).
Page numbers are the printed ones; "Jackson ii" is *Logs of the Great Sea
Fights* vol. 2 (NRS 1900), "Nicolas vii" is *Dispatches and Letters* vol. 7
(1846), "James iii" is the 1902 Macmillan edition, vol. 3 (= vol. 4 of the
1837 edition, which Nicolas and Corbett cite by its own pages), "Desbrière,
annexes" is the separately paged *Documents annexes* of *La campagne
maritime de 1805: Trafalgar* (1907).

**The choice in one line**: the map keeps **local apparent (sun) time at the
battle**, set in `battle.yaml` with **`utc_offset: "-00:09"`**, and every
source's clock is shifted onto a single **fleet clock** on which the first
shot at the Royal Sovereign falls at **12:00** (§5–6).

## 1. What clock the sources keep

- **British ships kept their own time, set daily by the sun.** Jackson, who
  edited all the logs: "The time kept on board the different ships varied
  greatly. The hour of noon was ascertained roughly by the meridian altitude
  of the sun, after which the bells were struck when a half-hour glass had
  run out. … the officers taking notes were in the habit of using watches.
  But the ship's mean time to which the watches were set was probably that
  shown by the bells" **[attested: Jackson, Logs vol. 1, Introduction
  pp. viii–ix, jackson-1899-1.txt l. 222–240]**. So a ship's "noon" was
  apparent noon at her position that day, and the hours after it ran on the
  glass. On 21 October the ships observed noon in the middle of the approach:
  the Prince "At noon … Latitude observed, 36° 05' N" **[attested: Prince's
  log, Jackson ii. 228]**; Magendie (Bucentaure) "A midi, nous étions par les
  36°8' de latitude Nord" **[attested: Desbrière, annexes p. 179]**. The
  clocks were therefore freshly set to the sun just before the first shot,
  and the morning and early-afternoon times are the best anchored
  **[inferred]**.
- **The log day.** "Until the year 1805 the log was dated when it was copied
  from the log-slate; that is at noon. Thus the log of June 1st began at noon
  on May 31st, and ended at noon on June 1st. This system of dating is
  puzzling to a reader and has not been retained. The dates given have been
  altered to those of the civil day" **[attested: Jackson, Logs vol. 1,
  p. x, jackson-1899-1.txt l. 285–291]**. In Jackson's vol. 2, accordingly,
  the battle stands under "Monday, October 21st … p.m." in every log. Nicolas
  prints the Victory's log headed "from the morning of Monday, October the
  21st, to Noon on Tuesday the 22nd" **[attested: Nicolas vii. 153 n. 5]**,
  i.e. already in civil dates. Anyone reading an unconverted log (e.g. a
  manuscript, or a quotation in a secondary work) must remember that the
  nautical "22nd" began at noon on the civil 21st, so a battle entry "p.m.,
  22nd October" would mean the afternoon of the 21st **[inferred]**. The
  dates in these notes are civil throughout.
- **Times differ by up to an hour between ships.** Jackson: "As usual, there
  is great difference in the times noted on board different ships"
  **[attested: Jackson ii. 141, ia-logsofgreatseafi02jack.txt l. ~8060]**.
  He doubts the Victory's: "Excepting the last time mentioned the minutes
  appear to be all round numbers, and give rise to suspicion of inaccuracy.
  We know, too, that the Admiral's secretary was killed early in the action,
  and that the captain's clerk was also among the slain" **[attested:
  Jackson ii. 141]**. James adds that the Victory's log entries "were
  written the next day" **[modern: James iii. 399 n. 4]**. Nelson, after the
  first shots, "desired them to set their watches by the time of that which
  His Lordship wore" **[attested: Beatty 1807, p. 23 n.]**, so on the Victory
  at least the officers' watches agreed with each other, not with the sun or
  with other ships **[inferred]**.
- **Corbett reconciles to the Victory's time** and gives offsets he found:
  the Spartiate's master's journal says "The watch, the minutes of the action
  was taken by, appears to have been 34 minutes too fast", and "It was
  half-an-hour faster still by Victory's time" **[modern: Corbett 1910,
  p. 380 n.]**; "Temeraire's clock was 20 minutes ahead of Victory's"
  **[ibid. p. 383 n. 2]**; Dreadnought's "4.5" = "about 3.35 Victory's time"
  and Britannia's "4.30" = "3.40 Victory's time" **[ibid. p. 393 nn.]**;
  Euryalus: "The time here seems to be much the same as Victory's" (for
  11.40 a.m.) **[ibid. p. 382 n. 1]**. Corbett's own clock times are
  therefore Victory times (e.g. the Neptuno striking "Shortly after four",
  p. 394, where James has 5.10).
- **James uses an average.** "According to the average time noted down on
  board the different ships of the British fleet, it was just at noon …
  that the Fougueux … opened by signal a fire upon the Royal Sovereign"
  **[modern: James iii. 394]**. His later times (1.00 Victory rakes the
  Bucentaure, 1.10 alongside the Redoutable, 1.25 Nelson wounded) are on that
  basis, and he rejects the Victory's 12.04 as physically impossible: "that
  would allow fourteen minutes only for the Victory, with scarcely a breath of
  wind, to go a distance of at least a mile and a half" **[modern: James
  iii. 399 n. 4]**.
- **The 1913 Admiralty Committee** (Report … on the tactics employed by Nelson
  at Trafalgar, Cd. 7120) compared the logs and signal logs and had Captain
  Tizard draw the first scale plans **[modern: Royal Museums Greenwich
  catalogue rmgl-44563 and the Exeter CMHS Rasor bibliography, from a web
  search; not read]**. I could not find a free scan (Internet Archive full
  text and metadata searches, HathiTrust): its reconciliation of the clocks
  is not used here. It is the first thing to get if the times are to be
  refined.
- **French and Spanish officers** wrote their reports in the days after the
  battle, mostly from memory, times rounded to the quarter hour; several
  were prisoners. Magendie's "après trois heure et un quart de combat"
  **[attested: Desbrière, annexes p. 181]** and Villeneuve's staff's "vers
  4 heures, suivant le journal du Major-général" for the Bucentaure's
  surrender **[attested: Desbrière, annexes p. 127]** are 1½–2 hours later
  than the British logs (Conqueror 2.05). The commentary Desbrière prints says
  of Villeneuve that he "comptait les heures par les événements"
  **[attested: Desbrière, annexes p. 126 n. 1]**. Lucas's watch is called
  slow by Fraser **[modern: Fraser 1906, p. 114]**: he has the first shots at
  "11 heures 1/4" (the draft of his report said 11) **[attested: Lucas,
  Desbrière, annexes p. 198, note p. 200]**.

## 2. The first shot, as each source has it (the anchor)

| Source | Time words | Kind of clock |
|---|---|---|
| Victory's log | "At 11.40 Royal Sovereign commenced firing on the Enemy, they having begun firing at her at 11.30" (Nicolas vii. 153 n.; Jackson ii. 184) | Victory |
| Beatty | "at thirty minutes past eleven o'clock; in ten minutes after which she got under the stern of the St. Anna" (p. 26) | Victory |
| Tonnant | "At 11.40, the enemy fired on the Royal Sovereign" (Jackson ii. 237) | own |
| Mars | "At 11.45, the enemy opened a heavy fire on the Royal Sovereign, Belleisle, Mars and Tonnant" (ii. 246) | own |
| Royal Sovereign (Simmonds) | "At 11.50, began to engage a Spanish 3-deck ship. At noon … No other ship in action" (ii. 199) | own |
| Escaño (Príncipe de Asturias) | "It wanted eight minutes to noon when an English three-decker broke through the centre of our line" (Fraser p. 242) | own; the breaking, not the first shot |
| Belleisle | "11.55. Enemy from centre to rear opened their fire on Royal Sovereign and Belleisle" (ii. 238) | own |
| Leviathan | "At 5 minutes before 12, the Royal Sovereign … began to engage the enemy's rear" (ii. 267) | own |
| Collingwood's journal | "About noon, the Royal Sovereign opened a fire on the 12th, 13th, 14th, and 15th ships from the enemy's rear" (ii. 202) | own |
| Collingwood's dispatch | "The action began at 12 o'clock" (quoted James iii. 406) | own |
| Spartiate | "12 o'clock, H.M.S. Royal Sovereign … commenced the action" (ii. 249) | own (her journal: watch 34 min fast) |
| Achille (Br.) | "At noon, the Royal Sovereign … began to engage the enemy" (ii. 269) | own |
| James | "just at noon" (iii. 394) | fleet average |
| Dumanoir | "A midi, le feu commença" (Desbrière, annexes p. 150) | own |
| Magendie | "à midi, le vaisseau de tête de la colonne de droite ennemie était à portée de canon de la Santa Ana" (annexes p. 179) | own |
| Phoebe | enemy began on the Royal Sovereign "at 12.5" (Jackson ii. 141, Jackson's summary) | own |
| Prince | "At 10 minutes past noon, the Royal Sovereign … commenced action" (ii. 229) | own |
| Dreadnought | "At 12.10, observed the enemy open a fire on the Royal Sovereign" (ii. 235) | own |
| Bellerophon | "At 12.10, Royal Sovereign opened fire on the enemy's centre" (ii. 273) | own |
| Defence | "At 12.10, the enemy began firing at the Royal Sovereign" (ii. 262) | own |
| Swiftsure | "13 past 12, the rear of the enemy commenced firing on the lee division" (ii. 286) | own |
| Euryalus | "At 12.15, the enemy opened a heavy fire upon the Royal Sovereign" (ii. 150) | own |
| Villeneuve | "à midi un quart, les premiers coups de canon ont été tirés des vaisseaux le Fougueux et la Santa Ana" (Desbrière, annexes p. 129) | own |
| Fougueux officer | "At a quarter past twelve o'clock the Fougueux … fired the first gun in the fleet" (Fraser p. 213) | own |
| Minotaur | "At 12.18, the Royal Sovereign commenced action" (ii. 275) | own |
| Conqueror | "At 12.20, the action commenced by the Royal Sovereign" (ii. 258) | own |
| Revenge | "At 12.25, Royal Sovereign commenced action in the centre" (ii. 241) | own |
| Britannia (Barclay) | "¼ past 12, Vice-Admiral Collingwood … commenced the action" (ii. 213) | own |
| Colossus | "12.30. Admiral Collingwood commenced the action" (ii. 265) | own |
| Lucas | "A 11 heures 1/4, les vaisseaux de notre arrière-garde commencèrent à tirer sur le vaisseau le Royal Sovereign" (annexes p. 198) | own, "slow" (Fraser) |

The spread is 11.15–12.30; the median of the British logs is about 12.05;
"noon" is what the two admirals (Collingwood's journal and dispatch) and
James's average give **[inferred]**. Some logs mean the first shot, some the
Royal Sovereign's reply, some her breaking the line ten minutes later; this
accounts for part of the spread **[inferred]**.

## 3. A second anchor: the Achille's explosion

Every ship that saw it noted it, and it was instantaneous **[inferred]**:
Belleisle 5.10, Euryalus 5.20, Entreprenante 5.30, Tonnant 5.40, Prince
"10 minutes before 6", Defence 5.50, Spartiate 5.54, Minotaur 5.55, Revenge
6.15 **[attested: Jackson ii. 239, 153, 320, 237, 229, 262, 250, 275, 241]**;
James "at about 5 h. 45 m. p.m." **[modern: James iii. 442]**; the Victory's
log puts "observed one of the Enemy's ships blow up" under 4.15
**[attested: Nicolas vii. 153 n.]**, an entry written up afterwards. Raw
median 5.50. Shifting each by its own first-shot offset (table §5) gives
5.05–6.00, median about **5.40** on the fleet clock **[inferred]**. So the
fleet clock does not drift much through the afternoon, and 17:40 lies eight
minutes after sunset (§4), which fits the Britannia's "¼ past 5, all firing
ceased except from the Achille … wrapt in flames" with darkness coming on
**[attested: Jackson ii. 214; inferred]**.

## 4. Sun, twilight and moon at the battle

Computed for **36.25° N, 6.20° W** with the NOAA solar formulas (after Meeus,
*Astronomical Algorithms*), ΔT ≈ 12 s for 1805, refraction 34′ and solar
semi-diameter 16′ at rise and set; moon from the Astronomical Almanac's
low-precision series (≈0.3°) with parallax; rise and set of the moon at
+0.125°. Script kept outside the repository (scratchpad `sun.py`, run with
`python3 -I`). LMT = UT − 24.8 min (6.20° W). **Equation of time on 21 Oct
1805: +15.3 min** (the sun ahead of mean time), so **local apparent time
(LAT) = LMT + 15.3 min = UT − 9.5 min** **[computed]**.

| Date (civil) | Weekday | Astr. dawn | Naut. dawn | Civil dawn | Sunrise | Apparent noon (sun alt.) | Sunset | Civil dusk | Naut. dusk | Astr. dusk |
|---|---|---|---|---|---|---|---|---|---|---|
| 19 Oct, LMT | Sat | 04:44 | 05:14 | 05:44 | 06:10 | 11:45 (43.8°) | 17:20 | 17:46 | 18:15 | 18:45 |
| 20 Oct, LMT | Sun | 04:45 | 05:15 | 05:45 | 06:11 | 11:45 (43.5°) | 17:18 | 17:44 | 18:14 | 18:44 |
| **21 Oct, LMT** | **Mon** | 04:46 | 05:16 | **05:46** | **06:12** | **11:45 (43.1°)** | **17:17** | **17:43** | 18:13 | 18:43 |
| **21 Oct, LAT (map clock)** | | 05:01 | 05:31 | **06:01** | **06:27** | **12:00** | **17:32** | **17:58** | 18:28 | 18:58 |
| 22 Oct, LMT | Tue | 04:47 | 05:17 | 05:47 | 06:13 | 11:45 (42.7°) | 17:16 | 17:42 | 18:12 | 18:42 |

Sun on 21 Oct (LMT; add 15 min for the map clock), altitude and azimuth from
north **[computed]**:

| LMT | 06:00 | 06:30 | 07:00 | 08:00 | 09:00 | 10:00 | 11:00 | 11:45 | 13:00 | 14:00 | 15:00 | 16:00 | 16:30 | 17:00 | 17:15 | 17:30 | 18:00 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Alt. | −3.2° | 2.7° | 8.4° | 19.4° | 29.2° | 37.0° | 41.9° | 43.1° | 39.8° | 33.3° | 24.3° | 13.9° | 8.3° | 2.5° | −0.4° | −3.4° | −9.4° |
| Az. | 101° | 105° | 110° | 120° | 132° | 147° | 165° | 180° | 204° | 221° | 234° | 245° | 250° | 255° | 257° | 259° | 263° |

- 21 October 1805 was a **Monday**, as every log heads it **[computed;
  attested: e.g. Euryalus, Jackson ii. 149]**.
- The British attacked from the west, out of the morning **towards the sun**
  low in the east-south-east; at noon (the first shot) the sun stood 43° in
  the south, shining on the allied ships' sides: James, "the sun shining, in
  a beautiful manner, upon the fresh-painted sides of the long line of French
  and Spanish ships" **[modern: James iii. 394]**. By the Achille's
  explosion it had set in the west-south-west behind the British
  **[computed; inferred]**.
- "At daylight" in the logs (the sighting) fits civil dawn, 06:01 LAT, half
  an hour before sunrise; the Victory's "At 6 observed the Enemy bearing E.
  by S., distance 10 or 11 miles" **[attested: Nicolas vii. 153 n.]** is
  consistent **[inferred]**.
- **Moon**: new moon on 22 Oct about 13:30 LMT (±1 h at this precision). On
  21 Oct the moon (1 % lit) rose at 05:09 and set at 16:18 LMT, invisible by
  the sun's glare; **the night of 21/22 October was moonless**, and it was
  overcast and squally by midnight (weather.md) **[computed]**.

## 5. Offsets: from each source to the map clock

The map clock is the **fleet clock**: British ship's time (local apparent
time of the day's noon observation) normalised so that the enemy's first
shot at the Royal Sovereign is **12:00**. Offset = 12:00 − the source's own
time for that shot (or, where noted, for the Royal Sovereign's breaking the
line, taken as 12:10). Add the offset to the source's times **[inferred]**.

| Source | Its first-shot time | Offset to apply | Notes |
|---|---|---|---|
| James | 12:00 | 0 | already averaged; use as is |
| Collingwood (journal, dispatch) | "about noon" | 0 | |
| Victory's log, Beatty (before ~1 p.m.) | 11:30 | **+30** | 11.50 fire on Victory → 12:20, as James has it |
| Victory's log, Beatty (afternoon) | — | **0 to +30** | Victory's mizen fell "at 5" vs Euryalus 5.25 (= 5.10 fleet): +10; see chronology B33 for Nelson's death |
| Corbett (his clock times) | Victory's | +30 morning | he reconciles to the Victory's log |
| Royal Sovereign (Simmonds) | 11:50 | +10 | |
| Tonnant | 11:40 | +20 | |
| Mars | 11:45 | +15 | |
| Belleisle | 11:55 | +5 | |
| Leviathan | 11:55 | +5 | |
| Spartiate | 12:00 | 0 | her journal's "34 minutes too fast" (Corbett) contradicts her noon; times erratic (Jackson: "No reliance can be placed on her times", ii. 249) |
| Achille (Br.) | 12:00 | 0 | |
| Phoebe | 12:05 | −5 | |
| Prince, Dreadnought, Bellerophon, Defence | 12:10 | −10 | |
| Swiftsure | 12:13 | −13 | |
| Euryalus | 12:15 | −15 | her 11.56 for "England expects" → 11:41, James's 11:40 |
| Minotaur | 12:18 | −18 | |
| Conqueror | 12:20 | −20 | |
| Revenge | 12:25 | −25 | |
| Britannia (Barclay) | 12:15 (¼ past 12) | −15 | Corbett makes her 50 min ahead of the Victory = −20 on this clock |
| Colossus | 12:30 | −30 | |
| Africa (Digby) | 11:32 ("same time" as the anchor signal) | +28? | far to the north; uncertain |
| Villeneuve, Fougueux officer | 12:15 | −15 | later French durations are unreliable (§1) |
| Dumanoir, Magendie | 12:00 | 0 | |
| Lucas | 11:15 | +45 | "slow" watch (Fraser) |
| Escaño (Spanish) | 11:52 for the breaking | +18 | |
| English/French Wikipedia | 12:00 / 11:30 | 0 / +30 | en follows James; fr has "vers 11h30" for the opening fire |

These are corrections for the start of the action; a ship's clock can drift
or be guessed later in the day, and the offsets should not be trusted to
better than ±10 minutes **[inferred]**.

## 6. Recommended map clock

- **Local apparent time at the battle, with `utc_offset: "-00:09"`** in
  `battle.yaml` (LAT = UT − 9.5 min on the day; the compiler takes "+HH:MM"
  or "-HH:MM", `tools/compile.mjs` l. 154–158). Then the dial's 12:00 is
  the sun's noon, as on the ships, the famous times can be written as the
  sources give them (James's "noon", "11.40"), and the template's sun is
  right (sunrise 06:27, sunset 17:32 on the dial) **[computed; inferred]**.
- Leaving `utc_offset` out (the template's local mean time) would need every
  time moved 15 minutes earlier (first shot 11:45, sunset 17:17); the choice
  only changes labels, not the light, as long as the times and the clock
  agree **[inferred]**. I recommend the offset because the sources' noon is
  the sun's noon and a reader comparing the dial with James or Collingwood
  should not see a quarter-hour discrepancy everywhere.
- All times in `chronology.md` are given in brackets on this clock as
  **[LAT hh:mm]**.
