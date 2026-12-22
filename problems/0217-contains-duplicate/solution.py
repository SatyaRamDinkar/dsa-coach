from typing import List


class Solution:
    # Brute force: compare every number with every number after it.
    def bruteForce(self, nums: List[int]) -> bool:
        if not nums or len(nums) < 2:
            return False  # Zero or one number cannot have a duplicate.
        for i in range(len(nums)):  # Pick first number.
            for j in range(i + 1, len(nums)):  # Pick a later number.
                if nums[i] == nums[j]:  # Are they the same?
                    return True  # Duplicate found!
        return False  # Every number was unique.

    # Better: sort a copy so any duplicates stand next to each other.
    def better(self, nums: List[int]) -> bool:
        if not nums or len(nums) < 2:
            return False  # Zero or one number cannot have a duplicate.
        sorted_nums = sorted(nums)  # Sort from smallest to largest.
        for i in range(1, len(sorted_nums)):  # Check neighbors.
            if sorted_nums[i] == sorted_nums[i - 1]:  # Same as previous?
                return True  # Duplicate found!
        return False  # No duplicates found.

    # Optimal: use a set (a basket that remembers numbers we already saw).
    def optimal(self, nums: List[int]) -> bool:
        if not nums or len(nums) < 2:
            return False  # Zero or one number cannot have a duplicate.
        seen = set()  # Basket of seen numbers.
        for num in nums:  # Look at each number once.
            if num in seen:  # Already in the basket?
                return True  # Duplicate found!
            seen.add(num)  # Put it in the basket.
        return False  # All numbers were unique.
