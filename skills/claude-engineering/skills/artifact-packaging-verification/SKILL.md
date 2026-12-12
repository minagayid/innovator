---
name: artifact-packaging-verification
description: Use when a set of deliverable files must be packaged, uploaded, or handed over and claimed complete; covers deliverable inventories, stub/placeholder detection, open-and-verify of every file, bundle size and file-count limits, checksum/size verification after upload, manifest discipline, and empty-file traps.
---

# Artifact Packaging & Verification

## Purpose

"Done" is a claim about files, and files lie in predictable ways:
the placeholder that was never replaced, the zero-byte export, the
archive that silently dropped a directory, the upload that truncated
at a size limit, the bundle that contains last week's version. This
skill turns completion into a mechanical verification: build the
inventory of what must exist, open and exercise every item the way
its consumer will, package within known limits, and verify the
package again after it lands at its destination. Nothing is
complete because a process exited 0 or an agent said so.

Core principles:

1. **The inventory is the contract.** Completion means every item
   on a written deliverable list exists, is non-trivial, and works
   — not that some files exist in roughly the right place.
2. **Open every file.** A file that has not been re-opened and
   read back after writing is unverified, however confident the
   writer was.
3. **Exercise, don't eyeball.** Run the code, render the document,
   parse the data, unzip the archive. The consumer's operation is
   the test.
4. **Verify at the destination, not the source.** Uploads truncate,
   syncs lag, and limits reject silently. The copy that counts is
   the one the grader/user will open.
5. **The manifest travels with the bundle.** A list of contents
   with sizes (and checksums where feasible) lets any later reader
   detect loss or corruption without trusting memory.

## When to use

- Before submitting, uploading, or handing over any multi-file
  deliverable: report bundles, code packages, datasets, design
  packages, release artifacts.
- When an automated agent or pipeline produced the files and its
  completion claim needs independent checking.
- When a destination imposes limits: maximum bundle size, file
  count, per-file size, allowed formats, naming rules.
- After moving artifacts between machines or storage systems,
  where silent truncation or partial sync is possible.
- Whenever a previous handover turned out to contain stubs, empty
  files, or stale versions.

Pair it with **long-run-supervision** (getting artifacts safely off
the producing host) and **evidence-first-verification** (proving the
contents are correct, not merely present). This skill proves the
package is complete and intact; it does not prove the engineering
inside it is right.

## Inputs needed

- The deliverable inventory: exact file names/paths, formats, and
  what each must contain (sections, sheets, entries, entry points).
  If no inventory exists, write one from the requirements before
  packaging — packaging without an inventory is just zipping a
  folder and hoping.
- Destination constraints: total size limit, file-count limit,
  per-file limits, format restrictions, naming/path rules, and how
  the destination reports what it received.
- The consumer's access pattern: how the files will be opened,
  run, parsed, or graded, so verification can replicate it.
- Known stub markers for the project (TODO, TBD, placeholder text,
  template boilerplate, dummy data values) to scan for.

## Method

### 1. Build the inventory before touching the files

- List every required deliverable with: path, format, minimum
  plausible size, required contents (sections/keys/sheets), and
  how it will be verified. Include supporting files people forget:
  README/manifest, data files code depends on, licences, figure
  sources.
- Mark each item required or optional. Optional items that are
  absent must be disclosed as absent, not silently missing.
