# Code Review Checklist

**Purpose**: Standard review checklist to run after each implementation pass so frontend changes maintain code quality, style consistency, functional parity, and UI stability.  
**Created**: 2026-04-21  
**Applies To**: All implementation work in this repository, with special focus on NPOL frontend modernization

## How To Use

- Run this checklist after every meaningful code-writing pass, not only at the end of a feature.
- Record findings inline in the current spec folder or implementation notes.
- Treat unchecked critical items as blockers.
- If a known issue is intentionally deferred, document why it is safe to defer.

## 1. Functional Parity

- [ ] CR001 The change does not remove or break agreed user-facing functionality.
- [ ] CR002 Existing navigation paths, entry points, and critical user-visible interactions still work.
- [ ] CR003 Data-driven sections still represent the same business meaning as before the change.
- [ ] CR004 Any intentionally changed behavior is documented and approved.

## 2. Layout & Responsive Stability

- [ ] CR005 No obvious text overflow appears in headings, labels, metric areas, buttons, or warning content.
- [ ] CR006 No overlapping cards, clipped blocks, broken spacing, or container collapse appears at the supported viewport baseline.
- [ ] CR007 Charts remain contained within their intended cards or sections and do not render with broken height or width.
- [ ] CR008 Dense sections remain readable when the viewport narrows within the supported desktop/laptop range.
- [ ] CR009 Long labels, long warning content, and sparse/no-data states have been considered.

## 3. Falcon Alignment Without Blind Copying

- [ ] CR010 The new structure clearly benefits from Falcon layout/module references.
- [ ] CR011 The implementation still reads as NPOL rather than copied Falcon demo content.
- [ ] CR012 Unrelated Falcon semantics, dummy metrics, or misleading demo wording have not been introduced.

## 4. Code Quality & Maintainability

- [ ] CR013 Repeated structure has been reduced where safe instead of adding new duplication.
- [ ] CR014 Naming, structure, and file organization are easier to understand after the change.
- [ ] CR015 The implementation does not introduce brittle one-off hacks unless the reason is documented.
- [ ] CR016 DOM changes remain compatible with existing scripts, or compatible script updates were made at the same time.
- [ ] CR017 Dead or replaced code has been removed only when its behavior is no longer required.

## 5. Style Consistency

- [ ] CR018 Markup structure follows the agreed project conventions for layout and section hierarchy.
- [ ] CR019 CSS changes are scoped and consistent with the rest of the project rather than ad hoc overrides where avoidable.
- [ ] CR020 Visual spacing, card headers, titles, and section rhythm remain internally consistent.
- [ ] CR021 New code does not make the page harder to extend in later modules.

## 6. Verification & Regression Checks

- [ ] CR022 The changed page or module was compared against the legacy behavior it replaces.
- [ ] CR023 The supported viewport baseline was checked manually for visible layout regressions.
- [ ] CR024 Browser console errors caused by the change were checked and addressed.
- [ ] CR025 Known limitations or deferred issues are recorded clearly.

## 7. Feature Exit Readiness

- [ ] CR026 For feature-level review, the implementation satisfies the spec's acceptance criteria.
- [ ] CR027 For feature-level review, the implementation satisfies the plan's definition of done.
- [ ] CR028 For feature-level review, the implementation is safe to hand off as the pattern for the next module.

## Review Outcome

Use one of the following statuses after each review:

- `PASS`: No blocking issues found
- `PASS WITH NOTES`: Non-blocking issues documented
- `BLOCKED`: Must-fix issues found before continuing

## Notes Template

```md
Review Date:
Scope:
Reviewer:
Outcome:
Blocking Findings:
Non-Blocking Notes:
Follow-Up Tasks:
```
