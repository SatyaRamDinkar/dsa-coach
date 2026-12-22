public class Solution {
    // Brute force: compute every customer's total into an array, then pick the max.
    public int bruteForce(int[][] accounts) {
        if (accounts == null || accounts.length == 0) {
            return 0; // No customers.
        }
        int[] totals = new int[accounts.length]; // Store each customer's total.
        for (int i = 0; i < accounts.length; i++) {
            int sum = 0;
            for (int money : accounts[i]) {
                sum += money; // Add all bank accounts.
            }
            totals[i] = sum;
        }
        int best = 0;
        for (int t : totals) {
            if (t > best) {
                best = t; // Pick the largest total.
            }
        }
        return best;
    }

    // Normal: track the running maximum without using an extra array.
    public int better(int[][] accounts) {
        if (accounts == null || accounts.length == 0) {
            return 0;
        }
        int best = 0;
        for (int i = 0; i < accounts.length; i++) {
            int sum = 0;
            for (int j = 0; j < accounts[i].length; j++) {
                sum += accounts[i][j];
            }
            if (sum > best) {
                best = sum;
            }
        }
        return best;
    }

    // Optimal: single pass with Math.max and O(1) extra space.
    public int optimal(int[][] accounts) {
        if (accounts == null || accounts.length == 0) {
            return 0;
        }
        int best = 0;
        for (int[] customer : accounts) {
            int sum = 0;
            for (int bank : customer) {
                sum += bank;
            }
            best = Math.max(best, sum);
        }
        return best;
    }
}
