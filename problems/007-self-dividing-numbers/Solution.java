import java.util.ArrayList;
import java.util.List;

public class Solution {
    // Brute force: convert each number to a string and check every digit.
    public List<Integer> bruteForce(int left, int right) {
        List<Integer> ans = new ArrayList<>();
        for (int num = left; num <= right; num++) {
            if (num <= 0) {
                continue;
            }
            String s = String.valueOf(num);
            boolean ok = true;
            for (char c : s.toCharArray()) {
                int d = c - '0';
                if (d == 0 || num % d != 0) {
                    ok = false;
                    break;
                }
            }
            if (ok) {
                ans.add(num);
            }
        }
        return ans;
    }

    // Normal: use math (% 10 and / 10) instead of creating strings.
    public List<Integer> better(int left, int right) {
        List<Integer> ans = new ArrayList<>();
        for (int num = left; num <= right; num++) {
            if (num <= 0) {
                continue;
            }
            int copy = num;
            boolean ok = true;
            while (copy > 0) {
                int d = copy % 10;
                if (d == 0 || num % d != 0) {
                    ok = false;
                    break;
                }
                copy /= 10;
            }
            if (ok) {
                ans.add(num);
            }
        }
        return ans;
    }

    // Optimal: clean helper with fast path for single-digit numbers.
    public List<Integer> optimal(int left, int right) {
        List<Integer> ans = new ArrayList<>();
        for (int num = left; num <= right; num++) {
            if (isSelfDividing(num)) {
                ans.add(num);
            }
        }
        return ans;
    }

    private boolean isSelfDividing(int num) {
        if (num > 0 && num < 10) {
            return true;
        }
        int copy = num;
        while (copy > 0) {
            int d = copy % 10;
            if (d == 0 || num % d != 0) {
                return false;
            }
            copy /= 10;
        }
        return num > 0;
    }
}
