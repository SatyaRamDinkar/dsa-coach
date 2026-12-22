from typing import List


class Solution:
    def bruteForce(self, nums: List[int]) -> int:
        if not nums:
            return 0
        mn, mx = min(nums), max(nums)
        for d in range(mn, 0, -1):
            if mn % d == 0 and mx % d == 0:
                return d
        return 1

    def better(self, nums: List[int]) -> int:
        if not nums:
            return 0
        a = sorted(nums)
        x, y = a[0], a[-1]
        while y:
            x, y = y, x % y
        return x

    def optimal(self, nums: List[int]) -> int:
        if not nums:
            return 0
        mn, mx = min(nums), max(nums)
        while mx:
            mn, mx = mx, mn % mx
        return mn
