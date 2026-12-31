# TIC 462870995: a transiting giant planet candidate in a triple star system

Every 2.9155 days a small orange dwarf 217 parsecs away fades by about 3% for 1.8 hours. TESS, ZTF and Gaia all see the dips on this star. Their shape fits a dark body about 1.07 Jupiters wide. Two fainter stars at the same distance move through space with it.

**Nobody has measured the body's mass.** A brown dwarf is the main rival to a planet. Gaia's averaged spectrum puts the body below about 75 Jupiter masses, by a rough, home-made method described below. That makes a star unlikely, but doesn't rule one out. It can't tell a planet from a brown dwarf.

**Still missing:** a mass, a whole dip watched by one large telescope, a sharp image and an ordinary spectrum.

| | |
|---|---|
| Star | Gaia DR4 4522346167489602176, 2MASS J18305816+1646240, G = 14.43, J2000 18:30:58.2 +16:46:24 |
| Its size | mass 0.61 ± 0.02 and width 0.63 ± 0.02 Suns, from its infrared brightness |
| Period | 2.9155151 ± 0.0000009 days |
| Middle of a dip | BJD (TDB) 2459503.7876 ± 0.0003 |
| Whole dip | 1.84 hours, with a nearly flat bottom of about 0.9 hours |
| Width of the body | 1.07 Jupiters (95% range 0.99 to 1.16) on a round orbit, up to 1.23 on a stretched one |

![Dips in TESS, ZTF and Gaia, and the swing test on known binaries](figure.png)

## What was seen

| Telescope | Change in brightness, within 30 minutes of the middle |
|---|---|
| TESS, 2020 to 2024 | -3.10 ± 0.05%, 32 dips, each one low, with the light of neighboring stars removed |
| ZTF, 2018 to 2025 | green -3.4 ± 0.5% (8 images), red -2.8 ± 0.3% (14) |
| Gaia DR4, two visits, 2016 and 2017 | -1.7 and -1.4% on the way into the dip, 37 and 39 minutes before the middle. Its usual scatter is 0.15% |
| NEOWISE, four images, 2017 to 2023 | 3.4 microns -2.1 ± 1.0%, 4.6 microns -5.8 ± 1.4% |

- **Right star.** Two stars about as bright lie 15 to 16 arcseconds away, inside one TESS pixel. ZTF separates them, and they stay flat to within 0.3%. TESS can't separate them, so its images were fitted together with the stars that Gaia lists nearby, and the neighbors' light was taken out of the TESS depth above. With that light left in, the dips would look much shallower.
- **No second dip.** Half an orbit later TESS shows +0.13 ± 0.05% and ZTF -0.2 ± 0.2%.

## The three stars

| | Apart | G | Mass, from brightness | Speed across the sky, against the main star | Escape speed |
|---|---|---|---|---|---|
| Gaia DR4 4522346163190806400 | 5.15 arcsec, about 1,100 au | 18.31 | about 0.21 Suns | 0.80 ± 0.07 km/s | 1.1 km/s |
| Gaia DR4 4522345961331163648 | 24.0 arcsec, about 5,200 au | 16.58 | about 0.38 Suns | 0.42 ± 0.03 km/s | 0.6 km/s |

All three share a distance within the errors. The two speeds are low enough for a bound system, though the line-of-sight speeds are unknown. The nearer companion gives only 2.8% of the light in Gaia's band, so it can't cause a 3% dip.

## Two equal stars?

Two matching stars circling every 5.83 days could give a dip every 2.9155 days. Three things argue against that:

- Their dip would be V-shaped. That fits worse by about 60 in chi-square, or about 40 to 50 after allowing for uneven noise.
- Alternate dips are equal in TESS, -3.08 ± 0.07% and -3.12 ± 0.07%.
- The pair would be about twice as bright as a single star of this color. This star is slightly fainter than the middle of 51 like it.

## The mass limit, and how to repeat it

A heavy companion swings the star back and forth and Doppler-shifts its lines. For stars this faint, Gaia DR4 shifts all visits by one common speed before averaging them (`combination_method` = 2 in `rvs_mean_spectrum`). So any swing stays in the averaged spectrum as smeared lines.

1. **Spectrum.** Gaia's averaged spectrum of this star: 46 visits, about 11 in signal to noise per pixel, fitted from 848 to 869 nm.
2. **Template.** The weighted average of 35 single dwarfs of like color in the same part of the sky. The cuts are BP-RP 1.45 to 2.05, absolute G 6.3 to 8.6, parallax above 2 mas, G_RVS brighter than 12.8, RUWE below 1.3 and velocity error below 1.3 km/s.
3. **Model.** The template is averaged over the speeds of a round orbit, then fitted with a shift, a curved baseline and, in the looser version, a free line depth. The orbit's clock comes from the dips. The spectrum table says that 46 visits went in, but not which. The looser version draws 46 at random from the 97 dates of Gaia's brightness readings.
4. **Result.** The best swing is about 4 km/s, no different from zero. The 95% limit is 9.6 to 10.6 km/s across the versions, or 51 to 57 Jupiter masses.

