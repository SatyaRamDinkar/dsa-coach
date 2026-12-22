class Solution:
    # Brute force: cross off matching letters one by one from t.
    def bruteForce(self, s: str, t: str) -> bool:
        if s is None or t is None or len(s) != len(t):
            return False  # Different lengths cannot be anagrams.
        t_list = list(t)  # Copy second word so we can cross off letters.
        used = [False] * len(t_list)  # Track which letters are already used.
        for ch in s:  # Pick each letter in s.
            matched = False
            for j, tch in enumerate(t_list):  # Look for it in t.
                if not used[j] and tch == ch:
                    used[j] = True  # Cross it off.
                    matched = True
                    break
            if not matched:
                return False  # Letter was missing.
        return True  # Every letter matched.

    # Better: sort both words and check if they are equal.
    def better(self, s: str, t: str) -> bool:
        if s is None or t is None or len(s) != len(t):
            return False  # Different lengths cannot be anagrams.
        return sorted(s) == sorted(t)  # Sorted letters must match exactly.

    # Optimal: count each letter with a dictionary (letter -> count).
    def optimal(self, s: str, t: str) -> bool:
        if s is None or t is None or len(s) != len(t):
            return False  # Different lengths cannot be anagrams.
        count = {}  # Notebook of letter counts.
        for c1, c2 in zip(s, t):
            count[c1] = count.get(c1, 0) + 1  # Add 1 for s.
            count[c2] = count.get(c2, 0) - 1  # Subtract 1 for t.
        return all(v == 0 for v in count.values())  # Every count must be zero.
