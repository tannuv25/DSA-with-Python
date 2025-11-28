#Frequency of Elements in an Array

list1 = [1,2,2,3,4,4,4,5]
freq = {}

for i in list1:
    if i in freq:
        freq[i] += 1
    else:
        freq[i] = 1

print(freq)
for i in freq:
    print(f"Element {i} has frequency {freq[i]}")