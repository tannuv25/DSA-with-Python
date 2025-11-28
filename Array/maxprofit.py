"""
Best time to buy and sell stock
You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock.
Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.
"""

prices = [7, 1, 5, 3, 6, 4]

class Solution:
    def maxProfit(self, prices: list[int])-> int:
        n = len(prices)
        min_price = prices[0]
        ans = 0
        for i in range(1,n):
            curr_profit = prices[i]- min_price
            ans = max(curr_profit, ans)
            min_price = min(min_price, prices[i])
        return ans
obj = Solution()
print(obj.maxProfit(prices))

# class Solution:
#     def maxProfit(self, prices: list[int]) -> int:
#         n = len(prices)
#         min_price = prices[0]
#         max_profit = 0
#         for i in range(1, n):
#             if prices[i] < min_price:
#                 min_price = prices[i]
#             else:
#                 profit = prices[i] - min_price
#                 if profit > max_profit:
#                     max_profit = profit
#         return max_profit
# obj = Solution()
# print(obj.maxProfit(prices))