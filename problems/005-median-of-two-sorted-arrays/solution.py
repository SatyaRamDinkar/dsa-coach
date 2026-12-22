from typing import List


class Solution:
    def bruteForce(self, a: List[int], b: List[int]) -> float:
        merged = sorted(a + b)
        n = len(merged)
        mid = n // 2
        return float(merged[mid]) if n % 2 == 1 else (merged[mid - 1] + merged[mid]) / 2.0

    def better(self, a: List[int], b: List[int]) -> float:
        i = j = 0
        merged = []
        while i < len(a) and j < len(b):
            if a[i] <= b[j]:
                merged.append(a[i]); i += 1
            else:
                merged.append(b[j]); j += 1
        merged.extend(a[i:])
        merged.extend(b[j:])
        n = len(merged)
        mid = n // 2
        return float(merged[mid]) if n % 2 == 1 else (merged[mid - 1] + merged[mid]) / 2.0

    def optimal(self, a: List[int], b: List[int]) -> float:
        if len(a) > len(b):
            a, b = b, a
        m, n = len(a), len(b)
        lo, hi = 0, m
        while lo <= hi:
            i = (lo + hi) // 2
            j = (m + n + 1) // 2 - i
            l1 = float("-inf") if i == 0 else a[i - 1]
            r1 = float("inf") if i == m else a[i]
            l2 = float("-inf") if j == 0 else b[j - 1]
            r2 = float("inf") if j == n else b[j]
            if l1 <= r2 and l2 <= r1:
                if (m + n) % 2 == 1:
                    return float(max(l1, l2))
                return (max(l1, l2) + min(r1, r2)) / 2.0
            elif l1 > r2:
                hi = i - 1
            else:
                lo = i + 1
        return 0.0
