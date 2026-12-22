from typing import List


class Solution:
    # Brute force: check every pair of numbers until two add up to target.
    def bruteForce(self, nums: List[int], target: int) -> List[int]:
        if not nums or len(nums) < 2:
            return []  # Not enough numbers to make a pair.
        for i in range(len(nums)):  # Pick the first number.
            for j in range(i + 1, len(nums)):  # Pick a later number.
                if nums[i] + nums[j] == target:  # Do they add up to target?
                    return [i, j]  # Return both positions.
        return []  # No pair was found.

    # Better: sort (value, index) pairs, then use two pointers.
    def better(self, nums: List[int], target: int) -> List[int]:
        if not nums or len(nums) < 2:
            return []  # Not enough numbers to make a pair.
        pairs = sorted((val, idx) for idx, val in enumerate(nums))  # Keep original indices.
        left = 0  # Pointer at smallest number.
        right = len(pairs) - 1  # Pointer at biggest number.
        while left < right:
            total = pairs[left][0] + pairs[right][0]  # Add both ends.
            if total == target:
                return [pairs[left][1], pairs[right][1]]  # Return original positions.
            if total < target:
                left += 1  # Too small, move left pointer right.
            else:
                right -= 1  # Too big, move right pointer left.
        return []  # No pair was found.

    # Optimal: use a dictionary (a quick lookup notebook) in one pass.
    def optimal(self, nums: List[int], target: int) -> List[int]:
        if not nums or len(nums) < 2:
            return []  # Not enough numbers to make a pair.
        seen = {}  # Remember value -> index.
        for i, num in enumerate(nums):
            need = target - num  # The partner number we need.
            if need in seen:  # Did we already see the partner?
                return [seen[need], i]  # Return partner index and current index.
            seen[num] = i  # Save current number and its index.
        return []  # No pair was found.
