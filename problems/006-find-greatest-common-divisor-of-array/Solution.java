import java.util.Arrays;

public class Solution {
    // Brute force: try every divisor from min down to 1.
    public int bruteForce(int[] nums) {
        if (nums == null || nums.length == 0) {
            return 0;
        }
        int mn = nums[0];
        int mx = nums[0];
        for (int x : nums) {
            mn = Math.min(mn, x);
            mx = Math.max(mx, x);
        }
        for (int d = mn; d >= 1; d--) {
            if (mn % d == 0 && mx % d == 0) {
                return d;
            }
        }
        return 1;
    }

    // Better: sort a copy to pick min and max, then run Euclidean GCD.
    public int better(int[] nums) {
        if (nums == null || nums.length == 0) {
            return 0;
        }
        int[] a = nums.clone();
        Arrays.sort(a);
        int x = a[0];
        int y = a[a.length - 1];
        while (y != 0) {
            int t = x % y;
            x = y;
            y = t;
        }
        return x;
    }

    // Optimal: single pass for min/max + Euclidean GCD.
    public int optimal(int[] nums) {
        if (nums == null || nums.length == 0) {
            return 0;
        }
        int mn = nums[0];
        int mx = nums[0];
        for (int v : nums) {
            mn = Math.min(mn, v);
            mx = Math.max(mx, v);
        }
        while (mx != 0) {
            int t = mn % mx;
            mn = mx;
            mx = t;
        }
        return mn;
    }
}
