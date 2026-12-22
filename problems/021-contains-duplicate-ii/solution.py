from typing import List


class Solution:
    def bruteForce(self, nums: List[int], k: int) -> bool:
        if not nums or len(nums) < 2 or k <= 0:
            return False
        for i in range(len(nums)):
            for j in range(i + 1, min(len(nums), i + k + 1)):
                if nums[i] == nums[j]:
                    return True
        return False

    def better(self, nums: List[int], k: int) -> bool:
        if not nums or len(nums) < 2 or k <= 0:
            return False
        last = {}
        for i, x in enumerate(nums):
            if x in last and i - last[x] <= k:
                return True
            last[x] = i
        return False

    def optimal(self, nums: List[int], k: int) -> bool:
        if not nums or len(nums) < 2 or k <= 0:
            return False
        window = set()
        for i, x in enumerate(nums):
            if x in window:
                return True
            window.add(x)
            if len(window) > k:
                window.remove(nums[i - k])
        return False
