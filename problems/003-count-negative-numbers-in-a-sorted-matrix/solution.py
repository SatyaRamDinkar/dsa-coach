from typing import List


class Solution:
    def bruteForce(self, grid: List[List[int]]) -> int:
        if not grid:
            return 0
        count = 0
        for row in grid:
            for num in row:
                if num < 0:
                    count += 1
        return count

    def better(self, grid: List[List[int]]) -> int:
        if not grid:
            return 0
        count = 0
        for row in grid:
            lo, hi = 0, len(row)
            while lo < hi:
                mid = (lo + hi) // 2
                if row[mid] < 0:
                    hi = mid
                else:
                    lo = mid + 1
            count += len(row) - lo
        return count

    def optimal(self, grid: List[List[int]]) -> int:
        if not grid:
            return 0
        rows, cols = len(grid), len(grid[0])
        r, c, count = 0, cols - 1, 0
        while r < rows and c >= 0:
            if grid[r][c] < 0:
                count += (rows - r)
                c -= 1
            else:
                r += 1
        return count
