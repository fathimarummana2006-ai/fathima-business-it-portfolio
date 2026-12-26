# Guided practice example: basic Python calculator
first = float(input("Enter the first number: "))
second = float(input("Enter the second number: "))
print("Sum:", first + second)
print("Difference:", first - second)
print("Product:", first * second)
if second != 0:
    print("Quotient:", first / second)
else:
    print("Division by zero is not available.")
