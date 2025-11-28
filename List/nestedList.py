#nested List : A nested list is a list that contains other lists as its elements.
#nested list is a list within a list    

a = [10,20, ["Tannu", 30.5, True], [100,200,300] ]
print(a)
print(type(a))

matrix = [ [1,2,3], [4,5,6], [7,8,9] ]
print(matrix)
print(type(matrix))
print(matrix[0])  #first row
print(matrix[1])  #second row

print(matrix[0][0])  #first row first column
print(matrix[1][1])

print(matrix[2][2])
print(matrix[1][0])  #second row first column   