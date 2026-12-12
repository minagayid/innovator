---
name: data-file-forensics
description: Use when an agent or analyst faces large, unfamiliar, or messy input files — datasets, logs, spreadsheets, exports, archives — and must understand what is inside without reading everything into context; covers headers-and-metadata first, head/tail sampling, schema inference, encoding and delimiter detection, aggregate-before-reading, and extracting findings to notes files.
---

# Data File Forensics

## Purpose

The fastest way to wreck a working session is to pour a huge file
into context and hope understanding emerges. It does not: the context
fills, the useful facts drown in rows nobody needed, every later step
re-pays the cost of carrying the dump, and the agent starts
re-reading instead of working. Large files are not read; they are
interrogated — with cheap questions first, aggregates before rows,
and samples before bulk.

This skill is the interrogation discipline: inventory before opening,
metadata before content, structure before values, aggregates before
records. Each step is a small, targeted command whose output fits in
a screen, and findings are written to a notes file as they are
established, so no file is ever inspected twice for the same fact.
By the end you can describe the file's schema, size, quality, and
the exact extraction the task needs — having seen perhaps a hundred
lines of it.

Core principles:

1. **Never read a file whole to find out what it is.** Size, type,
   and structure first; content last, and only the content needed.
2. **Aggregate before reading.** Counts, ranges, distinct values, and
   group summaries answer most questions at a fraction of the cost
   of rows.
3. **Sample deliberately:** head, tail, and a middle slice — files
   lie at their edges (headers, footers, truncation, sort order).
4. **Extract to notes, then work from notes.** The notes file is the
   memory; the raw file is consulted again only for new questions.
5. **Distrust the extension.** `.csv` may be tab-separated, `.txt`
   may be binary, `.xlsx` may be a zip of XML. Verify, do not assume.

## When to use

- Any input file larger than a few hundred lines or a few hundred
  kilobytes that you did not create yourself.
- Unfamiliar exports: instrument output, database dumps, logs,
  sensor data, third-party datasets, legacy spreadsheets.
- Task inputs where only a few values are needed from a large file —
  the common case, and the one where whole-file reading is pure waste.
- Debugging data problems: parse failures, shifted columns, encoding
  mojibake, duplicate records, impossible values.
- Before writing any parser, loader, or analysis script: forensics
  first, code second, so the code matches the file that exists.

Pair it with **agent-anti-loop-execution** (context discipline that
this skill feeds) and **calculation-verification-workflow** (checking
numbers once extracted). This skill gets trustworthy values out of
files; those keep the work moving and the arithmetic honest.

## Inputs needed

- The file inventory: paths, and whatever is claimed about them
  (source, format, date, producer) — claims to verify, not facts.
- The questions the task actually needs answered from the data:
  which values, which subsets, which aggregates. Without this,
  forensics expands to fill the day.
- Tooling: a shell with standard text utilities, and ideally a
  scripting language with a data library for aggregates. No
  specialised software is required for the method itself.
- A notes file location (`notes.md`, `PROGRESS.md`) where findings
  will be recorded as established.

## Method

### 1. Inventory before opening

List what exists before reading any of it:

- Names, sizes, modification dates for every input file. Size alone
  sets strategy: kilobytes can be read, megabytes sampled, gigabytes
  aggregated in place and never moved into context.
- File type by inspection, not extension (`file` command or magic
  bytes). Archives, compressed files, and binary formats announce
  themselves here.
- For archives: list contents without extracting (`unzip -l`,
  `tar -tf`). Extract selectively; a 2 GB archive may contain one
  10 KB file you need and forty you do not.
- Record the inventory in notes. Later confusion about "which file
  had the calibration table" is prevented here, cheaply.

### 2. Metadata and headers first

The cheapest facts are the ones the file states about itself:

- Text files: first lines often carry title, producer, date, units,
  column definitions, or a comment preamble before the data starts.
  Read the first 20–50 lines only.
- Spreadsheets: sheet names and dimensions before cell values; a
  workbook's structure (which sheets, how big, hidden sheets) is
  metadata, and hidden sheets are a classic source of missed data.