**Tests on stars with a known swing**

- **Five brighter binaries.** Gaia's orbits give 6, 14, 18, 37 and 124 km/s, and the smear gives 5, 15, 15, 50 and 110. They are bigger or hotter than this star, so this is a weak test.
- **58 orange and red dwarfs with Gaia orbits** (`swing_test.csv`), each measured with a round orbit. The method follows the known swings but often reads high above 20 km/s. Near 15 km/s it often reads low. In the looser version, its 95% limit fell below Gaia's value for 12 of the 58, where about 3 are expected. So the limit above is too tight.
- **Correction.** The first 34 of these stars suggested adding 3 km/s. The other 24 were added afterward as a check, and the wider limit held for all 24 in the looser version and 23 in the stricter one. The looser one holds for 55 of the 58. For this star that gives **13.6 km/s, or about 75 Jupiter masses**. Treat it as roughly a 95% limit.
- **A direct count.** Of the 30 with swings of 13 to 19 km/s, one looked as still as this star.
- **Added swings.** Thirty single stars were smeared by 13 km/s and given this star's noise, four times each. None of the 120 looked as still as this star does. At 10 km/s, 2% did.

**What it means.** A star of 80 Jupiter masses would swing this one by 14.6 km/s, and that fits worse by about 8 to 11 in chi-square. A star is unlikely but not ruled out: a body of 80 to 100 Jupiter masses could also be this wide. A body of 13 Jupiter masses gives 2.5 km/s, and one like Jupiter 0.2 km/s. Neither would show.

**Assumptions.** A round orbit seen edge on, lines as sharp as the template's, and no light from the companion. A naturally sharper-lined star could hide some swing. If the star spins in step with the orbit, as close pairs often do, it turns at about 11 km/s, and that would smear the lines too.

**A second look, with single visits.** Gaia also lists a velocity for each visit. Only 19 of this star's 46 are marked valid. Lined up with the dip clock, they give a swing of **2.6 ± 7 km/s**, so none is seen (`visit_speeds.csv`). The method was written down before the velocities were read.

- **The limit is weaker:** 16 km/s at 95%, or about 90 Jupiter masses. With 500 random clocks the answers scatter by 9 km/s, not 7. Allowing for that gives about 19 km/s, or **about 110 Jupiter masses**. So this can't rule out a small star either.
- **Test on 18 known binaries** with swings of 12 to 19 km/s (`visit_test.csv`): each swing came out within 2 km/s of Gaia's, and no limit fell below it. That is partly circular, because Gaia's orbits come from the same velocities. Cut down to 19 visits and made as noisy as this star, they gave a limit below the true swing 4% of the time.
- **Noise.** The velocities scatter more than their errors allow, by about 15 km/s. Eight of 39 similar single stars scatter at least as much. A term that should be zero came out at 10.7 ± 6.1 km/s.

Both limits use the same Gaia visits, so they aren't independent. The averaged spectrum's limit of about 75 is the tighter one.

## Weak points

- The mass limit is not a published method, and no expert has checked it. The test stars mostly have wider orbits and cleaner spectra than this star.
- The 4.6 micron dip is 2 sigma deeper than the others. It rests on four images.
- The body's width follows the star's width. With that left free, the body is 0.89 to 1.15 Jupiters wide.
- Old brown dwarfs can be nearly this wide.

**Would it be unusual?** NASA's planet table (December 28, 2026) lists 43 transiting planets wider than 0.8 Jupiters, with periods under 10 days, around ordinary stars below 0.66 Suns. So the type is known. Thirteen of those entries list a second star and none a third, but the table can miss faint companions.

## Earlier reports

No public report was found on December 28, 2026, in ExoFOP, NASA's list of TESS candidates, the variable star index (VSX), Gaia DR4's eclipse, transit, orbit and mass tables, Zenodo's descriptions, arXiv or GitHub.

An automatic search listed these dips earlier, under the number of a star 15 arcseconds away: TIC 462870985, 2.9127 days, in the Planodia project's unchecked results for TESS sector 53 (Zenodo 23681058, October 27, 2026). It does not call them a planet and does not name this star. This credit was added on December 30, 2026.

The paper database (SciX, full text) and Fabian Juenemann's list of stars that change suddenly in Gaia DR4 (Zenodo 25637048, version 2.1.0) were searched on December 28, 2026, and neither has a report of this star.

**SIMBAD and VizieR, two large star databases, were offline on December 28, 2026, so this star has not been checked there.** Also not searched: LAMOST and ATLAS.

**Others doing this work.** Panahi and colleagues (arXiv:2205.10197) and Binnenfeld and colleagues (arXiv:2612.03385) look for transiting planets in Gaia's brightness readings. The MANGOS team (arXiv:2510.11528) finds giant planets around low-mass stars.

