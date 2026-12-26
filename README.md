# Goose Patrol website

ENG1 Assessment 2, Cohort 2 Team 3. Live site: https://sruthiksha-source.github.io/goose-meet-website/

GitHub Pages builds this site from `main`. **To publish a document, upload it with the exact name below.** The page finds the file and replaces "Not published yet" with a link. You don't edit any HTML. File names are case-sensitive.

| What | Upload to |
| --- | --- |
| Change report | `pdfs/a2/Change2.pdf` |
| Implementation | `pdfs/a2/Impl2.pdf` |
| Software testing report | `pdfs/a2/Test2.pdf` |
| User evaluation report | `pdfs/a2/Eval2.pdf` |
| Continuous integration report | `pdfs/a2/CI2.pdf` |
| Updated requirements | `pdfs/a2/Req2.pdf` |
| Updated architecture | `pdfs/a2/Arch2.pdf` |
| Updated planning | `pdfs/a2/Plan2.pdf` |
| Updated risk assessment | `pdfs/a2/Risk2.pdf` |
| Game | any `.jar` in `downloads/` (under 100 MB), or set `jar_url` in `_config.yml` |
| Screenshots | any image in `media/screenshots/` (the file name becomes the caption) |
| Gameplay video | `.mp4` or `.webm` in `media/video/` (under 100 MB) |
| Assessment 2 UML diagrams | SVGs in `diagrams/v1.0/out/` |
| Interactive Gantt chart | `gantt.html`, `plan-data/` and `Plan2-schedule.xlsx` in the root |
| Weekly plan snapshots | PNGs in `plan-diagrams/a2/snapshot-YYYY-MM-DD/` |
| JUnit results | contents of `core/build/reports/tests/test/` into `testing/results/` |
| JaCoCo coverage | contents of `core/build/reports/jacoco/test/html/` into `testing/coverage/` |
| Evaluation tasks | `pdfs/evaluation/Tasks.pdf` |
| Information sheet | `pdfs/evaluation/Information-sheet.pdf` |
| Blank consent form | `pdfs/evaluation/Consent-form.pdf` |

Never upload completed consent forms or participant data.

## Text you edit in `_data/`

| File | Holds |
| --- | --- |
| `manual_tests.yml` | Manual test cases |
| `pipelines.yml` | CI pipelines |
| `controls.yml` | Game controls |
| `snapshot_notes.yml` | Optional note under a weekly snapshot |
| `teams.yml`, `a2_reports.yml`, `a1_deliverables.yml`, `diagrams.yml` | Names, report list, diagram list |

## Before you submit

1. Set `show_slots: false` in `_config.yml`, so any empty slot hides its file path.
2. Open every link in a private window. The code repository must be visible to the markers.
3. Check that the website URLs inside the PDFs use `goose-meet-website`.

## Credits

The map and sprites come from Goose Patrol by Cohort 2 Group 6. Fonts: Jersey 15 and Atkinson Hyperlegible (licences in `assets/fonts/`).
