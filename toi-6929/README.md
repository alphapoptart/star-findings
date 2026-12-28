# TOI-6929.01: a 2014 Gaia dip points to a 21.16-day period

TOI-6929.01 (TIC 49524528) is a planet candidate about 11 times the width of Earth. No measurement of its mass was found, so it is not a confirmed planet.

**What was already known.** NASA's TESS telescope saw it cross its star twice, 719.576 days apart. The true period could be that gap divided by any whole number up to 36. The public notes already say it is probably shorter than 719.6 days, and J. F. Pagés Navarrete (arXiv:2611.03019) put 20.56 days slightly ahead. Gaia's own automatic classifier had also tagged the star as a likely transit, without giving a period. Others had used Gaia's brightness measurements to check TESS candidates before, including A. Panahi, A. Binnenfeld, F. Feng and their colleagues.

**What this adds.** Gaia DR4 shows the star 1.9% fainter on August 3, 2014, as deep as the TESS dips. Of the 36 periods, only 21.164 days puts a crossing on that date. No earlier report of this period was found as of December 28, 2026.

![TESS and Gaia brightness around the crossing](figure1.png)

**The prediction.** If the period is right, the next crossings, as seen from Earth, are centered at:

| Date | Time (UTC) | Whole crossing in a dark sky from |
|---|---|---|
| 2027 January 17 | 23:52 | southern Africa, Israel, Greece |
| 2027 February 8 | 03:46 | Canary Islands |
| 2027 March 1 | 07:40 | Chile, Florida, Texas, Arizona |
| 2027 March 22 | 11:36 | TESS (Sector 115). From the ground the full Moon is 6 degrees away |

Each lasts about 3.5 hours and dims the star by about 2%. Allow 15 minutes either way. A clear, complete run over one of these windows that shows no 2% dip would rule this period out.

Exact numbers: middle of crossing at BJD_TDB 2461444.662(3) + 21.16405(4) E. The Gaia dip is at BJD_TDB 2456873.215.

**How sure.** It rests on one Gaia visit. The search covered about 8,200 stars with published TESS candidates, of which about 1,250 had no listed period or one above 20 days. Across it, the chance that a stray dip would match this well somewhere is roughly 1 in 10.

**About this page.** This research was performed using AI tools. This has not been peer reviewed. If you observe one of these dates, please open an issue and say what you saw.

**Files.** `predicted_transits.csv` (times in BJD, TDB scale, and in UTC at Earth) and `figure1.png` (TESS and Gaia brightness around the crossing).

**Credit.** This work presents results from the European Space Agency (ESA) space mission Gaia. Gaia data are being processed by the Gaia Data Processing and Analysis Consortium (DPAC). It also uses TESS data from MAST. The Gaia points in the figure are under CC BY-NC 3.0 IGO.
