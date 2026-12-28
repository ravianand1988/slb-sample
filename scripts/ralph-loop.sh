#!/usr/bin/env bash
set -Eeuo pipefail

if [[ $# -lt 1 || $# -gt 2 ]]; then
  echo "Usage: scripts/ralph-loop.sh <task-file> [max-iterations]" >&2
  exit 2
fi

repo_root="$(git rev-parse --show-toplevel)"
task_file="$1"
if [[ "$task_file" != /* ]]; then
  task_file="$PWD/$task_file"
fi
if [[ ! -f "$task_file" ]]; then
  echo "Task file not found: $task_file" >&2
  exit 2
fi

max_iterations="${2:-5}"
if [[ ! "$max_iterations" =~ ^[1-9][0-9]*$ ]]; then
  echo "Maximum iterations must be a positive integer." >&2
  exit 2
fi
if ! command -v claude >/dev/null 2>&1; then
  echo "Claude Code CLI is required (claude)." >&2
  exit 127
fi

temporary_dir="$(mktemp -d)"
trap 'rm -rf "$temporary_dir"' EXIT
feedback_file="$temporary_dir/feedback.md"
validation_log="$temporary_dir/validation.log"
touch "$feedback_file"

checks=(lint typecheck test:coverage build)

for ((iteration = 1; iteration <= max_iterations; iteration++)); do
  echo "Ralph iteration $iteration/$max_iterations"
  task_text="$(cat "$task_file")"
  feedback_text="$(cat "$feedback_file")"
  prompt="Work on the task below in this repository. Make the smallest useful changes and preserve existing behavior.

Task:
$task_text

Independent validation feedback from the previous iteration:
${feedback_text:-No prior validation failures.}

Do not claim completion based on your response. The outer loop will run validation independently."

  if ! claude -p --output-format text "$prompt"; then
    printf 'Claude Code returned a non-zero exit status during iteration %s.\n' "$iteration" >"$feedback_file"
  else
    : >"$validation_log"
    : >"$feedback_file"
    validation_failed=0
    for check in "${checks[@]}"; do
      echo "Validating: npm run $check"
      if npm run "$check" >"$validation_log" 2>&1; then
        cat "$validation_log"
      else
        status=$?
        validation_failed=1
        {
          printf 'Validation failed: npm run %s (exit %s)\n\n' "$check" "$status"
          cat "$validation_log"
          printf '\n'
        } >>"$feedback_file"
        cat "$validation_log"
      fi
    done

    if [[ "$validation_failed" -eq 0 ]]; then
      echo "Independent validation passed after iteration $iteration."
      exit 0
    fi
  fi

  if [[ "$iteration" -lt "$max_iterations" ]]; then
    echo "Validation feedback will be included in the next fresh Claude Code process."
  fi
done

echo "Validation did not pass within $max_iterations iterations." >&2
cat "$feedback_file" >&2
exit 1
