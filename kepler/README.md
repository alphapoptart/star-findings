# Kepler's planet stars rarely have a close second star, and missed planets don't explain it

**What was already known.** Stars with planets have fewer close stellar companions than other stars. J. Wang, A. Kraus and others have measured this for Kepler since 2014. In December 2026 three people reported it with Gaia DR4 and matched stars: SinatrasC for confirmed planets (SkyDex, [December 17](https://github.com/macrogrants/skydex/blob/main/findings/gaia-dr4-hot-jupiter-outer-giant-companions.md) and [19](https://github.com/macrogrants/skydex/blob/main/findings/gaia-dr4-small-planet-cold-giant-architecture.md)), D. Semedo for TESS planet candidates ([Zenodo, December 19](https://doi.org/10.5281/zenodo.25430916)), and Richard Atkinson for confirmed planets, with Kepler and K2 stars split out ([SkyDex, December 20](https://github.com/macrogrants/skydex/blob/main/findings/followups/gaia-dr4-hot-jupiter-outer-giant-companions/hj-excess-is-two-deficits.md)). C. Ake posted [raw rates for Kepler](https://github.com/colinake/kepler-gaia-dr4). K. Sullivan and colleagues left one test for later: does Kepler's automatic check throw out planets on close double stars?

**What this adds.** A matched count for the Kepler candidates that passed the automatic check, and that test, for the search and the check together.

| Count | Found | Expected | Ratio (95% range) |
|---|---|---|---|
| Kepler, Gaia DR4 orbits of 50 to 2,000 days | 12 | 129.9 | 0.09 (0.05 to 0.16) |
| Same, with hiding effects modeled | 12 | 94.1 | 0.13 (0.07 to 0.22) |
| Same, if every companion were a twin | 12 | 46.7 | 0.26 (0.13 to 0.45) |

The Kepler team once planted simulated planets in real Kepler data. On 2,560 stars with a close companion they were found and passed at 0.97 (0.95 to 1.00) of the expected rate. For companions with orbits under 500 days it is 0.92 (0.88 to 0.97), so a small loss is possible there.

![Found divided by expected, for the counts and the simulated planets](figure1.png)

The top panel uses Semedo's definition. Four of its 28 Kepler stars have a Gaia period that matches the transit period, so they are probably eclipsing pairs. Without them the ratio is 0.18 (0.11 to 0.26), not 0.21.

**How sure.** The shortage is solid. The test is thinner for planets with short orbits, where most real candidates are: 0.87 (0.71 to 1.01) for 51 planets under 10 days. To explain the shortage it would have to be near 0.1. A second orbit list (OpenOrbit) gives 10 of 118.4, but it uses the same Gaia measurements. There are too few larger, more evolved stars to tell. This isn't a count of how common planets are.

**The 12 stars.** None has both a confirmed planet and a second star. Kepler-94 has a confirmed planet, but its companion is a planet too. Three candidates are marked as false positives. KOI-928 was published as a triple star by [J. Steffen and colleagues in 2011](https://arxiv.org/abs/1106.4530). Two more candidates, KOI-7938.01 and KOI-8085.01, couldn't stay in their listed orbits, as [Nicholas Hernandez's list](https://github.com/nichher/koi-gaia-dr4) shows. The other five are still listed as candidates, three of them with weak signals. `twelve_hosts.csv` has the details.

**About this page.** This research was performed using AI tools. This has not been peer reviewed. If you see a mistake, please open an issue.

**Files.** `counts.csv`, `recovery.csv` (the simulated planets), `twelve_hosts.csv` and `figure1.png`.

**Credit.** This work presents results from the European Space Agency (ESA) space mission Gaia. Gaia data are being processed by the Gaia Data Processing and Analysis Consortium (DPAC). It also uses Kepler data from MAST and the NASA Exoplanet Archive.
