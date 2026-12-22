# DSA Coach

A **100% free, zero-API-key, offline-friendly** static website for learning **LeetCode / NeetCode** problems in very simple English.

## Open Locally
Run this command inside the `dsa-coach` folder:

```bash
python -m http.server 8000
```

Then open your browser to: **http://localhost:8000**

## Host for Free on GitHub Pages
1. Create a new public repository on GitHub (for example, `dsa-coach`).
2. Upload all files from this folder to the repository.
3. Go to **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, pick `main` and `/ (root)`, then click **Save**.
5. After 1–2 minutes, your site will be live at `https://<your-username>.github.io/dsa-coach/`.

## Run the Tests
```bash
python tests/run_python_tests.py
bash tests/run_java_tests.sh
```

## Add More Problems
In Google Antigravity, just type:
- **`add problem <name> <number>`** — creates a new `problems/NNNN-slug/` folder with `lesson.json`, `Solution.java`, and `solution.py`.
- **`update`** — checks the NeetCode list and updates `problems/index.json`, `progress.md`, and `CHANGELOG.md`.
