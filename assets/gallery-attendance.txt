# Student Attendance System
student_name = input("Enter student name: ")
student_id = input("Enter student ID: ")
days = int(input("Enter total number of days: "))

attendance = []

for i in range(days):
    status = input(f"Day {i+1} (P/A): ").upper()
    if status == "P":
        attendance.append(1)
    else:
        attendance.append(0)

total_present = sum(attendance)
percentage = (total_present / days) * 100

print("\n--- Attendance Report ---")
print(f"Name: {student_name}")
print(f"ID: {student_id}")
print(f"Total Days: {days}")
print(f"Days Present: {total_present}")
print(f"Attendance Percentage: {percentage:.2f}%")

if percentage >= 80:
    print("Status: Excellent Attendance")
elif percentage >= 60:
    print("Status: Good Attendance")
else:
    print("Status: Needs Improvement")