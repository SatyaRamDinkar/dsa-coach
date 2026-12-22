from typing import List


class Solution:
    def bruteForce(self, nums: List[int]) -> int:
        if not nums:
            return 0
        best = nums[0]
        for i in range(len(nums)):
            s = 0
            for j in range(i, len(nums)):
                s += nums[j]
                best = max(best, s)
        return best

    def better(self, nums: List[int]) -> int:
        if not nums:
            return 0
        prefix = min_p = 0
        best = nums[0]
        for x in nums:
            prefix += x
            best = max(best, prefix - min_p)
            min_p = min(min_p, prefix)
        return best

    def optimal(self, nums: List[int]) -> int:
        if not nums:
            return 0
        cur = best = nums[0]
        for x in nums[1:]:
            cur = max(x, cur + x)
            best = max(best, cur)
        return best
