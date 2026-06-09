# Baiyang Public Opinion System Constitution

## Core Principles

### I. Functional Parity First
Frontend modernization MUST preserve current user-facing business capabilities and core workflows in NPOL. No page is considered successfully upgraded if it looks improved but loses access to key data, actions, or operational paths that users depend on today.

### II. Incremental Migration Over Big-Bang Rewrite
The system MUST be modernized page by page and module by module. Shared layout and reusable patterns should be established first, then applied to representative pages before wider rollout. Large rewrites without staged verification are not allowed.

### III. Falcon as Reference, Not Product Copy
`falcon-v3.17.0` MUST be treated as the visual and module reference for layout composition, spacing, card structure, navigation patterns, and responsive behavior. Falcon demo semantics, unrelated content, and business wording MUST NOT be copied directly into NPOL. All reused patterns must be adapted to NPOL's actual domain and workflows.

### IV. Reuse Before Duplication
Repeated layout blocks, cards, chart containers, tables, filters, and other UI structures MUST be consolidated into reusable patterns whenever safe. New page work should not introduce copy-pasted structures when a shared pattern can support the use case.

### V. Responsive Stability Is a Quality Gate
Modernized pages MUST remain readable and structurally stable across common desktop and laptop viewport widths. Text overflow, clipped controls, overlapping blocks, broken chart containers, and inconsistent spacing are defects that must be addressed before a page is considered complete.

## Implementation Constraints

- NPOL's current business functionality must remain available throughout the migration process.
- Legacy code may be removed only after equivalent behavior has been verified or the code is confirmed unused.
- Shared structural foundations for navigation shell, page sections, cards, charts, and repeated content blocks should be established before broad visual restyling.
- UI decisions must follow real NPOL business semantics rather than template-driven convenience.
- Each migration step must clearly state which legacy page or module it upgrades and which Falcon source files inform the redesign.

## Development Workflow & Quality Gates

- Every modernization task must define functional acceptance criteria before implementation.
- Every upgraded page must be checked against its legacy counterpart for core business block parity, critical interaction availability, and visible regression risk.
- One representative page should validate a new shared pattern before the same pattern is rolled out to additional pages.
- Cleanup is encouraged, but safety takes priority over aggressive deletion.
- A change is acceptable only if it preserves or improves functional availability, responsive stability, and maintainability without increasing duplication.

## Governance

This constitution supersedes ad hoc frontend modernization choices in this repository. All future specs, plans, and implementation tasks related to NPOL frontend upgrades must demonstrate compliance with these principles. Amendments require documenting the rationale, updated constraints, and migration impact before they are adopted.

**Version**: 1.0.0 | **Ratified**: 2026-04-21 | **Last Amended**: 2026-04-21
