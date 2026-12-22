---
name: read-document
description: Read or extract content from PDF, DOCX, PPTX or XLSX files as searchable Markdown, scans included. Use before reading a document of more than a few pages, or a folder of them. Not for creating or editing them.
---

# Read a document

Convert once, search the Markdown, read only the pages you need.

**Open the original instead** when it has 1-3 pages (`pdfinfo FILE` gives the count), or when the job is to edit, fill in, sign or merge it.

**Sensitive documents** (IDs, birth certificates, medical, bank): ask the user before converting. Use `--private`, which keeps the text out of the library, then `--clean` when you finish.

1. Run the script next to this file, with files or folders:

   ```sh
   python3 <this skill's folder>/scripts/doc2md.py FILE_OR_FOLDER...
   ```

   It picks the tool, reuses an earlier conversion, and prints the Markdown path, page count and warnings. Exit status 3 means a file needs a decision; the output names the flag. Run `--slow` conversions in the background: OCR takes seconds per page.

2. Search the Markdown (`grep -n`), then read around the matches. `<!-- page 412 -->` starts page 412 of the original; for slides it is the slide number.

3. Look at the original page whenever the answer depends on an equation, a figure, a table whose columns look wrong, handwriting, or a page the warnings name:

   ```sh
   pdftoppm -r 110 -png -f 412 -l 412 FILE.pdf /tmp/page
   ```

   Check names, dates, grades and amounts read with OCR against the page before you use them.

Leave the originals and the library (`~/Documents/markdown-library/`, or `$DOC_LIBRARY`) in place: the user keeps both. `--forget FILE` removes one file's Markdown if it should not have been saved.
