#!/usr/bin/env sh
# AxioRank coding-guard shim for the Claude Code plugin.
#
# Claude Code invokes this on each tool-call lifecycle event (PreToolUse / PostToolUse /
# Stop) and pipes the event JSON on stdin, with CLAUDE_PLUGIN_ROOT pointing at the
# installed plugin root. We hand the event to the AxioRank guard with --agent claude-code;
# the guard scores the action with the bundled @axiorank/detectors engine and writes the
# verdict ({ "hookSpecificOutput": { "permissionDecision": "allow" | "deny" | "ask" } })
# to stdout. The guard reads Claude Code's hook_event_name from the payload, so no --event
# flag is needed.
#
# Prefer the vendored binary (offline, zero deps, just needs node); fall back to the
# published npm package. Fail-open: any error exits 0 so a hiccup never wedges Claude Code.
DIR="${CLAUDE_PLUGIN_ROOT:-$(cd "$(dirname "$0")/.." && pwd)}"
if [ -f "$DIR/bin/guard.mjs" ]; then
  exec node "$DIR/bin/guard.mjs" --agent claude-code
fi
exec npx -y @axiorank/coding-guard --agent claude-code
