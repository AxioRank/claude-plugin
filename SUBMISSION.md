# Submitting the AxioRank plugin to the Claude community marketplace

Per the [Claude Code plugin docs](https://code.claude.com/docs/en/plugins#submit-your-plugin-to-the-community-marketplace),
third-party plugins land in `claude-community` after review. Submission is an in-app form
tied to your account, so a maintainer runs it; everything it needs is already in this repo.

## Before you submit

Validate locally (the review pipeline runs the same check):

```bash
claude plugin validate ./        # run from the repo root; add --strict to fail on warnings
```

This checks `.claude-plugin/plugin.json`, the skill frontmatter, and `hooks/hooks.json`.
Confirm `bin/guard.mjs` and `scripts/guard.sh` are committed and executable (`100755`).

## Submit for review

Use one of the in-app forms:

- **claude.ai** (requires a Team or Enterprise org with directory-management access; org
  Owners have it by default): https://claude.ai/admin-settings/directory/submissions/plugins/new
- **Console** (for individual authors not in a Team/Enterprise org):
  https://platform.claude.com/plugins/submit

Submit this repository (`https://github.com/AxioRank/claude-plugin`). After approval,
Anthropic pins your plugin to a commit SHA in
[`anthropics/claude-plugins-community`](https://github.com/anthropics/claude-plugins-community);
the public catalog syncs nightly, then users install it with:

```text
/plugin marketplace add anthropics/claude-plugins-community
/plugin install axiorank@claude-community
```

## Install today (before it lands in the community catalog)

This repo is also its own marketplace, so users can add it directly right now:

```text
/plugin marketplace add AxioRank/claude-plugin
/plugin install axiorank@axiorank
```

## Keeping the vendored binary current

`bin/guard.mjs` is built from `@axiorank/coding-guard`. On each release, rebuild that
package, run `node scripts/sync-binary.mjs`, bump `version` in `.claude-plugin/plugin.json`
+ the CHANGELOG, and re-validate.
