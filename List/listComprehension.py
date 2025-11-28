#list Comprehension : A list comprehension is a concise way to create lists.
#It consists of brackets containing an expression followed by a for clause, 
#then zero or more for or if clauses. The expressions can be anything, meaning you can put in all kinds of objects in lists.    

#syntax : [expression for item in iterable if condition == True]
#example : create a list of squares of even numbers from 1 to 10

squares = [x**2 for x in range(1,11) if x%2 == 0]
print(squares)

a = [x for x in (x for x in 'Geeks 22966 for Geeks' if x.isdigit()) if
(x in ([x for x in range(20)]))] 
print(a) 


a = 'Geeks 22536 for 445 Geeks'
b = [x for x in (int(x) for x in a if x.isdigit()) if x%2 == 0] 
print(b) 

a = ['Geeks', 'for', 'Geeks'] 
b = [i[0].upper() for i in a] 
print(b) 


li = [2, 3, 9] 
li = [[x for x in[li]] for x in range(3)] 
print (li) 


li = ['a', 'b', 'c'] * -3
print(li)

li = ['Harsh', 'Pratik', 'Bob', 'Dhruv'] 
print (li[1][-1]) 


a = [10, 20, 30, 40, 50] 
b = [1, 2, 3, 4, 5] 



#The zip() function in Python combines multiple iterables such as lists, tuples, strings, dict etc, into a single iterator of tuples where each tuple contains elements from the input iterables at the same index.
# In the given code the lists 'a' and 'b' are combined by the zip method and then the difference between the elements from a and b are added to the new list ( subtracted ).

subtracted = list()
for a, b in zip(a, b):
    item = a -b
    subtracted.append(item)

print(subtracted)

a = ['python', 'learning', '@', 'Geeks', 'for', 'Geeks'] 
print(a[0:6:2])


a = ['Learn', 'Quiz', 'Practice', 'Contribute'] 
b = a 
c = a[:] 

b[0] = 'Code'
c[1] = 'Mcq'

count = 0
for c in (a, b, c): 
	if c[0] == 'Code': 
		count += 1
	if c[1] == 'Mcq': 
		count += 10

print (count) 
