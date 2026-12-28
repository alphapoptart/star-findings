# TOI-475 b: 26 transit times, and when to look in 2027

TOI-475 b (TIC 100608026) is about 2.3 times as wide as Earth and crosses a cool star 59 parsecs away about every 8.26 days. [Piccinini et al. 2026](https://arxiv.org/abs/2611.20785) validated it as a planet; NASA's table still lists it as a candidate, TOI-475.01. It now crosses about 36 hours earlier than the time in that table.

**Others reported this first.** This page doesn't claim the shift as a discovery.
- LcTools (A. Schmitt and colleagues) listed it in a [public table](https://sites.google.com/a/lctools.net/lctools/data-sources/revised-poi-signal-definitions-ttvs) in February 2026. Its files give a corrected average period and 14 transit times through January 2025, including the four early ones from December 2024 and January 2025.
- Evangelos Polymeras published it on [GitHub](https://github.com/bapoliss/exoplanet-candidates) on December 26, 2026 ([Zenodo copy](https://doi.org/10.5281/zenodo.25672583), December 27): 25 transits, up to 36 hours early, about 6 hours of that not a steady drift, and several possible orbits for an unseen planet.
- TESS's own processing reports for sectors 98, 107, 108 and 109 show the early transits too.

**What this page adds.** Times for the 12 transits from November 2025 to October 2026, in one table with the 14 earlier ones, all measured the same way; a check of what TESS sees at the listed times; and a forecast for early 2027. These three things weren't found in the sources checked. The TESS reports give a starting time for each of those sectors, and [Exoplanet Science Lab](https://github.com/pearsonkyle/Exoplanet-Science-Lab-data) has fitted times for the first ten transits, but its later ones follow the listed schedule and are marked low signal.

![Transit times against the listed ones, and the light at both times](figure1.png)

**The times.** 26 transits in public TESS data, from November 2018 to October 2026, are in `transit_times.csv`. Each was fitted with a transit shape and a smooth curve for the star's own changes, using TESS's 2 minute light curves (sector 87: the 200 second QLP light curve). Transit 348, on October 2, 2026, is only partly covered in the cleaned light, so its time is less certain. The transits through January 2021 match the listed times to within about 0.3 hours, because the listed period was fitted to them. After that they come early:

| TESS sectors | When | Average shift |
|---|---|---|
| 87 | December 2024 to January 2025 | 32.2 hours early |
| 98 | November 2025 to January 2026 | 34.2 hours early |
| 107 to 109 | August to October 2026 | 35.7 hours early |

No single steady period fits. The best one, 8.2566 days, misses by up to 6 hours.

**Nothing at the listed time.** TESS has good coverage at 13 of the listed times from 2024 to 2026. Stacked together they show no dip. The light there is 0.18 ± 0.10 parts per thousand brighter than its surroundings, less than twice the error, so it fits noise. At 14 measured times, treated the same way, it is 1.35 ± 0.07 dimmer.

**Forecast.** From the 2026 transits, the middle of each crossing as seen from Earth:

| Date | Time (UTC) | NASA-table time (UTC) |
|---|---|---|
| 2027 January 1 | 10:50 | January 2, 22:58 |
| 2027 January 9 | 17:04 | January 11, 05:15 |
| 2027 January 17 | 23:19 | January 19, 11:32 |
| 2027 January 26 | 05:34 | January 27, 17:50 |
| 2027 February 3 | 11:50 | February 5, 00:07 |
| 2027 February 11 | 18:05 | February 13, 06:25 |
| 2027 February 20 | 00:20 | February 21, 12:42 |
| 2027 February 28 | 06:35 | March 1, 19:00 |
| 2027 March 8 | 12:50 | March 10, 01:17 |
| 2027 March 16 | 19:06 | March 18, 07:35 |
| 2027 March 25 | 01:21 | March 26, 13:52 |

The timing isn't steady, so allow 3 hours either way. That is a judgment, not a limit. Exact numbers: BJD_TDB 2461307.8332(17) + 8.26015(51) x (N - 347), where N is the transit number in the tables. Transit 347 itself fell in a gap in the data.

The dip is only about 0.14% deep and lasts about 2.6 hours, so it needs a precise telescope. Six of these fall in a dark sky with the star well up, if they come on time: January 9 (Western Australia), January 17 and March 16 (South Africa), January 26 and March 25 (Chile), and February 3 (eastern Australia).

**How sure.** The early transits are well established: they show in TESS's cleaned and raw light, and others found them too. Why they are early isn't known. An unseen planet pulling on this one could do it, but several different orbits fit, so none is claimed here. ExoFOP lists a ground-based run on October 27, 2026, the date of an early transit, with no result posted yet.

**About this page.** This research was performed using AI tools. This has not been peer reviewed. If you see a mistake, or observe one of these dates, please open an issue.

**Files.** `transit_times.csv` (middle of each transit in BJD, TDB scale, its error, the TESS sector, and hours from the listed time), `forecast_2027.csv` and `figure1.png`.

**Credit.** This page uses public data from the TESS mission (NASA), obtained from MAST, and from the NASA Exoplanet Archive and ExoFOP. Listed times are from the NASA Exoplanet Archive candidate table: P = 8.2617663 days, T0 = BJD 2458442.48656.
