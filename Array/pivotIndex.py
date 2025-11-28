"""
Find Pivot Index (Prefix Sum Approach)
The pivot index is the index where the sum of all the numbers strictly to the left of the index is equal to the sum of all the numbers strictly to the index's right.
If the index is on the left edge of the array, then the left sum is 0 because there are no elements to the left. This also applies to the right edge of the array.
Return the leftmost pivot index. If no such index exists, return -1.
Given an array of integers nums, return the pivot index of this array.
"""

nums = [1, 7, 3, 6, 5, 6]

class Solution:
    def pivotIndex(self, nums: list[int]) -> int:
        total_sum = sum(nums)
        left_sum = 0
        n = len(nums)
        for i in range(n):
            right_sum = total_sum - left_sum - nums[i]
            if left_sum == right_sum:
                return i
            left_sum += nums[i]
        return -1
obj = Solution()
print(obj.pivotIndex(nums))