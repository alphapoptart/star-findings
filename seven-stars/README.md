# Seven likely eclipsing binaries: K2 and TESS dips tied to Gaia DR4 orbits

These are seven pairs of stars that probably pass in front of each other as seen from Earth.

**What was already known.** Gaia DR4 (December 2026) gives a rough orbital period for all seven. Volunteers and earlier studies had spotted most of the dips and suspected most of the pairs, including D. LaCourse, M. Omohundro, J. McBee (duo-transits), E. Kruse and colleagues, and ExoFOP user gsun. For TIC 108274842, the projects Eclipses by Appointment and Starbuster had already matched one TESS eclipse to Gaia's orbit. For TIC 178942976, R. K. Banyal and colleagues (Zenodo 24547891) had joined the TESS eclipse to a 28.95-day orbit from older Gaia data, and D. Kapsoulis (SkyDex, found December 24, 2026) noted that Gaia DR4 gives 121.8 days and that one TESS eclipse can't settle it. The K2 dip settles it for the longer period.

**What this adds.** The dips that K2 and TESS saw years apart fit eclipses in Gaia's orbits. Counting the orbits between them makes the periods 60 to 900 times sharper, so the next eclipses can be predicted to within about an hour. For six stars the dips are from K2 and TESS. For TIC 446044800 all three are from TESS. No earlier source that makes these links was found as of December 28, 2026.

| Star | Period (days) | Next main eclipse (UTC) |
|---|---|---|
| TIC 14678155 | 55.7165 | 2027-01-11 21:03 |
| TIC 108274842 | 81.0580 | 2027-02-18 22:09 |
| TIC 156599401 | 49.2821 | 2027-02-05 23:33 |
| TIC 178942976 | 121.7092 | 2027-04-09 08:26 |
| TIC 279009745 | 40.5001 | 2027-01-27 08:37 |
| TIC 365006877 | 53.2394 | 2027-01-06 07:22 |
| TIC 446044800 | 82.0409 | about 2027-02-24 22:35 |

**How sure.** Likely, not confirmed. No orbit measured from the ground was found. A few ground-based velocities exist for three stars: they agree for two (TIC 279009745 and 365006877) and only partly for TIC 14678155. TIC 108274842 has only seven Gaia velocities, the TESS eclipse of TIC 156599401 is noisy, and the third dip of TIC 446044800 lies in scattered light.

![Gaia velocities and best orbits](seven_velocities.png)

**About this page.** This research was performed using AI tools. This has not been peer reviewed. If you see a mistake, please open an issue.

**Files.** `seven_periods.csv`, `eclipse_times.csv` and `seven_velocities.png` (Gaia's velocities against the best orbit). Times are BJD in the TDB scale unless marked UTC. The next eclipses are as seen from the solar system's center of mass, up to about 8 minutes different at Earth.

`seven_periods.csv`, one row for each star:
- `tic`, `epic`, `gaia_dr4_source_id`: the star's numbers in the TESS, K2 and Gaia lists. K2 did not observe TIC 446044800.
- `period_d`, `period_err_d`: orbital period and its error, in days, from the eclipse times.
- `main_eclipse_bjd_tdb`: middle of the first main eclipse seen.
- `eccentricity`, `velocity_half_swing_km_s`: from a fit to Gaia's velocities. No errors are given, so treat them as rough.
- `next_main_eclipse_utc`, `next_err_hours`: first main eclipse after January 1, 2027.

`eclipse_times.csv`, one row for each eclipse:
- `campaign_or_sector`: C for a K2 campaign, S for a TESS sector.
- `eclipse`: main, or opposite (the other time in the orbit when the stars line up).
- `bjd_tdb`, `err_d`: middle of the eclipse and its error, in days.
- `source`: this work, or Kruse et al. 2019 (ApJS, 244, 11) for one opposite eclipse, which has no error given.

**Credit.** This work presents results from the European Space Agency (ESA) space mission Gaia. Gaia data are being processed by the Gaia Data Processing and Analysis Consortium (DPAC). It also uses K2 and TESS data from MAST. The dots in the figure are Gaia data, under CC BY-NC 3.0 IGO.
