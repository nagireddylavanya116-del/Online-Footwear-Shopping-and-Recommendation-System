
print("=================Instance Method Assignments===============")

print("========Student Information System==============")
class Student:
    def __init__(self,name,roll_no,marks):
        self.name=name
        self.roll_no=roll_no
        self.marks=marks
    def display(self):
        print("Student Name:",self.name)
        print("Roll Number:",self.roll_no)
        print("marks:",self.marks)
s1=Student("lavanya",101,85)
s2=Student("Chinnu",102,90)

s1.display()
s2.display()

print("============== Bank Account Management=============")

class BankAccount:
    def __init__(self,balance):
        self.balance=balance
    def deposit(self,deposit):
        self.balance=deposit
        print(f"deposited : {deposit}")
        print(f"total balance: {self.balance}")
    def withdraw(self,amount):
        if amount <= self.balance:
            self.balance -= amount
            print(f"Withdrew amount: {amount}")
            print(f"Remaining balance in ur A/C: {self.balance}")
            
        else:
            print("Insufficient funds")
account1 = BankAccount(50000)
account1.deposit(5000)
account1.withdraw(2000)

print("=================Employee Salary Calculator===============")

class Employee:
    def __init__(self,name,basic_salary,bonus):
        self.name=name
        self.basic_salary=basic_salary
        self.bonus=bonus
    def calculate_salary(self):
        total_salary = self.basic_salary + self.bonus
        return total_salary
    def display_details(self):
        print("Employee name:",self.name)
        print("Basic Salary:", self.basic_salary)
        print("Bonus:", self.bonus)
        print("Total Salary:", self.calculate_salary())

emp1 = Employee("lavanya", 25000, 5000)
emp2 = Employee("sukumar", 30000, 7000)
emp3 = Employee("vinay", 35000, 8000)
emp1.display_details()
emp2.display_details()

print("================= Rectangle Area Calculator ====================")

class Rectangle:
    def __init__(self,length,width):
        self.length=length
        self.width=width
    def area(self):
        return self.length * self.width
    def perimeter(self):
        return 2 * (self.length + self.width)

rectangle1 = Rectangle(10, 10)
print(f"Area: {rectangle1.area()}")
print(f"Perimeter: {rectangle1.perimeter()}")

print("================Product Inventory System======================")

class Product:
    def __init__(self,product_name, price,quantity):
        self.product_name=product_name
        self.price=price
        self.quantity=quantity
        def sell_product(self, quantity):
            if quantity <= 0:
                print("Error: Please enter a valid quantity.")

            elif quantity > self.quantity:
                print("Error:sorryy! enough stock is not available.")

            else:
                self.quantity = self.quantity - quantity
                print(quantity, "items sold successfully!")
                print("Updated Stock:", self.quantity)

    # Method to add stock
    def add_stock(self, quantity):
        if quantity <= 0:
            print("Error: Please enter a positive quantity.")

        else:
            self.quantity = self.quantity + quantity
            print(quantity, "items added successfully!")
            print("Updated Stock:", self.quantity)

    # Method to display product details
    def display_product(self):
        print("\n----- Product Details -----")
        print("Product Name:", self.product_name)
        print("Price:", self.price)
        print("Available Quantity:", self.quantity)

product1 = Product("Laptop", 50000, 10)
product2 = Product("Mobile", 20000, 15)
product3 = Product("Headphones", 2000, 20)

# Display initial product details
product1.display_product()

# Selling products
product1.display_product()

# Display final product details
product1.display_product()
product2.display_product()
product3.display_product()

print("==================Class Method Assignments====================")

print("==============School Management System=====================")

class School:
    school_name = "ABC Public School"
    def __init__(self, student_name, roll_no):
        self.student_name = student_name
        self.roll_no = roll_no
    @classmethod
    def change_school_name(cls, new_name):
        cls.school_name = new_name
    def display_student(self):
        print("Student Name:", self.student_name)
        print("Roll Number:", self.roll_no)
        print("School Name:", self.school_name)

student1 = School("lavanya", 101)

# Display details before changing school name
print("Before Changing School Name")
student1.display_student()
School.change_school_name("spgopireddy high School")

# Display details after changing school name
print("\nAfter Changing School Name")
student1.display_student()


print("==================Employee Company Management=====================")

class Employee:
    company_name = "Tech Solutions"
    def __init__(self,name,salary):
        self.name=name
        self.salary=salary
    @classmethod
    def change_company_name(cls,new_name):
        cls.new_name=new_name
    def display_employee(self):
        print("Employee name:",self.name)
        print("employee salary",self.salary)

employee1=Employee("Anusha",20000)
Employee.change_company_name("Global Technologies")
employee1.display_employee()

print("=====================Student Counter==========================")


class Student:
    student_count = 0
    def __init__(self, name):
        self.name = name
        Student.student_count += 1
    @classmethod
    def get_student_count(cls):
        return cls.student_count
    def display_student(self):
        print("Student Name:", self.name)

student1 = Student("sukumarreddy")
student2 = Student("mahalakshimi")
student3 = Student("sreenuvasulureddy")
student4 = Student("lavanyareddy")
student5 = Student("vinayreddy")
student1.display_student()
student2.display_student()
student3.display_student()
student4.display_student()
student5.display_student()

print("\nTotal Number of Students:", Student.get_student_count())


print("==============Temperature Converter====================")


class Temperature:
    def __init__(self, celsius):
        self.celsius = celsius
    @classmethod
    def from_fahrenheit(cls, fahrenheit):
        celsius = (fahrenheit - 32) * 5 / 9
        return cls(celsius)
    def to_fahrenheit(self):
        fahrenheit = (self.celsius * 9 / 5) + 32
        return fahrenheit
    def display_temperature(self):
        print("Temperature in Celsius:", round(self.celsius, 2))
        print("Temperature in Fahrenheit:", round(self.to_fahrenheit(), 2))

temp1 = Temperature(37)

temp2 = Temperature.from_fahrenheit(100)
print("Temperature Created using Celsius")
temp1.display_temperature()

print("Temperature Created using Fahrenheit")
temp2.display_temperature()


print("===================Online Shopping System================")



class ShoppingCart:
    store_name = "Smart Store"
    total_carts = 0

    def __init__(self, customer_name):
        self.customer_name = customer_name
        self.items = []
        self.total_amount = 0

        ShoppingCart.total_carts += 1

    def add_item(self, item, price):
        self.items.append(item)
        self.total_amount += price

    def display_cart(self):
        print("Customer Name:", self.customer_name)
        print("Store Name:", ShoppingCart.store_name)
        print("Items:", self.items)
        print("Total Amount:", self.total_amount)
    @classmethod
    def change_store_name(cls, name):
        cls.store_name = name
    @classmethod
    def get_total_carts(cls):
        return cls.total_carts

cart1 = ShoppingCart("lavanya")
cart2 = ShoppingCart("vinay")
cart1.add_item("Laptop", 50000)
cart1.add_item("Mouse", 1000)

cart2.add_item("Mobile", 20000)

# Changing store name
ShoppingCart.change_store_name("Global Technologies")

cart1.display_cart()
cart2.display_cart()

print("Total Carts:", ShoppingCart.get_total_carts())
