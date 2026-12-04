# Strata

*Scrub through the history of life.* An educational app about evolution, sister to Yeas & Nays.

## Pages
- `index.html`: **Deep Time**. Scrub from 720 million years ago (Snowball Earth) to today. Zoom buttons and a "Go to" box zoom the timeline down to the last 20,000 years. The continents drift (Pangaea forms and breaks up), fossil find sites ride along on their plates, and the side panels show the period, the nearest milestone and the fossils alive at that moment.
- `morph.html`: **Morphs**. Five scrubbable sequences: human skulls (with an optional Neanderthal side branch), dinosaurs to birds, fish to four legs, land mammals to whales, and the horse family (with a foot-bone close-up). Each stage shows a real fossil photo next to the drawing. Link straight to a stage with `morph.html#skulls/erectus`.
- `compare.html`: **Then & Now**. Today's warming and carbon emissions compared with the Big Five mass extinctions, the PETM hothouse and the end of the last ice age: speed bars, a side-by-side warming chart (measured temperatures since 1850) and event cards.
- `tree.html`: **Tree of Life**. A time-scaled tree of animal life. Click any animal to trace its ancestry; scrub to see which groups were alive.

It's a plain static site (no build step). Open `index.html` in a browser, or deploy the folder to Vercel as-is.

## How it's built
- `assets/style.css`: the theme. `assets/common.js`: header, rock texture, fern drawings, photo cards and the shared time scrubber (modeled on the Yeas & Nays one).
- `assets/rigs.js` + `assets/rig.css`: the morph drawings. Each animal is a "rig": a function that draws it from numbers (braincase height, snout length, feather length…). Tweening blends the numbers. To add a stage, add an entry with its numbers to `data/sequences.js`.
- `data/sequences.js`: morph stages, facts and photo keys.
- `data/plates.js`: continent outlines plus per-plate rotations every 5 million years (0–410 Ma), built by `build/plates.py`.
- `data/life.js`: fossils through time and their find sites (tied to plates), built by `build/life.py`. Edit the list in that script to add fossils.
- `data/photos.js`: photo URLs and credits, from `build/photos_raw.json`.
- `data/climate.js`: temperature, CO₂, sea level and ice ages. `data/ancestors.js`: "your ancestor at this moment".
- `data/events.js`: milestones. `data/tree.js`: the tree of life.

## Rebuilding the data
```
pip install pygplates shapely
# plate model files: Müller et al. 2019 v2.0 (GPlately repo, Notebooks/NotebookFiles/Muller_etal_2019_PlateMotionModel_v2.0_Tectonics)
cd build
python3 plates.py <model-folder> ../data/plates.js
python3 life.py <model-folder>          # also rewrites data/photos.js from photos_raw.json
```

## Sources
- Plate motions: Müller et al. (2019), *Tectonics*, v2.0 model with the Young et al. (2019) 410–250 Ma extension, EarthByte Group, via GPlately.
- Global temperature and CO₂: PhanDA, Judd et al. (2024) *A 485-million-year history of Earth's surface temperature*, Science 385, eadk3705; data from github.com/EJJudd/PhanDA (CC BY 4.0). Built into `data/climate.js` by `build/climate.py`.
- Ice-age detail (last 5.3 million years): LR04 benthic δ18O stack (Lisiecki & Raymo 2005), EPICA Dome C temperature (Jouzel et al. 2007) and CO₂ (Bereiter et al. 2015), from the Pyleoclim package data. Built into `data/quaternary.js` by `build/quaternary.py`. Global temperature and sea level for this stretch are scaled estimates from these records (LR04: about 120 m lower sea level at the last glacial maximum; ice-core Antarctic temperature divided by 1.6 for a global value).
- Then & Now: WMO (2025 temperature, 2024 CO₂), HadCRUT5 global temperature (via Pyleoclim; `build/hadcrut.csv`), Zeebe et al. 2016 (PETM carbon release rate), Cui et al. 2021 (end-Permian release rate), Capriolo et al. 2020/2022 (end-Triassic), Tierney et al. 2020 (last ice age), Wendt et al. 2024 (CO₂ rise rate). See the sources list on the page.
- Sea level: approximate long-term curve traced from Haq & Schutter (2008), Haq (2014, 2017, 2018) and Miller et al. (2005). Ice sheets are simplified outlines.
- Geologic time scale colors and dates: International Commission on Stratigraphy chart.
- Photos: Wikimedia Commons. Only public domain, CC0 or Creative Commons attribution licenses are used, and each photo shows its photographer and license with a link to its source page.
- Dates and facts are rounded textbook values; branching times in the tree are approximate.
