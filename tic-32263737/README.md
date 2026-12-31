# TIC 32263737: a candidate dark companion, either a planet or a brown dwarf

Every 7.1281 days a small red dwarf 73 parsecs away fades by about a tenth, for about 1.4 hours. Something dark seems to cross it: a planet or a brown dwarf. The data so far lean towards a planet, but nobody has weighed it. My rough odds, a judgment and not a calculation: planet about 60%, brown dwarf or very small star about 33%, two equal small stars 1% or less, and anything else, including a false match, about 6%.

| | |
|---|---|
| Star | Gaia DR4 6318053194867128448, 2MASS J15353233-0846466, G = 17.3, about 0.14 Suns in mass and 0.17 in width |
| Position | 15h 35m 32.1s, -08° 46' 48" |
| Period | 7.128096 ± 0.000009 days |
| Middle of a dip | BJD (TDB) 2459735.1947 ± 0.0012 |

<img src="figure.png" width="100%" alt="Left: brightness near the dip. Right: Gaia's positions against the mass of the companion">

**What was seen**

| Telescope | Change in brightness |
|---|---|
| Gaia DR4, September 2019 | G -10.7 ± 0.5%, red band -13.5 ± 0.9% (that band scatters by 2%) |
| TESS, 2022 and 2025, four dips | -8.8 ± 1.0%, within 20 minutes of the middle |
| ZTF, 2021 to 2024, four images | i -11.1 ± 1.4%, r -8.2 and -8.8 ± 3.6%, g -10 ± 11% |
| SkyMapper, April 2018 | g -11.6 ± 4%, i -10.9 ± 1.7%, z -11.3 ± 2.5% |
| NEOWISE, 2014 and 2021, 3.4 microns | -8.0 and -9.1 ± 3% |

The depth is about the same from green to infrared, as a dark body would give. TESS shows no second dip half a period later (+0.6 ± 1.0%). A fifth TESS dip, on May 7, 2022, looked twice as deep (about -20%) and is left out, because the sky was about four times brighter than usual. TESS blends this star with its neighbors. Gaia, ZTF and SkyMapper see it apart from them.

**Planet or brown dwarf?**

- **Width: thin data.** A body that crosses fully is about 0.5 Jupiters wide. A Jupiter-sized body that only clips the edge also fits. The lean towards the small one rests mostly on a few NEOWISE and ZTF images. With either survey left out, about half of the fits are wider than 0.75 Jupiters. NASA's planet list, checked on December 28, 2026, held only two transiting planets wider than about 3 Earths at stars below 0.22 Suns, both about 0.85 Jupiters wide. So a half-Jupiter here needs stronger proof.
- **Mass: a weak hint.** Gaia's position readings show no 7.1-day wobble. A body of 70 Jupiter masses fits them about a fifth as well as no wobble. They say little about a light brown dwarf. The smallest kind of star fits worse still, but isn't ruled out.
- **Two small stars instead? Unlikely.** Two equal small stars that clip each other every 14.256 days would also dim the light every 7.128 days, and the shape of the dips fits them almost as well (χ² 25 against 21, lower is better). The star's color says otherwise. Each of the two would give only half the light, and stars that faint are nearly always redder. Of 467 Gaia stars within 0.1 magnitude of that faintness, 1 has this star's color to within 0.012 magnitude. Of 833 stars about as bright as this one, 340 do. The dips are also evenly spaced to within about 10 minutes. Two stars would do that only on a nearly round orbit, and most known pairs with periods like this are not on one. This test was added on December 29, 2026.
- **Both kinds are known** at small red dwarfs: TOI-6894 b is a giant planet (arXiv:2506.07931), TOI-6508 b a brown dwarf (arXiv:2502.19940).

**Weak points**

- **One Gaia visit.** The search plan asked for two. That rule was loosened during the search of about 300 stars.
- **Rejected readings.** Gaia left 7 of the 9 readings of that visit out of the star's average brightness. SkyMapper left out its i and z readings as outliers. The 2021 NEOWISE image fits the star poorly (2.4 where 1 is good), and most of NEOWISE's part in the lean rests on it.
- **Chance.** Gaia and TESS alone would agree this well by luck in about 3 of 100 such searches. ZTF, SkyMapper and NEOWISE were not used to find the period, and they show the dip at the predicted times.
- **Typed positions.** Gaia's position readings were typed over from a public viewer of ESA's archive and not compared with ESA's own file. A new fit of them returns Gaia's published distance and motion.
- **Hidden pair.** A faint eclipsing pair hidden beside the star was simulated two ways. With strict tests at most 1 in 1,000 made-up systems fit, with looser ones at most 1 in 100. No sharper image was found to check for one.
- **Earlier reports.** The paper database (SciX), ExoFOP, VSX, GitHub and the descriptions of Zenodo records showed none on December 28, 2026, and the star isn't in Fabian Juenemann's list of 46,337 dimming stars (Zenodo 25637048, version 2.1.0). SIMBAD and VizieR were offline and could not be searched. Checked again on December 29, 2026: no report found in the places that could be searched, and those two were still offline. The partner star is in two automatic lists on GitHub, with periods of 14.03 and 1.04 days (eumemic/exoplanets) and 7.15 days (Rishi943/tessa). The last is close to this one, but its dip falls 2.6 days after this star's dip in the same month of TESS data, so it is not the same signal. EMONT, a list of 100,000 eclipsing stars (Zenodo 24886983), was read on December 30, 2026, and the star isn't in it.
- **No astronomer has checked this.**

