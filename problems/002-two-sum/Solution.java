import java.util.Arrays;
import java.util.HashMap;
import java.util.Map;

public class Solution {
    // Brute force: check every pair of numbers until two add up to target.
    public int[] bruteForce(int[] nums, int target) {
        if (nums == null || nums.length < 2) {
            return new int[0]; // Not enough numbers to make a pair.
        }
        for (int i = 0; i < nums.length; i++) { // Pick the first number.
            for (int j = i + 1; j < nums.length; j++) { // Pick a later number.
                if (nums[i] + nums[j] == target) { // Do they add up to target?
                    return new int[] { i, j }; // Return both positions.
                }
            }
        }
        return new int[0]; // No pair was found.
    }

    // Better: sort a copy of (value, index) pairs, then use two pointers.
    public int[] better(int[] nums, int target) {
        if (nums == null || nums.length < 2) {
            return new int[0]; // Not enough numbers to make a pair.
        }
        int n = nums.length;
        int[][] pairs = new int[n][2]; // Store [value, originalIndex].
        for (int i = 0; i < n; i++) {
            pairs[i][0] = nums[i];
            pairs[i][1] = i;
        }
        Arrays.sort(pairs, (a, b) -> Integer.compare(a[0], b[0])); // Sort by value.
        int left = 0; // Start pointer at the smallest number.
        int right = n - 1; // End pointer at the biggest number.
        while (left < right) {
            int sum = pairs[left][0] + pairs[right][0]; // Add the two ends.
            if (sum == target) {
                return new int[] { pairs[left][1], pairs[right][1] }; // Found original positions.
            } else if (sum < target) {
                left++; // Sum is too small, move left pointer right.
            } else {
                right--; // Sum is too big, move right pointer left.
            }
        }
        return new int[0]; // No pair was found.
    }

    // Optimal: use a HashMap (a quick lookup notebook) to find the missing partner in one pass.
    public int[] optimal(int[] nums, int target) {
        if (nums == null || nums.length < 2) {
            return new int[0]; // Not enough numbers to make a pair.
        }
        Map<Integer, Integer> seen = new HashMap<>(); // Remember value -> index.
        for (int i = 0; i < nums.length; i++) {
            int need = target - nums[i]; // The partner number we need.
            if (seen.containsKey(need)) { // Did we already see the partner?
                return new int[] { seen.get(need), i }; // Return partner index and current index.
            }
            seen.put(nums[i], i); // Save current number and its index.
        }
        return new int[0]; // No pair was found.
    }
}
