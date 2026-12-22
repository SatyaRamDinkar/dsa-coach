import importlib.util
import json
import os
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TESTS_PATH = os.path.join(ROOT, "tests", "tests.json")
PROBLEMS_DIR = os.path.join(ROOT, "problems")

REQUIRED_LESSON_KEYS = [
    "title",
    "number",
    "difficulty",
    "topic",
    "statement",
    "examples",
    "constraints",
    "intuition",
    "approaches",
    "quiz",
    "remember",
]


def load_solution(problem_id):
    path = os.path.join(PROBLEMS_DIR, problem_id, "solution.py")
    spec = importlib.util.spec_from_file_location(f"sol_{problem_id}", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.Solution()


def normalize_pair(res):
    return sorted(res) if isinstance(res, list) else res


def run_code_tests():
    with open(TESTS_PATH, "r", encoding="utf-8") as f:
        all_tests = json.load(f)

    failed = 0
    for pid, cases in all_tests.items():
        sol = load_solution(pid)
        for method in ("bruteForce", "better", "optimal"):
            fn = getattr(sol, method)
            for idx, case in enumerate(cases):
                if pid == "0001-two-sum":
                    got = fn(case["nums"], case["target"])
                    ok = normalize_pair(got) == normalize_pair(case["expected"])
                elif pid == "0242-valid-anagram":
                    got = fn(case["s"], case["t"])
                    ok = got == case["expected"]
                elif pid == "0217-contains-duplicate":
                    got = fn(case["nums"])
                    ok = got == case["expected"]
                else:
                    raise ValueError(f"Unknown problem id: {pid}")

                if not ok:
                    print(f"FAIL {pid} {method} case #{idx}: got {got}, expected {case['expected']}")
                    failed += 1
        print(f"PASS Python {pid} (bruteForce, better, optimal)")
    return failed


def validate_lessons():
    index_path = os.path.join(PROBLEMS_DIR, "index.json")
    with open(index_path, "r", encoding="utf-8") as f:
        index = json.load(f)

    failed = 0
    for entry in index:
        pid = entry["id"]
        lesson_path = os.path.join(PROBLEMS_DIR, pid, "lesson.json")
        try:
            with open(lesson_path, "r", encoding="utf-8") as f:
                lesson = json.load(f)
            missing = [k for k in REQUIRED_LESSON_KEYS if k not in lesson]
            if missing:
                raise ValueError(f"Missing keys: {missing}")
            if len(lesson["approaches"]) != 3:
                raise ValueError(f"Expected 3 approaches, got {len(lesson['approaches'])}")
            if len(lesson["quiz"]) != 3:
                raise ValueError(f"Expected 3 quiz questions, got {len(lesson['quiz'])}")
            print(f"PASS JSON {pid}/lesson.json")
        except Exception as exc:
            print(f"FAIL JSON {pid}/lesson.json: {exc}")
            failed += 1
    return failed


if __name__ == "__main__":
    failures = run_code_tests() + validate_lessons()
    if failures:
        sys.exit(1)
    print("ALL PYTHON & LESSON JSON CHECKS PASSED")
