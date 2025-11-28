a = [10,20, "Tannu", 30.5, True ]
print(a)
print(type(a)) 

#adding element in list

#append() : to add element at the end of the list
#insert() : to add element at the specific index
#extend() : to add multiple elements at the end of the list

a.append("Hello")
print(a)

a.insert(2, "Python")
print(a)

a.extend([100,200,300])
print(a)    


#remove element from list
#remove() : to remove specific element from the list
#pop() : to remove element from specific index
#clear() : to remove all elements from the list
a.remove("Tannu")
print(a)

a.pop(3)
print(a)

a.clear()
print(a)

#delete list
del a
#print(a)  #NameError: name 'a' is not defined

#accessing elements from list
b = [10,20, "Tannu", 30.5, True ]
print(b[0])
print(b[2])
print(b[-1])
print(b[-3])

#iterating list
for i in b:
    print(i)

for i in range(len(b)):
    print(b[i])