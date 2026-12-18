# Repository Guidelines

## Project Structure

Edit `latest-resume/ArjunKapoor_Resume_Dec_26.tex` to update the résumé. The preamble defines page layout, fonts, and reusable commands. The document body contains Education, Technical Skills, Experience, Projects, and Leadership & Positions.

Use `latest-resume/Resume_Fidelity.pdf` as a one-page, US Letter layout reference. Keep new builds separate so you can compare them with this PDF.

## Build and Preview

Install a TeX distribution with pdfLaTeX and the packages listed in the preamble. Run these commands from the workspace root.

```sh
cd latest-resume
mkdir -p build
pdflatex -halt-on-error -output-directory=build ArjunKapoor_Resume_Dec_26.tex
```

The compiler stops at the first error and writes the PDF and auxiliary files to `build/`. Repeat the last command if LaTeX requests another pass. Open the generated PDF in a local viewer.

## LaTeX Style

Use two spaces per indentation level for new macro definitions. Follow the existing camelCase naming pattern for commands. Reuse `\resumeSubheading` for entries and `\resumeItem` for bullets. Make shared spacing changes in the preamble. Escape special characters such as `\&` and `\%`.

## Validation

There is no automated test suite. After each edit, check the build log for overfull boxes and inspect the PDF for clipping, uneven spacing, and unexpected line breaks. Verify that links work and the résumé still fits on one page.

With Poppler installed, run `pdftotext build/ArjunKapoor_Resume_Dec_26.pdf -` from `latest-resume/`. Check that headings, dates, and bullets appear in reading order. Preserve the Unicode mapping settings in the preamble.

## Commits and Pull Requests

No Git history is available in this workspace. Use short, imperative commit subjects such as `Clarify project outcomes`. In pull requests, summarize the edits and report the build and layout checks. Include a PDF preview for layout changes and omit temporary build files.
