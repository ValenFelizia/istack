# Filling environment gaps

Read when a tool the checks need is missing or has the wrong version. Reuse what the brief declares as prepared, without rebuilding or downloading it again.

## Missing tool

Take the first option that runs the checks faithfully:
1. An existing project container or prebuilt environment.
2. A Docker environment with prebuilt dependencies, when it is likely to save disk space or host setup. Compare image plus build cache against a host install, since containers are not always smaller.
3. A host install.

## Version mismatch

Keep the installed version and ask whether to install the required one. Report both versions and what the difference could affect (behavior, flags, output format, known incompatibilities), or why no impact is expected. Continue meanwhile with work that does not depend on it.

Done when `00-context.md` records the image or tool, its version, the commands used and any mismatch decision.
