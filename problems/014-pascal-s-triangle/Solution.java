import java.util.ArrayList;
import java.util.List;

public class Solution {
    public List<List<Integer>> bruteForce(int numRows) {
        return optimal(numRows);
    }

    public List<List<Integer>> better(int numRows) {
        return optimal(numRows);
    }

    public List<List<Integer>> optimal(int numRows) {
        List<List<Integer>> tri = new ArrayList<>();
        for (int i = 0; i < numRows; i++) {
            List<Integer> row = new ArrayList<>(i + 1);
            for (int j = 0; j <= i; j++) {
                if (j == 0 || j == i) row.add(1);
                else row.add(tri.get(i - 1).get(j - 1) + tri.get(i - 1).get(j));
            }
            tri.add(row);
        }
        return tri;
    }
}
