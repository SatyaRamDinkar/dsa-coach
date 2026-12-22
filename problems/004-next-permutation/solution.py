from typing import List


class Solution:
    def bruteForce(self, nums: List[int]) -> List[int]:
        if not nums or len(nums) <= 1:
            return list(nums or [])
        return self.optimal(nums)

    def better(self, nums: List[int]) -> List[int]:
        if not nums or len(nums) <= 1:
            return list(nums or [])
        a = list(nums)
        i = len(a) - 2
        while i >= 0 and a[i] >= a[i + 1]:
            i -= 1
        if i >= 0:
            j = len(a) - 1
            while a[j] <= a[i]:
                j -= 1
            a[i], a[j] = a[j], a[i]
        a[i + 1:] = sorted(a[i + 1:])
        return a

    def optimal(self, nums: List[int]) -> List[int]:
        if not nums or len(nums) <= 1:
            return list(nums or [])
        a = list(nums)
        i = len(a) - 2
        while i >= 0 and a[i] >= a[i + 1]:
            i -= 1
        if i >= 0:
            j = len(a) - 1
            while a[j] <= a[i]:
                j -= 1
            a[i], a[j] = a[j], a[i]
        a[i + 1:] = reversed(a[i + 1:])
        return a
