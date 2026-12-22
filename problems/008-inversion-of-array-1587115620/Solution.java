public class Solution {
    public long bruteForce(int[] nums) {
        if (nums == null || nums.length < 2) return 0;
        long count = 0;
        for (int i = 0; i < nums.length; i++) {
            for (int j = i + 1; j < nums.length; j++) {
                if (nums[i] > nums[j]) count++;
            }
        }
        return count;
    }

    public long better(int[] nums) {
        return optimal(nums);
    }

    public long optimal(int[] nums) {
        if (nums == null || nums.length < 2) return 0;
        int[] a = nums.clone();
        int[] tmp = new int[a.length];
        return mergeSort(a, tmp, 0, a.length - 1);
    }

    private long mergeSort(int[] a, int[] tmp, int lo, int hi) {
        if (lo >= hi) return 0;
        int mid = lo + (hi - lo) / 2;
        long count = mergeSort(a, tmp, lo, mid) + mergeSort(a, tmp, mid + 1, hi);
        int i = lo, j = mid + 1, k = lo;
        while (i <= mid && j <= hi) {
            if (a[i] <= a[j]) tmp[k++] = a[i++];
            else {
                count += (mid - i + 1);
                tmp[k++] = a[j++];
            }
        }
        while (i <= mid) tmp[k++] = a[i++];
        while (j <= hi) tmp[k++] = a[j++];
        System.arraycopy(tmp, lo, a, lo, hi - lo + 1);
        return count;
    }
}
