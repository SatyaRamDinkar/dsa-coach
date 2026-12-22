from typing import List


class Solution:
    # Brute force: store all row sums, then find the maximum.
    def bruteForce(self, accounts: List[List[int]]) -> int:
        if not accounts:
            return 0
        totals = [sum(row) for row in accounts]
        return max(totals)

    # Normal: track running max without storing an extra list.
    def better(self, accounts: List[List[int]]) -> int:
        if not accounts:
            return 0
        best = 0
        for row in accounts:
            total = sum(row)
            if total > best:
                best = total
        return best

    # Optimal: single pass generator with O(1) extra space.
    def optimal(self, accounts: List[List[int]]) -> int:
        if not accounts:
            return 0
        return max(sum(customer) for customer in accounts)
