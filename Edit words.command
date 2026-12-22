#!/bin/bash
# Double-click to open the word editor. Close this window when you've finished.
cd "$(dirname "$0")" && exec python3 editor/server.py