## What would settle it: observers wanted

- **Two or three new velocities**, good to about 0.5 km/s, at different points of the orbit. A brown dwarf of 13 Jupiter masses or more swings the star by at least 2.5 km/s. Weighing a planet like Jupiter needs velocities good to about 0.05 km/s.
- **One whole dip in two colors.** The depth should match in both.

| Middle of the dip, UTC (± 3 minutes) | Whole dip with the Sun 12 degrees down and the star 30 degrees up |
|---|---|
| 2027 March 30, 14:00 | Hawaii |
| 2027 April 5, 09:56 | Texas, Arizona |
| 2027 April 8, 07:54 | Florida |
| 2027 April 14, 03:50 | Canary Islands |
| 2027 May 10, 09:33 | Texas, Arizona, California |
| 2027 May 13, 07:31 | Florida, Texas, Arizona |

Until late February the star is too close to the Sun. Parts of dips come earlier: February 26 at 12:21 (Texas, Arizona, California) and March 1 at 10:20 (Florida). More dates are in `next_dips.csv`.

**How this was made.** This research was performed using AI tools. No astronomer has checked it, and it has not been peer reviewed. If you observe a dip or see a mistake, please open an issue.

**Files.** `dips.csv` (each dip or image), `next_dips.csv`, `swing_test.csv` (the 58 binaries), `visit_speeds.csv` (this star's 19 velocities), `visit_test.csv` (the 18 binaries), `figure_data.csv`.

**Credit.** The star's mass and width use the formulas of Mann and colleagues (arXiv:1811.06938, Table 6, and arXiv:1501.01635, Table 1). How Gaia averages its spectra: arXiv:2612.05093. Gaia points: CC BY-NC 3.0 IGO. The single-visit velocities were read at Gaia@AIP, a service of the Leibniz Institute for Astrophysics Potsdam (https://doi.org/10.17876/gaia/dr.4/110).

- This work has made use of data from the European Space Agency (ESA) mission Gaia (https://www.cosmos.esa.int/gaia), processed by the Gaia Data Processing and Analysis Consortium (DPAC, https://www.cosmos.esa.int/web/gaia/dpac/consortium). Funding for the DPAC has been provided by national institutions, in particular the institutions participating in the Gaia Multilateral Agreement. Gaia Collaboration et al. 2016, "The Gaia mission", and 2026, "Gaia Data Release 4: content and properties" (arXiv:2612.06191).
- This paper includes data collected with the TESS mission, obtained from the MAST data archive at the Space Telescope Science Institute (STScI). Funding for US Institutions for the TESS mission is provided by the NASA Explorer Program. STScI is operated by the Association of Universities for Research in Astronomy, Inc., under NASA contract NAS5–26555.
- Based on observations obtained with the Samuel Oschin Telescope 48-inch and the 60-inch Telescope at the Palomar Observatory as part of the Zwicky Transient Facility project. ZTF is supported by the National Science Foundation under Grants No. AST-1440341 and AST-2034437 and a collaboration including current partners Caltech, IPAC, the Oskar Klein Center at Stockholm University, the University of Maryland, University of California, Berkeley, the University of Wisconsin at Milwaukee, University of Warwick, Ruhr University, Cornell University, Northwestern University and Drexel University. Operations are conducted by COO, IPAC, and UW. Masci et al., PASP 131, 995.
- This publication makes use of data products from the Near-Earth Object Wide-field Infrared Survey Explorer (NEOWISE), which is a joint project of the Jet Propulsion Laboratory/California Institute of Technology and the University of California Los Angeles. NEOWISE is funded by the National Aeronautics and Space Administration. Mainzer et al. 2014, ApJ, 792, 30.
- This publication makes use of data products from the Two Micron All Sky Survey, which is a joint project of the University of Massachusetts and the Infrared Processing and Analysis Center/California Institute of Technology, funded by the National Aeronautics and Space Administration and the National Science Foundation. Skrutskie et al. 2006, AJ, 131, 1163.
- This research has made use of the NASA Exoplanet Archive, which is operated by the California Institute of Technology, under contract with the National Aeronautics and Space Administration under the Exoplanet Exploration Program. Christiansen et al. 2025, Planetary Science Journal, 6, 186.
- This research has made use of the NASA/IPAC Infrared Science Archive, which is funded by the National Aeronautics and Space Administration and operated by the California Institute of Technology.
- This research has made use of the Exoplanet Follow-up Observation Program (ExoFOP; DOI: 10.26134/ExoFOP5) website, which is operated by the California Institute of Technology, under contract with the National Aeronautics and Space Administration under the Exoplanet Exploration Program.
- The International Variable Star Index (VSX): Watson, Henden and Price 2006, Society for Astronomical Sciences Annual Symposium, 25, 47.
