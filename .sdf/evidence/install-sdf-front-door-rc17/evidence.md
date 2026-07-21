# Evidence

## Intent

Install SDF Front Door rc17 and declare this receiver's existing build, CI check,
and unit-test commands as its required verification boundary.

## Review focus

Confirm the installed Front Door files and root guidance bridges are canonical,
the verification boundary names and commands match the receiver's trusted
scripts, and automatic execution remains disabled. The meaningful risk is
governance configuration drift rather than product behavior.

## Limits

No application behavior, source, tests, dependencies, lockfile, package scripts,
workflows, or unrelated product documentation changed. The recorded checks are
local verification only: SDF does not approve, merge, repair, deploy, or prove
correctness.

## Guidance applied

Applied the installed Agent Instructions and Governed Change Loop, including the
receiver-owned verification contract, close-first evidence flow, and standard
SDF non-claims. No receiver-specific playbooks were configured.

## Machine Record

```yaml
contract: 5
written_by: "sdf-cli 0.1.0rc17"
change_id: "install-sdf-front-door-rc17"
repository:
  name: "component-party-evaluation-sandbox"
  path: "/Users/johnbutler/git_projects/component-party-evaluation-sandbox"
  github: "johnnybutler7/component-party-evaluation-sandbox"
branch:
  name: "install/rc17-front-door"
  head: "3cd6ff8c6f106e36b958f063ad52b3b4cbba5c59"
run_context:
  surface: "codex_local"
  model: "GPT-5.6-Terra"
  reasoning: "medium"
  speed: "standard"
started_at: "unavailable"
closed_at: "2026-07-21T14:52:11+00:00"
closeout_status: "passed"
verification:
  total_runs: 2
  failed_runs: 0
  final_pass_followed_earlier_failure: false
  latest_run:
    status: "passed"
    total_duration_seconds: 40.09
    checks:
      - name: "build"
        status: "passed"
        duration_seconds: 33.78
      - name: "check-ci"
        status: "passed"
        duration_seconds: 4.85
      - name: "unit-tests"
        status: "passed"
        duration_seconds: 1.46
```
