from typing import List


class Solution:
    def bruteForce(self, numRows: int) -> List[List[int]]:
        return self.optimal(numRows)

    def better(self, numRows: int) -> List[List[int]]:
        return self.optimal(numRows)

    def optimal(self, numRows: int) -> List[List[int]]:
        tri = []
        for i in range(numRows):
            row = [1] * (i + 1)
            for j in range(1, i):
                row[j] = tri[i - 1][j - 1] + tri[i - 1][j]
            tri.append(row)
        return tri
