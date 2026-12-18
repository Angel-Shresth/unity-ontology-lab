# PDF sources (public, official)

The PDFs are not included in this repo. Download them from the links below into `knowledge/pdfs/public/`
under the "Save as" names; `python tools/pdf_inspect.py <file>` reproduces the text-layer check.

| Save as | Title | Publisher / date | From | Text layer (tested 2026-12-17) |
|---|---|---|---|---|
| public/health-insurance-regulation-2075.pdf | स्वास्थ्य बीमा नियमावली, २०७५ (Health Insurance Regulation) | Law Commission print; gazette 2076/02/27 BS; 1st amendment 2082/02/15 BS | https://lawcommission.gov.np/content/13089/ | Unicode **with wrong-character mapping** (न→ि, म्म→भम, र्→थ ...) |
| public/health-insurance-act-2074.pdf | स्वास्थ्य बीमा ऐन, २०७४ (Health Insurance Act) | Law Commission; 2074/07/01 BS; amended 2075, 2081 | https://lawcommission.gov.np/content/12877/ | Unicode, fewer mapping errors (द→य ...) |
| public/hib-benefit-package-3rd-amendment-2083.pdf | सुविधा थैली (तेस्रो संशोधन) (Benefit Package) | HIB, 13 Shrawan 2083 BS | https://hib.gov.np/content/317/ | pp.1-2 image; rest **English** |
| public/hib-renewal-fee-notice-2082.pdf | नवीकरण थप शुल्क सूचना (late renewal fee notice) | HIB, 11 Bhadra 2082 BS | https://hib.gov.np/content/253/ | **image only** (needs OCR) |
| public/hmis-indicators-2070.pdf | HMIS Indicators 2070 | MoHP/DoHS HMIS Section, 2070 BS | third-party mirror, thecompassforsbc.org | English tables; Nepali headings in **Preeti** legacy font |

`extracted/*.raw.txt` (not included) = pypdf output, unedited; the extraction errors are evidence for T2.
Script: `../../tools/pdf_inspect.py`.