- Structured formats (JSON, XML): top-level keys/elements and nesting
  depth before values. Streaming/key-listing tools avoid loading
  the whole document.
- Databases/dumps: schema definitions (`CREATE TABLE`, headers)
  before rows. The schema is the contract; rows are instances.
- Note declared units, time zones, coordinate systems, and version
  markers verbatim in notes. These are the facts that silently
  corrupt downstream calculations when assumed.

### 3. Encoding and delimiter detection

Before parsing rows, establish how the bytes become fields:

- **Encoding:** check for a byte-order mark; test UTF-8 validity;
  suspect legacy encodings (Latin-1, Windows-1252) when accented
  characters appear as mojibake. A file that parses but garbles
  names has failed quietly.
- **Line endings:** CRLF vs LF matters to naive parsers and to
  trailing-field values (a stray `\r` glued to the last column).
- **Delimiter:** comma, tab, semicolon, pipe, or fixed-width. Count
  candidate delimiters per line across a sample; the true delimiter
  has a consistent count. Beware commas inside quoted text and
  decimal commas in European-format numbers, which make semicolon
  the real separator.
- **Quoting and escapes:** are fields quoted? Can quotes contain the
  delimiter or newlines? Multi-line quoted fields break line-based
  counting (`wc -l` overcounts records).
- **Decimal and thousands separators:** `1.234,56` vs `1,234.56` —
  misreading swaps magnitude by 1000×. Confirm from unambiguous values.
- Verify detection on a sample by parsing and checking field counts
  per record: constant field count is the signature of a correct parse.

### 4. Sample head, tail, and middle

With structure understood, look at actual records — sparingly:

- **Head:** first 5–20 data records. Confirms header alignment,
  types, and whether preamble lines pollute the data.
- **Tail:** last 5–20 lines. Catches footer totals, summary rows,
  truncation mid-record, trailing blank lines, and "end of file"
  markers that parsers must skip.
- **Middle slice:** a window from the centre. Catches mid-file
  format changes, repeated headers (concatenated exports), and
  section breaks that head/tail sampling misses.
- **Random sample** for large files, when representativeness matters
  more than position. Note the sampling method in notes so results
  are reproducible.
- Compare field counts and types across samples. Inconsistency
  between head and tail is a finding, not a nuisance: it usually
  means appended exports or a format change mid-file.

### 5. Infer the schema

Turn samples into an explicit schema, written in notes:

- Column/field names, order, and meaning; flag cryptic names and
  resolve them from headers, documentation, or value patterns —
  record the resolution as interpretation, not fact.
- Type per field: integer, float, date, boolean, category, free
  text. Note fields that are numeric-looking but are really codes
  (leading zeros, check digits) and must stay strings.
- Null representation: empty, `NA`, `null`, `-999`, `0`? Sentinel
  values like -999 are data poison if averaged as numbers.
- Key fields: what identifies a record uniquely; test uniqueness by
  counting distinct keys vs total records.
- Ranges and categories: min/max for numerics, distinct values for
  categoricals (capped list). Impossible values — negative ages,
  future dates, coordinates off-planet — mark quality problems
  to handle explicitly, not silently.

### 6. Aggregate before reading

Most task questions are aggregates. Answer them with computation
over the file, returning small results:

- Counts: records total, per category, per time period, per status.
- Distributions: min, max, mean, median, percentiles for key fields.
- Distinct counts and top-N values for categorical fields.
- Missingness: null/empty/sentinel counts per field.
- Duplicates: exact duplicate records; duplicate keys with differing
  payloads (the dangerous kind).
- Joins/coverage: which keys in file A appear in file B, which do not.
- Filtered extraction: only the rows matching task criteria,
  written to a small working file — then read that, not the source.

Use streaming or columnar tools so memory stays bounded; a script
that loads a 4 GB file to count rows has missed the point. Each
aggregate result goes into notes with the exact command or query
that produced it, so it can be re-run and audited.

### 7. Extract to notes; work from notes

Consolidate findings into the notes file as you go:

- Inventory, format facts (encoding, delimiter, quoting), schema,
  quality issues, aggregates, and the extracted values the task needs.
