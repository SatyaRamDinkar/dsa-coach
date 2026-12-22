public class Solution {
    public int[] bruteForce(int[] nums) {
        if (nums == null || nums.length == 0) return new int[0];
        int[] res = new int[nums.length];
        for (int i = 0; i < nums.length; i++) {
            int sum = 0;
            for (int j = 0; j <= i; j++) sum += nums[j];
            res[i] = sum;
        }
        return res;
    }

    public int[] better(int[] nums) {
        if (nums == null || nums.length == 0) return new int[0];
        int[] res = new int[nums.length];
        int running = 0;
        for (int i = 0; i < nums.length; i++) {
            running += nums[i];
            res[i] = running;
        }
        return res;
    }

    public int[] optimal(int[] nums) {
        if (nums == null || nums.length == 0) return new int[0];
        int[] a = nums.clone();
        for (int i = 1; i < a.length; i++) a[i] += a[i - 1];
        return a;
    }
}
