# TIC 302670750: a candidate planet crossing a red dwarf of 0.23 Suns every 9.01 days

Every 9.0121 days a small red dwarf 162 parsecs away fades by about 7% for about two hours. The dips appear in the data of four telescopes. Their shape fits a dark body about 0.62 Jupiters (7 Earths) wide, between Neptune and Saturn in size. It has not been weighed, and a pair of equal small stars is not ruled out.

**Still missing:** a mass, a whole dip watched from start to end, a sharp image and a spectrum.

| | |
|---|---|
| Star | Gaia DR4 857180811202558336, G = 17.5, J2000 10:55:10.7 +57:20:11, mass 0.226 ± 0.010 and width 0.252 ± 0.010 Suns |
| Period | 9.01211 ± 0.00002 days |
| Middle of a dip | BJD (TDB) 2459261.0053 ± 0.0015 |
| Whole dip | about 1.95 hours |
| Width of the body | 0.62 Jupiters (95% range 0.57 to 0.68), if the star's width is right |

![Brightness around the dip in TESS, ZTF, Gaia and NEOWISE](figure.png)

**What was seen**

| Telescope | Change in brightness, within 36 minutes of the middle |
|---|---|
| TESS, 2020, 2022 and 2024 | -7.1% on average, seven dips, each one low, from -5.1 to -11.5% (see below) |
| ZTF, 2018 to 2023 | green -9 ± 4% (7 images), red -7.1 ± 1.0% (14), near-infrared -5.1 ± 0.8% (5) |
| Gaia DR4, one visit, May 2017 | G -7.7 ± 0.6%, red band -6.9 ± 1.1% |
| NEOWISE, three images, 2016 to 2024 | 3.4 microns -7.9 ± 2.4%, 4.6 microns -9 ± 5% |

The seven TESS dips differ from each other more than their errors of 1.3% each allow (chi-square 17.6 for 6 degrees of freedom, about a 0.7% chance). So the error of the TESS average is about 0.8%, not the 0.5% those errors alone give.

TESS alone and ZTF alone each pick the 9.012-day period. No second dip appears half an orbit later (TESS +1.0 ± 0.5%). In TESS the missing light sits on this star to within 0.2 pixel. Shallower dips in a first reduction of the 2020 TESS data were a processing effect, and fitting the star's own light removed it.

**Planet or stars?** Each number is how much chi-square rises when that explanation replaces the planet, at its best fit. Higher is worse. (Chi-square here is minus twice the log likelihood.)

- **Main rival: two equal small stars** circling every 18.02 days and clipping each other twice per orbit. That gives the same dip every 9.01 days. Worse by 19 on a round orbit, 10 on a stretched one and 9 with a third star's light added. So the shape favors the planet by about 3 sigma, or less given the spread in the TESS dips above, which is not proof.
- **A wide body clipping the star's edge**, such as a brown dwarf 0.9 Jupiters wide. Worse by 28, or 14 on a stretched orbit.
- **A wider star would mean a wider body.** With the star's width left free, the body is 0.60 to 0.82 Jupiters wide (68% range), with about one chance in ten of more than 0.9.

**Weak points**

- The dips are averages of scattered images. No one has seen a flat bottom directly.
- Gaia caught one dip. It left 3 of the 9 readings in that visit out of the star's average.
- ZTF's red dips look deeper than its near-infrared ones, by less than 2 sigma. A real color difference would point to stars.
- ZTF's green images are noisy, about 10% each. One more, on January 1, 2021, was left out as a bad image: it shows this star 53% too bright and other stars this faint about 60% too bright.

**Would it be unusual?** NASA's planet table (December 28, 2026) lists four transiting planets wider than 0.35 Jupiters around stars below 0.32 Suns in mass: TOI-1227 b, TOI-6894 b, TOI-6478 b and TOI-3884 b.

**Earlier reports.** No public report found on December 28, 2026, in ExoFOP, the variable star index (VSX), Gaia DR4's eclipse, transit and orbit tables, Zenodo's descriptions, arXiv, GitHub, the paper database (SciX) or Fabian Juenemann's list of 46,337 stars that change suddenly in Gaia DR4 (Zenodo 25637048, version 2.1.0). SIMBAD and VizieR could not be searched: their main site is offline, and the mirrors tried gave no result.

