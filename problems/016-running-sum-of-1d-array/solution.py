from typing import List


class Solution:
    def bruteForce(self, nums: List[int]) -> List[int]:
        return [sum(nums[: i + 1]) for i in range(len(nums))]

    def better(self, nums: List[int]) -> List[int]:
        res, running = [], 0
        for x in nums:
            running += x
            res.append(running)
        return res

    def optimal(self, nums: List[int]) -> List[int]:
        a = list(nums)
        for i in range(1, len(a)):
            a[i] += a[i - 1]
        return a