**Already public.** The star's brighter partner, TIC 32263735, sits 31.6 arcseconds away. The two are listed as a wide pair in github.com/derek/transit-trials, and Gaia DR4 lists a 112.6-day orbit for the partner. Others paired Gaia's brightness readings with TESS before: Panahi and colleagues (arXiv:2205.10197), Binnenfeld and colleagues (arXiv:2612.03385).

**Next dips.** Middle as seen from Earth, 2027, ± 8 minutes. The whole dip falls in a dark sky, with the star 30 degrees up or more.

| UTC | From |
|---|---|
| February 9, 10:30 | Florida (dawn is near) |
| March 31, 07:54 | Florida, Texas, Chile |
| April 7, 10:58 | Texas, Arizona, Hawaii |
| May 20, 05:23 | Florida, Texas, Arizona, Chile |

A clean dip would show a flat bottom for a small body or a pointed one for a body at the edge. Speeds good to 1 to 2 km/s would show a heavy brown dwarf: 70 Jupiter masses swing the star by about 21 km/s each way. Two equal stars would show two sets of lines, each moving by up to 26 km/s each way. A clear run from an hour before to an hour after, with no dip, would rule this out.

**How this was made.** This research was performed using AI tools. It has not been peer reviewed. If you observe a dip or see a mistake, please open an issue.

**Files.** `dips.csv` (each reading in a dip), `next_dips.csv` (to August 2027), `wobble.csv`, `figure_data.csv`. TESS depths may be off by 10 to 20% of their size, because nearby stars blend into its pixels.

**Credit.** Papers for the data: Gaia Collaboration et al. 2016 and 2026 (arXiv:2612.06191); Masci et al., PASP 131, 995 (ZTF); Onken et al. 2024, PASA 41, 61, doi 10.25914/5M47-S621 (SkyMapper DR4); Mainzer et al. 2014, ApJ 792, 30 (NEOWISE); Skrutskie et al. 2006, AJ 131, 1163 (2MASS); Christiansen et al. 2025, Planetary Science Journal (NASA Exoplanet Archive). The Gaia points in the tables and figure are under CC BY-NC 3.0 IGO.

This work has made use of data from the European Space Agency (ESA) mission Gaia (https://www.cosmos.esa.int/gaia), processed by the Gaia Data Processing and Analysis Consortium (DPAC, https://www.cosmos.esa.int/web/gaia/dpac/consortium). Funding for the DPAC has been provided by national institutions, in particular the institutions participating in the Gaia Multilateral Agreement.

This paper includes data collected with the TESS mission, obtained from the MAST data archive at the Space Telescope Science Institute (STScI). Funding for US Institutions for the TESS mission is provided by the NASA Explorer Program. STScI is operated by the Association of Universities for Research in Astronomy, Inc., under NASA contract NAS5–26555.

Based on observations obtained with the Samuel Oschin Telescope 48-inch and the 60-inch Telescope at the Palomar Observatory as part of the Zwicky Transient Facility project. ZTF is supported by the National Science Foundation under Grants No. AST-1440341 and AST-2034437 and a collaboration including current partners Caltech, IPAC, the Oskar Klein Center at Stockholm University, the University of Maryland, University of California, Berkeley, the University of Wisconsin at Milwaukee, University of Warwick, Ruhr University, Cornell University, Northwestern University and Drexel University. Operations are conducted by COO, IPAC, and UW.

The national facility capability for SkyMapper has been funded through ARC LIEF grant LE130100104 from the Australian Research Council, awarded to the University of Sydney, the Australian National University, Swinburne University of Technology, the University of Queensland, the University of Western Australia, the University of Melbourne, Curtin University of Technology, Monash University and the Australian Astronomical Observatory. SkyMapper is owned and operated by The Australian National University's Research School of Astronomy and Astrophysics. The survey data were processed and provided by the SkyMapper Team at ANU. The SkyMapper node of the All-Sky Virtual Observatory (ASVO) is hosted at the National Computational Infrastructure (NCI). Development and support of the SkyMapper node of the ASVO has been funded in part by Astronomy Australia Limited (AAL) and the Australian Government through the Commonwealth's Education Investment Fund (EIF) and National Collaborative Research Infrastructure Strategy (NCRIS), particularly the National eResearch Collaboration Tools and Resources (NeCTAR) and the Australian National Data Service Projects (ANDS).

This publication makes use of data products from the Near-Earth Object Wide-field Infrared Survey Explorer (NEOWISE), which is a joint project of the Jet Propulsion Laboratory/California Institute of Technology and the University of California Los Angeles. NEOWISE is funded by the National Aeronautics and Space Administration.

This publication makes use of data products from the Two Micron All Sky Survey, which is a joint project of the University of Massachusetts and the Infrared Processing and Analysis Center/California Institute of Technology, funded by the National Aeronautics and Space Administration and the National Science Foundation.

This research has made use of the NASA Exoplanet Archive, which is operated by the California Institute of Technology, under contract with the National Aeronautics and Space Administration under the Exoplanet Exploration Program.

This research has made use of the NASA/IPAC Infrared Science Archive, which is funded by the National Aeronautics and Space Administration and operated by the California Institute of Technology.
