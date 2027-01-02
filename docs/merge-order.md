# Merge order

Base branch: `main`. Merges wait for Mark's go.

| Branch | Base | Depends on | Purpose | Status |
|---|---|---|---|---|
| fix/remove-personal-name | main | none | Remove a personal name from robots.txt and README.md, and record where the name appears | awaiting Mark's go |

## Suggested merge order

1. fix/remove-personal-name, after the landing page branches land on main (see notes).

## Personal name check (Jan 1, 2027)

1. `main` does not contain the personal name in any file. Its README.md is a two-line project description. There is no robots.txt on main.
2. The personal name appears only on the branches of open pull requests, so those files were left unchanged here:
   1. robots.txt line 9, a comment, on seo/lgb-landing-seo (PR #5) and deslop/landing-ux (PR #6).
   2. README.md lines 40 and 47, on sprint/lgb-mvp-landing-mock (PR #3), seo/lgb-landing-seo (PR #5), and deslop/landing-ux (PR #6).
3. Older history also has the name: commit 9104fe7 has it in README.md line 20 and a personal email address in the index.html waitlist form. That commit is not the tip of any current branch, but it stays in history.
4. Commit author fields in history include a personal name. History was not rewritten.
5. Suggested fix once the landing page is on main: replace the robots.txt comment's parenthetical with nothing, leaving "AI crawlers are intentionally allowed the same access as search engines.", and reword the README lines to "after Melon Bark approves" and "unless Melon Bark approves".

## Notes

1. GitHub Pages may publish the docs/ folder if this branch is merged and Pages serves the repository root or /docs. Check the Pages source before merging, or move this note if docs/ would become public.
2. PR #3 is recommended to close after PR #6 is retargeted to main. PRs #5 and #6 are stacked on PR #3, so closing #3 earlier would strand them. Closing is Mark's call.
3. This branch does not touch the branches of PR #3, #5, or #6.
