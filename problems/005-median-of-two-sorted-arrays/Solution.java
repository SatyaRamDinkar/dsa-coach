import java.util.Arrays;

public class Solution {
    public double bruteForce(int[] a, int[] b) {
        int m = a.length;
        int n = b.length;
        int[] merged = new int[m + n];
        System.arraycopy(a, 0, merged, 0, m);
        System.arraycopy(b, 0, merged, m, n);
        Arrays.sort(merged);
        int mid = (m + n) / 2;
        return (m + n) % 2 == 1 ? merged[mid] : (merged[mid - 1] + merged[mid]) / 2.0;
    }

    public double better(int[] a, int[] b) {
        int m = a.length;
        int n = b.length;
        int[] merged = new int[m + n];
        int i = 0, j = 0, k = 0;
        while (i < m && j < n) {
            merged[k++] = a[i] <= b[j] ? a[i++] : b[j++];
        }
        while (i < m) merged[k++] = a[i++];
        while (j < n) merged[k++] = b[j++];
        int mid = (m + n) / 2;
        return (m + n) % 2 == 1 ? merged[mid] : (merged[mid - 1] + merged[mid]) / 2.0;
    }

    public double optimal(int[] a, int[] b) {
        if (a.length > b.length) return optimal(b, a);
        int m = a.length, n = b.length, lo = 0, hi = m;
        while (lo <= hi) {
            int i = (lo + hi) / 2;
            int j = (m + n + 1) / 2 - i;
            int l1 = i == 0 ? Integer.MIN_VALUE : a[i - 1];
            int r1 = i == m ? Integer.MAX_VALUE : a[i];
            int l2 = j == 0 ? Integer.MIN_VALUE : b[j - 1];
            int r2 = j == n ? Integer.MAX_VALUE : b[j];
            if (l1 <= r2 && l2 <= r1) {
                if ((m + n) % 2 == 1) return Math.max(l1, l2);
                return (Math.max(l1, l2) + Math.min(r1, r2)) / 2.0;
            } else if (l1 > r2) {
                hi = i - 1;
            } else {
                lo = i + 1;
            }
        }
        return 0.0;
    }
}