**Others doing this work.** Panahi and colleagues (arXiv:2205.10197) and Binnenfeld and colleagues (arXiv:2612.03385) found transiting planets and candidates in Gaia's brightness readings and checked them with TESS. The GEMS survey (Kanodia and colleagues, arXiv:2402.04946) looks for giant planets around red dwarfs.

**What would settle it: observers wanted**

- **One clean dip in two colors**, on a telescope of about 1 meter. A planet gives a flat bottom and nearly the same depth in both. Two stars clipping each other give a V. A 0.4 to 0.6 meter telescope could confirm the dip itself.
- **Two spectra, taken days apart.** Two equal stars would show two sets of lines, each swinging by about 27 km/s. A brown dwarf of 40 Jupiter masses would swing the star by about 10 km/s, and a planet like Saturn by about 0.08 km/s.

| Middle of the dip, UTC (± 15 minutes) | Whole dip with the Sun 12 degrees down and the star 30 degrees up |
|---|---|
| 2026 December 31, 09:13 | Florida, Texas, Arizona, California |
| 2027 January 9, 09:30 | Florida, Texas, Arizona, California |
| 2027 January 18, 09:47 | Florida, Texas, Arizona, California |
| 2027 January 27, 10:04 | Florida, Texas, Arizona, California, Hawaii |

Please watch for four hours if the sky stays dark. A clear run over the whole time with no dip would rule this signal out. Later dates are in `next_dips.csv`.

**How this was made.** This research was performed using AI tools. No astronomer has checked it, and it has not been peer reviewed. If you observe a dip or see a mistake, please open an issue.

**Files.** `dips.csv` (each reading in a dip), `next_dips.csv`, `figure_data.csv`. TESS depths may be off by about a tenth of their size, because nearby stars blend into its pixels.

**Credit.** The star's mass and width use the formulas of Mann and colleagues (arXiv:1811.06938, arXiv:1501.01635). Gaia points: CC BY-NC 3.0 IGO.

- This work has made use of data from the European Space Agency (ESA) mission Gaia (https://www.cosmos.esa.int/gaia), processed by the Gaia Data Processing and Analysis Consortium (DPAC, https://www.cosmos.esa.int/web/gaia/dpac/consortium). Funding for the DPAC has been provided by national institutions, in particular the institutions participating in the Gaia Multilateral Agreement. Gaia Collaboration et al. 2016, "The Gaia mission", and 2026, "Gaia Data Release 4: content and properties" (arXiv:2612.06191).
- This paper includes data collected with the TESS mission, obtained from the MAST data archive at the Space Telescope Science Institute (STScI). Funding for US Institutions for the TESS mission is provided by the NASA Explorer Program. STScI is operated by the Association of Universities for Research in Astronomy, Inc., under NASA contract NAS5–26555.
- Based on observations obtained with the Samuel Oschin Telescope 48-inch and the 60-inch Telescope at the Palomar Observatory as part of the Zwicky Transient Facility project. ZTF is supported by the National Science Foundation under Grants No. AST-1440341 and AST-2034437 and a collaboration including current partners Caltech, IPAC, the Oskar Klein Center at Stockholm University, the University of Maryland, University of California, Berkeley, the University of Wisconsin at Milwaukee, University of Warwick, Ruhr University, Cornell University, Northwestern University and Drexel University. Operations are conducted by COO, IPAC, and UW. Masci et al., PASP 131, 995.
- This publication makes use of data products from the Near-Earth Object Wide-field Infrared Survey Explorer (NEOWISE), which is a joint project of the Jet Propulsion Laboratory/California Institute of Technology and the University of California Los Angeles. NEOWISE is funded by the National Aeronautics and Space Administration. Mainzer et al. 2014, ApJ, 792, 30.
- This publication makes use of data products from the Two Micron All Sky Survey, which is a joint project of the University of Massachusetts and the Infrared Processing and Analysis Center/California Institute of Technology, funded by the National Aeronautics and Space Administration and the National Science Foundation. Skrutskie et al. 2006, AJ, 131, 1163.
- This research has made use of the NASA Exoplanet Archive, which is operated by the California Institute of Technology, under contract with the National Aeronautics and Space Administration under the Exoplanet Exploration Program. Christiansen et al. 2025, Planetary Science Journal.
- This research has made use of the NASA/IPAC Infrared Science Archive, which is funded by the National Aeronautics and Space Administration and operated by the California Institute of Technology.