- Note version identity: which run/build/date each file should
  come from, so a stale file from a previous iteration is
  detectable (timestamp, version string inside the file, or
  checksum against the producing run's record).

### 2. Inventory check: presence, size, freshness

- List the actual output directory recursively (names, sizes,
  timestamps) and diff it against the inventory. Investigate both
  directions: missing items **and** unexpected extras (scratch
  files, duplicates, `final_v2_REAL` variants that create ambiguity
  about which file is authoritative).
- Flag every zero-byte and implausibly small file. An empty file
  with the right name is the most dangerous artifact in a bundle:
  it passes presence checks and fails the consumer. Set a minimum
  plausible size per item in the inventory and enforce it.
- Check freshness: timestamps consistent with the producing run,
  no file older than the inputs it supposedly derives from. A
  deliverable older than its source data is a stale copy until
  proven otherwise.

### 3. Stub and placeholder detection

- Scan text-bearing files for stub markers: TODO, TBD, FIXME,
  "placeholder", "lorem ipsum", "to be completed", template
  headings with no body, bracketed fields like `[insert value]`,
  and project-specific dummy values (0.0, 999, "example.com",
  sample names).
- Check for structural stubs that text search misses: a document
  whose sections exist but contain one generic sentence each; a
  spreadsheet with headers and no data rows; code whose functions
  return constants or raise not-implemented; a results file with
  the schema but a single example row.
- Check cross-references: figures/tables cited in text exist in
  the bundle; links and file paths referenced by code or docs
  resolve inside the package, not to the producer's local disk.
- Any stub found in a required item means the item is not done,
  however polished the rest is. Record it, fix or disclose — never
  ship it silently hoping the consumer won't open that file.

### 4. Open-and-verify every file

- Re-open each deliverable fresh (not from the writer's buffer or
  memory) and read it back: parse JSON/YAML/CSV, load the
  spreadsheet and check sheet names and row counts, open the PDF
  and count pages, unzip the archive and list contents.
- Exercise executable deliverables the way the consumer will: run
  the entry point, run the test suite if present, import the
  module, execute the notebook top-to-bottom in a clean state.
  "It ran during development" is not verification of the packaged
  copy.
- Render visual deliverables and look at them: drawings, slides,
  plots, formatted documents. Check for blank pages, clipped
  content, missing fonts/images, overlapping text, and default
  template styling that signals an unfinished export.
- Verify internal consistency spot-checks: totals match their
  parts, counts in the summary match rows in the data, numbers in
  the report match numbers in the results file. Packaging is the
  last chance to catch a bundle whose parts disagree.

### 5. Package within limits

- Confirm destination limits before packaging, from the
  destination's own documentation or UI — not from memory of a
  similar system: total bundle size, file count, per-file size,
  path length, allowed characters, compression format accepted.
- Measure the bundle as the destination will: compressed size if
  it limits the upload, uncompressed if it limits extraction,
  file count including hidden files and directory entries.
- If over a limit, reduce deliberately: exclude scratch/cache/
  dependency directories, compress media, split into multiple
  bundles with a manifest tying them together. Never let the
  destination silently drop the overflow — a truncated bundle
  that "uploaded successfully" is a classic silent failure.
- Use clean, explicit paths inside the archive: no absolute paths,
  no `../` escapes, no machine-specific usernames, one clear root
  structure matching the inventory.
- Exclude secrets and credentials from the bundle by default:
  environment files, keys, tokens, local config. Scan the file
  list for them explicitly; packaging is a common leak path.

### 6. Manifest discipline

- Generate a manifest file inside the bundle (and keep a copy
  outside it): every file's path, size in bytes, and checksum
  (SHA-256) where feasible, plus bundle creation time and source
  run/build identifier.
- Generate the manifest from the actual packaged files by script,
  never by hand — a hand-written manifest describes the intended
  bundle, not the real one.
- Include the inventory status in or alongside the manifest:
  required items present, optional items absent (disclosed),
  known limitations. The manifest is the handover note that
  survives after the chat message is forgotten.

### 7. Verify after upload, at the destination

- After upload/transfer, list what the destination actually holds:
  file count, names, sizes. Compare against the manifest. Any
  mismatch stops the handover until explained.
- Where the destination allows download or read-back, fetch the
  bundle (or a sample of critical files) and compare checksums
  against the manifest. This catches truncation and corruption
  that size checks alone can miss.
- If the destination processes the bundle (extracts, indexes,
  renders a preview), confirm the processed result: extraction
  succeeded, preview renders, expected entry point is recognised.
- Record the destination receipt: location/URL/identifier,
  timestamp, verified file count and total size. "Uploaded" is not
  a receipt; the verified listing is.

## Key parameters & checks

| Check | Rule | Catches |
|---|---|---|
| Presence | Inventory diff, both directions | Missing + stray files |
| Minimum size | Per-item plausible floor, > 0 | Empty-file trap |
| Freshness | Newer than its inputs | Stale copies |
| Stub scan | Marker list + structural checks | Placeholders shipped |
| Open-and-exercise | Parse/run/render every item | Corrupt/unusable files |
| Limits | Measured as destination measures | Silent truncation/drops |
| Manifest | Script-generated, sizes + checksums | Undetectable loss |
| Destination verify | Listing (+ read-back) vs manifest | Transfer corruption |

Scale the depth to the stakes, but never skip presence, size, and
destination verification — those three are minutes of work and
catch the majority of packaging failures.

## Common failure modes

- **Empty-file trap:** correct name, zero bytes, presence check
  passes, consumer fails. Fix: minimum-size floor per item.
- **Stub false-completion:** placeholder content left in a required
  file, success claimed. Fix: stub scan + structural checks before
  packaging.
- **Stale version shipped:** bundle contains last iteration's file
  because the new one was written elsewhere. Fix: freshness check
  against inputs and run identity.
- **Silent limit truncation:** bundle over size/file-count limit,
  destination accepts part and reports success. Fix: measure
  against confirmed limits; verify destination listing.
- **Archive path chaos:** absolute paths, nested duplicate roots,
  or `final/final2/` ambiguity. Fix: explicit clean structure
  matching the inventory.
- **Broken internal references:** code/docs point to files outside
  the bundle. Fix: cross-reference check; run from a clean
  extraction.
- **Secret leak:** credentials or env files swept into the bundle.
  Fix: explicit exclusion scan of the file list.
- **Verified at source only:** local copy perfect, uploaded copy
  truncated. Fix: destination listing/read-back vs manifest.
- **Hand-written manifest:** describes intent, not reality. Fix:
  generate by script from the packaged files.

## Verification checklist

- [ ] Written inventory exists; required vs optional marked;
      minimum plausible size and verification method per item.
- [ ] Directory listing diffed against inventory; missing and
      extra files both explained.
- [ ] No zero-byte or implausibly small required files; freshness
      checked against inputs/run identity.
- [ ] Stub scan run (markers + structural); cross-references
      resolve inside the bundle.
- [ ] Every file re-opened and exercised as the consumer will:
      parsed, run, rendered, or extracted.
- [ ] Destination limits confirmed from the destination itself;
      bundle measured the way the destination measures.
- [ ] Secrets/credentials excluded; archive paths clean and
      relative.
- [ ] Manifest generated by script (paths, sizes, checksums) and
      included in the bundle, copy kept outside.
- [ ] Destination verified after upload: listing matches manifest;
      read-back/checksum compared where possible; receipt recorded.

## Output format

For each packaged handover, report:

```
Bundle: (name, destination, receipt/identifier, timestamp)
Inventory: required present x/y; optional absent (disclosed):
File count / total size: (as packaged; destination limit:)
Manifest: (location; checksums included? yes/no)
Stub scan: clean | markers found in: (files)
Open-and-verify: each item parsed/run/rendered? exceptions:
Destination verification: listing matches manifest? read-back?
Exclusions: (scratch/secrets removed, anything deliberately left out)
Disclosure: anything incomplete, stale, unverified, or over limit
```

Never report "uploaded/done" without the inventory count and the
destination verification result. If any required item is a stub,
empty, or missing, that is the first line of the report — the
bundle is not complete, and saying so plainly is the deliverable.
