public class Solution {
    public int bruteForce(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int best = nums[0];
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = i; j < nums.length; j++) {
                sum += nums[j];
                best = Math.max(best, sum);
            }
        }
        return best;
    }

    public int better(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int prefix = 0, minPrefix = 0, best = nums[0];
        for (int x : nums) {
            prefix += x;
            best = Math.max(best, prefix - minPrefix);
            minPrefix = Math.min(minPrefix, prefix);
        }
        return best;
    }

    public int optimal(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int cur = nums[0], best = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }
}
