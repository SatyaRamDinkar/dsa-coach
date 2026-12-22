public class Solution {
    // Brute force: check every single number in the grid.
    public int bruteForce(int[][] grid) {
        if (grid == null || grid.length == 0) {
            return 0;
        }
        int count = 0;
        for (int[] row : grid) {
            for (int num : row) {
                if (num < 0) {
                    count++;
                }
            }
        }
        return count;
    }

    // Normal: binary search each sorted row for the first negative number.
    public int better(int[][] grid) {
        if (grid == null || grid.length == 0) {
            return 0;
        }
        int count = 0;
        for (int[] row : grid) {
            int lo = 0;
            int hi = row.length;
            while (lo < hi) {
                int mid = lo + (hi - lo) / 2;
                if (row[mid] < 0) {
                    hi = mid;
                } else {
                    lo = mid + 1;
                }
            }
            count += row.length - lo;
        }
        return count;
    }

    // Optimal: staircase walk from top-right corner in O(m + n) time.
    public int optimal(int[][] grid) {
        if (grid == null || grid.length == 0) {
            return 0;
        }
        int rows = grid.length;
        int cols = grid[0].length;
        int r = 0;
        int c = cols - 1;
        int count = 0;
        while (r < rows && c >= 0) {
            if (grid[r][c] < 0) {
                count += (rows - r);
                c--;
            } else {
                r++;
            }
        }
        return count;
    }
}
