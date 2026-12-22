from typing import List


class Solution:
    def bruteForce(self, matrix: List[List[int]]) -> List[List[int]]:
        if not matrix:
            return []
        m, n = len(matrix), len(matrix[0])
        return [[matrix[r][c] for r in range(m)] for c in range(n)]

    def better(self, matrix: List[List[int]]) -> List[List[int]]:
        if not matrix:
            return []
        m, n = len(matrix), len(matrix[0])
        res = [[0] * m for _ in range(n)]
        for r in range(m):
            for c in range(n):
                res[c][r] = matrix[r][c]
        return res

    def optimal(self, matrix: List[List[int]]) -> List[List[int]]:
        return [list(col) for col in zip(*matrix)] if matrix else []
