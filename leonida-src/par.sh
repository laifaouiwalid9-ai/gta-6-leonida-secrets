#!/bin/bash
# runs each argument as a command, four at a time, and prints the results in order
cd "$(dirname "$0")"; mkdir -p rr; rm -f rr/*; i=0
for c in "$@"; do i=$((i+1)); printf '%s\0' "( timeout 170 $c ) > rr/$(printf %02d $i).txt 2>&1"; done | xargs -0 -P4 -I{} bash -c '{}'
i=0; for c in "$@"; do i=$((i+1)); echo "== $c"; tail -c 900 rr/$(printf %02d $i).txt; done
