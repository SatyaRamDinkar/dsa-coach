public class Solution {
    public int[][] bruteForce(int[][] matrix) {
        if (matrix == null || matrix.length == 0) return new int[0][0];
        int m = matrix.length, n = matrix[0].length;
        int[][] res = new int[n][m];
        for (int c = 0; c < n; c++) {
            for (int r = 0; r < m; r++) {
                res[c][r] = matrix[r][c];
            }
        }
        return res;
    }

    public int[][] better(int[][] matrix) {
        if (matrix == null || matrix.length == 0) return new int[0][0];
        int m = matrix.length, n = matrix[0].length;
        int[][] res = new int[n][m];
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                res[c][r] = matrix[r][c];
            }
        }
        return res;
    }

    public int[][] optimal(int[][] matrix) {
        return better(matrix);
    }
}