- Each extracted value carries provenance: file, field, filter or
  location, and date extracted. A number without provenance will be
  re-derived or mistrusted later; both cost more than writing it down.
- Keep the working extraction small and separate from the source;
  never edit source files in place. Corrections happen in derived
  files with the transformation recorded.
- From here, the task proceeds from notes. Returning to the raw file
  is for new questions only, answered the same cheap way.

## Rules and thresholds

| Situation | Rule |
|---|---|
| File > ~500 lines or > ~200 KB | Do not read whole; sample + aggregate |
| Single tool result | Cap what enters context (~12,000 chars); truncate visibly |
| Same file inspected | At most twice for the same fact; notes prevent repeats |
| Field-count check | Constant across sampled records, or parse is wrong |
| Distinct-value list | Cap output (top 20 + count of rest) |
| Sentinel values | Identify before any averaging; exclude explicitly |
| Source files | Read-only; all fixes in derived files, transformation logged |
| Extracted values | Always with provenance (file, field, filter) |

Working defaults: head/tail samples of 10–20 records; middle slice
for files over ~10,000 lines; aggregate queries return at most a
screenful — if an aggregate returns thousands of rows, it was not
an aggregate.

## Failure modes

- **Context explosion:** whole file read into context, session crippled,
  facts buried. Fix: inventory → metadata → sample → aggregate order.
- **Extension trust:** `.csv` parsed as comma-separated when it is
  semicolon/decimal-comma; every value subtly wrong. Fix: delimiter
  and decimal detection with field-count verification.
- **Header misalignment:** preamble lines treated as data, or header
  row treated as a record, shifting every column's meaning.
  Fix: head sample read by eye before scripting.
- **Footer pollution:** totals row averaged in as an observation.
  Fix: tail sample; exclude footers explicitly.
- **Sentinel averaging:** -999 missing-value codes dragging means
  into nonsense. Fix: schema step identifies sentinels; aggregates
  exclude them and report the excluded count.
- **Encoding mojibake:** names and labels garbled, joins failing on
  mismatched strings. Fix: encoding check before parsing; re-decode
  deliberately, not by default.
- **Repeated inspection:** same file re-read each session because
  findings were never written down. Fix: notes file with provenance.
- **Silent truncation:** file ends mid-record (interrupted export)
  and the partial record parses as valid. Fix: tail check, record
  count vs any declared count in metadata.
- **Type coercion damage:** IDs losing leading zeros, dates flipping
  day/month, large integers losing precision as floats.
  Fix: schema declares types; codes stay strings; date format
  confirmed from unambiguous values.

## Verification checklist

- [ ] Inventory recorded: files, sizes, true types, archive contents
      listed without bulk extraction.
- [ ] Metadata/headers read: producer, date, units, time zone,
      sheet/table structure noted verbatim.
- [ ] Encoding, line endings, delimiter, quoting, decimal separator
      detected and verified by constant field counts on samples.
- [ ] Head, tail, and (for large files) middle samples inspected;
      footers, repeated headers, truncation identified.
- [ ] Schema written in notes: fields, types, null/sentinel
      representation, keys, ranges, categories.
- [ ] Aggregates computed in place with bounded output; commands/
      queries recorded for reproducibility.
- [ ] Quality issues listed: duplicates, missingness, impossible
      values, coverage gaps — with counts.
- [ ] Task values extracted to a small working file/notes with
      provenance; source files untouched.
- [ ] No file read whole that sampling/aggregation could answer;
      context cost stayed at screenful scale per step.

## Output format

```
Files inventoried: name, size, true type (each)
Format facts: encoding, delimiter, quoting, decimals, line endings
Schema: fields, types, keys, null/sentinel handling
Samples checked: head/tail/middle findings (footers, anomalies)
Aggregates: question → result (command/query recorded)
Quality issues: duplicates, missing, impossible values, counts
Extracted for task: values/rows, provenance, working file path
Notes file: path (single place findings live)
Open questions: ambiguous fields, unresolved format doubts
```

Never report "the data says X" without the aggregate or extraction
behind it. If a file could not be parsed confidently, say which
format fact is unresolved — a disclosed doubt beats a confident
misparse.
