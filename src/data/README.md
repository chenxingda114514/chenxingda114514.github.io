# Life in Layers data notes

`/life/` is generated from two sources so a project only has one canonical project record:

- `src/content/projects/*.md` remains the source of truth for project dates, role, summary, tags, tools, images, milestones, and full project-page links. The Life page derives its project tracks and links from that collection at build time.
- `src/data/life-in-layers.json` holds records that are not project pages yet: education, equipment-use periods, evidence-linked skills, personal interests, and future research directions.

The renderer builds one shared record map from both sources. A record can be shown in more than one track (for example, Robot Room in Research, Engineering, and Design), while retaining one project ID and one project page. Project relationships use project slugs in `relatedProjects`.

## Adding a non-project record

Add an object to the `records` array in `life-in-layers.json`:

```json
{
  "id": "equipment-example-printer",
  "type": "Equipment",
  "track": "Equipment",
  "title": "Printer model",
  "startDate": "2026-04",
  "endDate": "2026-06",
  "datePrecision": "month",
  "status": "Documented use",
  "summary": "What the record supports, and any important limit.",
  "categories": ["Engineering Journey", "Maker Journey"],
  "tags": ["FDM 3D printing"],
  "relatedProjects": ["home-plus"]
}
```

Required fields are `id`, `type`, `track`, `title`, `summary`, `categories`, and `tags`. Use a stable, unique `id`. `relatedProjects` must contain existing Markdown project IDs (filenames without `.md`). Optional project references, media, milestones, links, role, and testing fields are read when present.

Allowed tracks are `Education`, `Research`, `Engineering`, `Design`, `Equipment`, `Skills & Methods`, `Personal Life`, and `Ideas & Vision`. Allowed route categories are `Academic Journey`, `Research Journey`, `Engineering Journey`, `Design Journey`, `Maker Journey`, and `Personal Journey`.

## Dates and claims

- Use `YYYY` when only a year is supported, and `YYYY-MM` for a supported month. Do not invent day-level dates.
- Use `datePrecision: "approximate"` only for a genuinely approximate date. Omit both dates when the time is unknown; the record then appears in the track’s **Date to confirm** shelf.
- `startDate` without `endDate` is a point/one-sided event unless its status is `Ongoing`; ongoing projects extend to the build year in the display. Completed periods need a confirmed `endDate` to render as a span.
- For equipment, say **documented use** when the evidence shows use but does not establish ownership or purchase date.
- Skills are evidence-linked, not proficiency ratings. Link records to supporting projects; do not add percentage scores.
- Future plans and concepts should use an explicit future/concept status and remain visually distinct from completed work.
- The archive is intended for public website content. Review personal information and media permissions before making a record public. Avoid storing private contact details, participant identities, raw study data, or unpublished sensitive material here.

## Supported interactions

The current timeline supports three semantic time scales, chronological year navigation, track collapse, text search, six audience routes, shareable route/search/scale URL parameters, selectable detail dialogs with project evidence and milestones, and a relationship exploration mode that highlights explicitly linked project records. Specific project-documented methods and tools are derived as skill records and shown at the deepest scale; broad evidence-backed skill summaries remain in the overview. On mobile, tracks become vertical chronological lists with year jump buttons.

Connection Map, a branching Skill Tree, and a separate Collection view are not implemented yet. They can be added later from the same records and links rather than maintaining duplicate content.
