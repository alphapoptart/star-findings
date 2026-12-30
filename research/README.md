# Fieldlog | Research index

[Research notes](../README.md) · [Table checks](check.py) · [Row counts](counts.json)

This public companion covers the eight notes at [61acff4](https://github.com/alphapoptart/star-findings/tree/61acff4221a5623dae877f57649f9a45e339ffbc). Results are AI-assisted and unreviewed. Survey links locate public archives. The linked tables are derived products, and forecasts are predictions. Follow the individual notes for prior work, methods, credits and limitations.

## [Run Fieldlog locally](app/)

The local React app starts with these eight public studies. Use Node 22.12+ and run `cd research/app`, `npm install`, then `npm run dev`. Open the local URL printed by Vite. Use `npm run build` to compile it. Records stay in this browser on this origin. They are separate from the private hosted notebook. Clearing site storage removes edits. Copy or download important summaries before clearing it.

## Other investigations

| Topic | Public reference | Question still open |
|---|---|---|
| Buried rivers | [USGS](https://cmgds.marine.usgs.gov/publications/of2006-1381/html/seismic.htm) | Does a mapped depression persist on independent crossing profiles? |
| Meteor streams | [MDC](https://www.ta3.sk/IAUC22DB/MDC2007/) | Does a recurring signal survive known-shower matching? |
| Stellar streams | [Gaia](https://gea.esac.esa.int/tap-server/tap) | Does a stream survive cluster masking and injection tests? |
| Rocket sonic booms | [EarthScope](https://service.earthscope.org/fdsnws/dataselect/1/) | Is the signal coherent across stations and distinct from quiet windows? |
| Sphere spacing | [MIT](https://dspace.mit.edu/handle/1721.1/153543) · [Codes](https://spherical-codes.org/) | Which configurations improve the tabulated values? |

These are starting points. An archive link alone does not establish which inputs a run used.

## Reproduce the table checks

From the repository root run `python3 research/check.py` with Python 3.9 or later. The December 29 snapshot contains 778 data rows across 24 CSVs. The script checks counts and exclusions, seven distinct binary IDs, Kepler's main ratio and all 26 timing offsets to within 0.01 h. It does not repeat a pixel reduction or confirm a planet.

## [TIC 462870995](../tic-462870995/README.md)

Can a brown dwarf explain the 2.92-day dips?

**Reported measurements.** Gaia 4522346167489602176 · 32 TESS dips, −3.10 ± 0.05%. Period 2.9155151 ± 0.0000009 d, epoch 2459503.7876 ± 0.0003 BJD TDB.

**Test — Velocity broadening and visit controls.** Compare the 35-dwarf template with the 58 known swings, 19 visit speeds and 18 visit checks. Follow the selection cuts in the source note.

**Reported outcome.** Best swing ≈4 km/s, consistent with zero. Model-dependent 95% upper limits span 9.6–10.6 km/s. No dynamical mass.

**Interpretation.** A giant planet in a triple system is plausible. Mass is unmeasured.

**Alternative or limitation.** Brown dwarf or unresolved eclipsing pair.

**Next check.** Obtain resolved spectroscopy and a complete transit.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [Gaia](https://gea.esac.esa.int/tap-server/tap) · [ZTF](https://irsa.ipac.caltech.edu/docs/program_interface/ztf_lightcurve_api.html) · [NEOWISE](https://irsa.ipac.caltech.edu/Missions/wise.html)

[dips.csv (64)](../tic-462870995/dips.csv) · [figure_data.csv (59)](../tic-462870995/figure_data.csv) · [next_dips.csv (26)](../tic-462870995/next_dips.csv) · [swing_test.csv (58)](../tic-462870995/swing_test.csv) · [visit_speeds.csv (19)](../tic-462870995/visit_speeds.csv) · [visit_test.csv (18)](../tic-462870995/visit_test.csv)

## [TIC 27651072](../tic-27651072/README.md)

Which star produces the four-day signal?

**Reported measurements.** Gaia 653787622676756608 · 29 TESS dips, −2.6 ± 0.1%. Period 3.995294 ± 0.000004 d, epoch 2459594.1082 ± 0.0006 BJD TDB.

**Test — Independent periods, centroid and secondary eclipse.** Search TESS 2021 and 2023 separately. Scan ZTF from 3.7 to 4.3 d, hold out January 2026 and inspect phase 0.5.

**Reported outcome.** Both TESS years and ZTF recover the period. Two later dips agree. Half-phase signal +0.09 ± 0.09%. Offset 0.4 ± 1.0 arcsec.

**Interpretation.** A giant planet is possible. Erwan Tous reported the candidate first.

**Alternative or limitation.** A brown dwarf or very low mass star could produce this depth.

**Next check.** Resolve the neighbor and measure the stellar velocity.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [Gaia](https://gea.esac.esa.int/tap-server/tap) · [ZTF](https://irsa.ipac.caltech.edu/docs/program_interface/ztf_lightcurve_api.html) · [NEOWISE](https://irsa.ipac.caltech.edu/Missions/wise.html) · [PanSTARRS](https://catalogs.mast.stsci.edu/panstarrs/)

[dips.csv (60)](../tic-27651072/dips.csv) · [figure_data.csv (89)](../tic-27651072/figure_data.csv) · [next_dips.csv (26)](../tic-27651072/next_dips.csv)

## [TIC 302670750](../tic-302670750/README.md)

Can the depth scatter and a stellar blend explain the 9-day dips?

**Reported measurements.** Gaia 857180811202558336 · Seven TESS dips, −5.1% to −11.5%, mean −7.1%. Period 9.01211 ± 0.00002 d, epoch 2459261.0053 ± 0.0015 BJD TDB.

**Test — Depth scatter and independent period recovery.** Compare seven TESS depths against a constant with 1.3 percentage point errors. Search ZTF independently and inspect half phase.

**Reported outcome.** χ² 17.6 for 6 degrees of freedom. Both surveys favor 9.012 d. Centroid agrees within 0.2 pixel. Scatter exceeds nominal errors.

**Interpretation.** A body roughly 0.62 Jupiter radii across under the single-host fit.

**Alternative or limitation.** A pair of similar stars remains possible.

**Next check.** Observe a complete event and test the double-period alternative.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [Gaia](https://gea.esac.esa.int/tap-server/tap) · [ZTF](https://irsa.ipac.caltech.edu/docs/program_interface/ztf_lightcurve_api.html) · [NEOWISE](https://irsa.ipac.caltech.edu/Missions/wise.html)

[dips.csv (42)](../tic-302670750/dips.csv) · [figure_data.csv (47)](../tic-302670750/figure_data.csv) · [next_dips.csv (17)](../tic-302670750/next_dips.csv)

## [TIC 32263737](../tic-32263737/README.md)

What crosses this red dwarf every 7.13 days?

**Reported measurements.** Gaia 6318053194867128448 · Four retained TESS dips, −8.8 ± 1.0%. Period 7.128096 ± 0.000009 d, epoch 2459735.1947 ± 0.0012 BJD TDB.

**Test — Inspect exclusions and astrometric fits.** Exclude the high-sky 2022-05-07 reading from the fit. Compare the multiband depths and wobble grid against zero.

**Reported outcome.** Five TESS rows include one exclusion. No clear 7.1 d wobble. Seven of nine Gaia readings from one visit were excluded from the catalogue mean.

**Interpretation.** A transiting planet may fit. The search relaxed its two-visit criterion.

**Alternative or limitation.** A brown dwarf or unresolved stellar pair remains possible.

**Next check.** Repeat with resolved photometry and velocities accurate to 1–2 km/s.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [Gaia](https://gea.esac.esa.int/tap-server/tap) · [ZTF](https://irsa.ipac.caltech.edu/docs/program_interface/ztf_lightcurve_api.html) · [NEOWISE](https://irsa.ipac.caltech.edu/Missions/wise.html) · [SkyMapper](https://skymapper.anu.edu.au/)

[dips.csv (18)](../tic-32263737/dips.csv) · [figure_data.csv (100)](../tic-32263737/figure_data.csv) · [next_dips.csv (27)](../tic-32263737/next_dips.csv) · [wobble.csv (12)](../tic-32263737/wobble.csv)

## [TOI-6929.01](../toi-6929/README.md)

Which of 36 aliases fits TIC 49524528?

**Reported measurements.** The 2014-08-03 Gaia visit at BJD TDB 2456873.215 was 1.9% low.

**Test — Gaia timing against 36 aliases.** Divide the TESS interval by integers 1–36 and compare predicted windows to the Gaia epoch.

**Reported outcome.** Only the 21.164 d alias aligned. This relies on one visit among about 8,200 screened targets.

**Interpretation.** 21.16405(4) d with epoch 2461444.662(3) BJD TDB is a candidate ephemeris.

**Alternative or limitation.** A stray low visit or a different alias. Estimated search-wide chance coincidence ≈1 in 10.

**Next check.** Cover 2027-01-17 23:52 UTC with a 3.5 h window plus timing margin. A complete flat run sensitive to 2% would challenge the model.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [Gaia](https://gea.esac.esa.int/tap-server/tap) · [NASA](https://exoplanetarchive.ipac.caltech.edu/)

[predicted_transits.csv (5)](../toi-6929/predicted_transits.csv)

## [Seven eclipsing systems](../seven-stars/README.md)

Do the photometric dips follow the proposed Gaia orbits?

**Reported measurements.** Seven period solutions and 20 eclipse timings are tabulated. Six targets combine K2 and TESS. TIC 446044800 uses TESS alone.

**Test — Integer cycle counts across missions.** Cross-check the time intervals in eclipse_times.csv against seven_periods.csv and Gaia orbital phases. Separate primary and secondary events.

**Reported outcome.** Reported period precision improved by factors of 60–900. TIC 178942976 favors 121.7092 d over 28.95 d.

**Interpretation.** Seven likely eclipsing binaries with refined periods.

**Alternative or limitation.** Wrong cycle counts or an unrelated blended eclipse.

**Next check.** Observe the next primary events and check predicted radial velocities.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [K2](https://archive.stsci.edu/k2/) · [Gaia](https://gea.esac.esa.int/tap-server/tap)

[eclipse_times.csv (20)](../seven-stars/eclipse_times.csv) · [seven_periods.csv (7)](../seven-stars/seven_periods.csv)

## [Kepler companions](../kepler/README.md)

Can detection incompleteness account for the close-companion deficit?

**Reported measurements.** 12 observed against 129.9 expected among 2,124 Kepler hosts for 50–2,000 d orbits. OpenOrbit gives 10 vs 118.4.

**Test — Matched counts and injection recovery.** Compare counts.csv with the recovery.csv groups. Exclude hosts with only false positives, model dilution and check the all-twins case.

**Reported outcome.** 9 vs 125.9 after exclusion. Modeled expectations 94.1 and 46.7. Recovery ratio 0.97 for 2,560 stars, 0.87 for just 51 short-period cases.

**Interpretation.** The measured recovery loss appears too small to explain the deficit. The deficit itself was previously reported.

**Alternative or limitation.** Selection effects, dilution or false positives affect the comparison.

**Next check.** Reproduce matching from original catalogs and increase the short-period sample.

[Kepler](https://archive.stsci.edu/kepler/) · [K2](https://archive.stsci.edu/k2/) · [Gaia](https://gea.esac.esa.int/tap-server/tap) · [NASA](https://exoplanetarchive.ipac.caltech.edu/)

[counts.csv (9)](../kepler/counts.csv) · [recovery.csv (6)](../kepler/recovery.csv) · [twelve_hosts.csv (12)](../kepler/twelve_hosts.csv)

## [TOI-475 b](../toi-475/README.md)

How early do the measured transits arrive?

**Reported measurements.** TIC 100608026 · 26 transit times, including 12 from November 2025 through October 2026. Epoch 351 arrived 35.90 h early.

**Test — Observed minus calculated timing.** Subtract 2458442.48656 + 8.2617663 × transit number from each BJD TDB and multiply by 24. Group by sector, flag partial event 348.

**Reported outcome.** Mean shifts about −32.2 h in 87, −34.2 h in 98 and −35.7 h in 107–109. Best constant period still misses by up to 6 h.

**Interpretation.** The listed linear schedule misses later events. Others reported the drift first.

**Alternative or limitation.** A revised constant period or reduction artifact might account for some residuals.

**Next check.** Check the 2027 forecast with a ±3 h margin and update the timing model.

[TESS](https://archive.stsci.edu/missions-and-data/tess/) · [NASA](https://exoplanetarchive.ipac.caltech.edu/)

[forecast_2027.csv (11)](../toi-475/forecast_2027.csv) · [transit_times.csv (26)](../toi-475/transit_times.csv)
