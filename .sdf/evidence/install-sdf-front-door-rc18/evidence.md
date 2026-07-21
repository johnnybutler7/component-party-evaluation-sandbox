# Evidence

## Intent

Install SDF Front Door rc18 in this receiver and declare its verification boundary using the repository's existing production build, quality, and unit-test commands.

## Review focus

Confirm the change is limited to SDF installation, receiver-owned verification configuration, and its governed evidence; review that all three commands are existing trusted package scripts and required for closeout.

## Limits

This does not change application code, application tests, dependencies, the lockfile, package scripts, workflows, or hosted behavior. It records only local verification; it does not approve, merge, deploy, or establish remote CI confidence. Standard SDF non-claims remain in `.sdf/standard-sdf-non-claims.md`.

## Guidance applied

Applied the installed SDF Agent Instructions and Governed Change Loop. The loop required receiver ownership of the verification boundary, recorded the declared run context, a close-before-commit sequence, and publication of the generated checked handoff verbatim. No receiver-owned playbooks were configured; prior evidence was intentionally not consulted because this installation-only slice had no relevant uncertainty requiring precedent.

## Machine Record

```yaml
contract: 5
written_by: "sdf-cli 0.1.0rc18"
change_id: "install-sdf-front-door-rc18"
repository:
  name: "component-party-evaluation-sandbox"
  path: "/Users/johnbutler/git_projects/component-party-evaluation-sandbox"
  github: "johnnybutler7/component-party-evaluation-sandbox"
branch:
  name: "install/rc18-front-door"
  head: "3cd6ff8c6f106e36b958f063ad52b3b4cbba5c59"
run_context:
  surface: "codex_local"
  model: "GPT-5.6 Terra"
  reasoning: "medium"
  speed: "standard"
started_at: "2026-07-21T15:49:48+00:00"
closed_at: "2026-07-21T15:51:17+00:00"
closeout_status: "passed"
verification:
  total_runs: 2
  failed_runs: 0
  final_pass_followed_earlier_failure: false
  latest_run:
    status: "passed"
    total_duration_seconds: 40.38
    checks:
      - name: "production-build"
        status: "passed"
        duration_seconds: 34.02
      - name: "quality-checks"
        status: "passed"
        duration_seconds: 4.83
      - name: "unit-tests"
        status: "passed"
        duration_seconds: 1.53
```
