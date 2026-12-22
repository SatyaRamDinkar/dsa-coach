from typing import List


class Solution:
    def bruteForce(self, nums: List[int]) -> int:
        if not nums or len(nums) < 2:
            return 0
        count = 0
        for i in range(len(nums)):
            for j in range(i + 1, len(nums)):
                if nums[i] > nums[j]:
                    count += 1
        return count

    def better(self, nums: List[int]) -> int:
        return self.optimal(nums)

    def optimal(self, nums: List[int]) -> int:
        def sort(a):
            if len(a) <= 1:
                return a, 0
            mid = len(a) // 2
            left, c1 = sort(a[:mid])
            right, c2 = sort(a[mid:])
            merged, i, j, inv = [], 0, 0, c1 + c2
            while i < len(left) and j < len(right):
                if left[i] <= right[j]:
                    merged.append(left[i]); i += 1
                else:
                    inv += len(left) - i
                    merged.append(right[j]); j += 1
            merged.extend(left[i:])
            merged.extend(right[j:])
            return merged, inv

        return sort(list(nums or []))[1]
