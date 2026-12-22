---
name: dsa-coach
description: Teaches any LeetCode / NeetCode DSA problem in very simple English (ELI5) with Brute Force, Better, and Optimal approaches, real-life examples, colorful self-contained lesson.html visualizers, Java-first and Python code (tested before saving), 3-question quiz, and auto-updated progress.md and CHANGELOG.md.
---

# DSA Coach Skill

Always follow `AGENTS.md` in the workspace root.

## At the Start of Every Session
1. Read `progress.md` and `CHANGELOG.md`.
2. If the user says **"update"**, use web search to check the latest NeetCode problem list, add any new problems to `progress.md`, and log the update in `CHANGELOG.md` with today's date.

## When Given a LeetCode Problem
1. **Parse / Research**: If only name and number are given, research the problem statement, examples, and constraints with web search and rewrite them in very simple words. (If web search is unavailable, use built-in knowledge and clearly say so.)
2. **Create folder**: `problems/NNNN-slug/` (4-digit padded number, e.g., `problems/0001-two-sum/`).
   - `lesson.md` (simple 5-year-old explanation + 3 approaches + diagrams + Java first, then Python + 3-question quiz + "Remember this:")
   - `lesson.html` (single self-contained HTML/CSS/JS file, zero internet libraries, colorful boxes, **Next / Back / Reset** buttons)
   - `Solution.java` (LeetCode `Solution` class with simple line-by-line comments)
   - `solution.py` (LeetCode `Solution` class with simple line-by-line comments)
3. **Three approaches in exact order**:
   1. **BRUTE FORCE**
   2. **BETTER**
   3. **OPTIMAL**
   For EACH approach include:
   - Idea in 3 to 5 simple bullet points
   - Real-life example (shop, school queue, bag of toys, etc.)
   - Visual step-by-step diagram (and animation in `lesson.html`)
   - Time and space complexity in simple words
   - **Java code first**, then **Python code**, with simple English comments on each line
4. **Test before saving**: Compile/run the examples (using Python and Java if available) to confirm the code passes the test cases.
5. **Finish the lesson** with:
   - A **3-question quiz** in simple English (with answers at the bottom)
   - A **"Remember this:"** line with the one big idea
6. **Update `progress.md`**: Mark the problem status and link to its folder files. Never delete the student's existing files.
