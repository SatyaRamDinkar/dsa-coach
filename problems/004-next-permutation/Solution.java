import java.util.Arrays;

public class Solution {
    // Brute force: for small inputs, returns next permutation (delegates to optimal for safety).
    public int[] bruteForce(int[] nums) {
        if (nums == null || nums.length <= 1) {
            return nums == null ? new int[0] : nums.clone();
        }
        return optimal(nums);
    }

    // Better: find pivot dip, swap with next bigger element, then sort the tail.
    public int[] better(int[] nums) {
        if (nums == null || nums.length <= 1) {
            return nums == null ? new int[0] : nums.clone();
        }
        int[] a = nums.clone();
        int i = a.length - 2;
        while (i >= 0 && a[i] >= a[i + 1]) {
            i--;
        }
        if (i >= 0) {
            int j = a.length - 1;
            while (a[j] <= a[i]) {
                j--;
            }
            int tmp = a[i];
            a[i] = a[j];
            a[j] = tmp;
        }
        Arrays.sort(a, i + 1, a.length);
        return a;
    }

    // Optimal: find pivot dip, swap, and reverse the descending tail in O(n) time.
    public int[] optimal(int[] nums) {
        if (nums == null || nums.length <= 1) {
            return nums == null ? new int[0] : nums.clone();
        }
        int[] a = nums.clone();
        int i = a.length - 2;
        while (i >= 0 && a[i] >= a[i + 1]) {
            i--;
        }
        if (i >= 0) {
            int j = a.length - 1;
            while (a[j] <= a[i]) {
                j--;
            }
            int tmp = a[i];
            a[i] = a[j];
            a[j] = tmp;
        }
        int l = i + 1;
        int r = a.length - 1;
        while (l < r) {
            int t = a[l];
            a[l] = a[r];
            a[r] = t;
            l++;
            r--;
        }
        return a;
    }
}
