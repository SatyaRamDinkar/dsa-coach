#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
TMP_DIR="$(mktemp -d)"
trap 'rm -rf "$TMP_DIR"' EXIT

# 0001-two-sum
cat > "$TMP_DIR/TestTwoSum.java" <<'EOF'
import java.util.Arrays;
public class TestTwoSum {
    static void check(String name, int[] got, int[] exp) {
        int[] a = Arrays.copyOf(got, got.length);
        int[] b = Arrays.copyOf(exp, exp.length);
        Arrays.sort(a); Arrays.sort(b);
        if (!Arrays.equals(a, b)) {
            throw new AssertionError(name + " failed: got " + Arrays.toString(got) + " expected " + Arrays.toString(exp));
        }
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        int[][][] inputs = {
            {{2, 7, 11, 15}, {9}, {0, 1}},
            {{3, 2, 4}, {6}, {1, 2}},
            {{3, 3}, {6}, {0, 1}},
            {{-1, -2, -3, -4, -5}, {-8}, {2, 4}},
            {{}, {0}, {}},
            {{5}, {5}, {}}
        };
        for (int i = 0; i < inputs.length; i++) {
            int[] nums = inputs[i][0];
            int target = inputs[i][1][0];
            int[] exp = inputs[i][2];
            check("bruteForce #" + i, s.bruteForce(nums, target), exp);
            check("better #" + i, s.better(nums, target), exp);
            check("optimal #" + i, s.optimal(nums, target), exp);
        }
        System.out.println("PASS Java 0001-two-sum (bruteForce, better, optimal)");
    }
}
EOF
javac -d "$TMP_DIR" "$ROOT/problems/0001-two-sum/Solution.java" "$TMP_DIR/TestTwoSum.java"
java -cp "$TMP_DIR" TestTwoSum

# 0242-valid-anagram
cat > "$TMP_DIR/TestAnagram.java" <<'EOF'
public class TestAnagram {
    static void check(String name, boolean got, boolean exp) {
        if (got != exp) throw new AssertionError(name + " failed: got " + got + " expected " + exp);
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        String[][] cases = {
            {"anagram", "nagaram", "true"},
            {"rat", "car", "false"},
            {"", "", "true"},
            {"a", "a", "true"},
            {"ab", "a", "false"}
        };
        for (int i = 0; i < cases.length; i++) {
            boolean exp = Boolean.parseBoolean(cases[i][2]);
            check("bruteForce #" + i, s.bruteForce(cases[i][0], cases[i][1]), exp);
            check("better #" + i, s.better(cases[i][0], cases[i][1]), exp);
            check("optimal #" + i, s.optimal(cases[i][0], cases[i][1]), exp);
        }
        System.out.println("PASS Java 0242-valid-anagram (bruteForce, better, optimal)");
    }
}
EOF
rm -f "$TMP_DIR/Solution.class"
javac -d "$TMP_DIR" "$ROOT/problems/0242-valid-anagram/Solution.java" "$TMP_DIR/TestAnagram.java"
java -cp "$TMP_DIR" TestAnagram

# 0217-contains-duplicate
cat > "$TMP_DIR/TestDup.java" <<'EOF'
public class TestDup {
    static void check(String name, boolean got, boolean exp) {
        if (got != exp) throw new AssertionError(name + " failed: got " + got + " expected " + exp);
    }
    public static void main(String[] args) {
        Solution s = new Solution();
        int[][] inputs = {
            {1, 2, 3, 1},
            {1, 2, 3, 4},
            {1, 1, 1, 3, 3, 4, 3, 2, 4, 2},
            {},
            {42},
            {-5, 0, -5}
        };
        boolean[] exps = { true, false, true, false, false, true };
        for (int i = 0; i < inputs.length; i++) {
            check("bruteForce #" + i, s.bruteForce(inputs[i]), exps[i]);
            check("better #" + i, s.better(inputs[i]), exps[i]);
            check("optimal #" + i, s.optimal(inputs[i]), exps[i]);
        }
        System.out.println("PASS Java 0217-contains-duplicate (bruteForce, better, optimal)");
    }
}
EOF
rm -f "$TMP_DIR/Solution.class"
javac -d "$TMP_DIR" "$ROOT/problems/0217-contains-duplicate/Solution.java" "$TMP_DIR/TestDup.java"
java -cp "$TMP_DIR" TestDup

echo "ALL JAVA TESTS PASSED"
