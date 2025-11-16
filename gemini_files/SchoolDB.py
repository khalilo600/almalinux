import pandas as pd
import random
from faker import Faker

fake = Faker()

NUM_RECORDS = 500

# Students
def generate_students():
    return pd.DataFrame([{
        "StudentID": i + 1,
        "FirstName": fake.first_name(),
        "LastName": fake.last_name(),
        "DateOfBirth": fake.date_of_birth(minimum_age=6, maximum_age=18),
        "Gender": random.choice(["Male", "Female"]),
        "Phone": fake.phone_number(),
        "Email": fake.email(),
        "Address": fake.address().replace("\n", ", "),
        "EnrollmentDate": fake.date_between(start_date='-5y', end_date='today')
    } for i in range(NUM_RECORDS)])

# Teachers
def generate_teachers():
    return pd.DataFrame([{
        "TeacherID": i + 1,
        "FirstName": fake.first_name(),
        "LastName": fake.last_name(),
        "Email": fake.email(),
        "Phone": fake.phone_number(),
        "HireDate": fake.date_between(start_date='-10y', end_date='today'),
        "DepartmentID": random.randint(1, 10)
    } for i in range(NUM_RECORDS)])

# Departments
def generate_departments():
    return pd.DataFrame([{
        "DepartmentID": i + 1,
        "DepartmentName": f"{fake.word().capitalize()} Department",
        "OfficeLocation": fake.street_address()
    } for i in range(NUM_RECORDS)])

# Courses
def generate_courses():
    return pd.DataFrame([{
        "CourseID": i + 1,
        "CourseName": f"{fake.word().capitalize()} Studies",
        "Description": fake.sentence(),
        "DepartmentID": random.randint(1, 10),
        "TeacherID": random.randint(1, NUM_RECORDS)
    } for i in range(NUM_RECORDS)])

# Classes
def generate_classes():
    return pd.DataFrame([{
        "ClassID": i + 1,
        "ClassName": f"Grade {random.randint(1, 12)} - {random.choice(['A', 'B', 'C'])}",
        "GradeLevel": f"Grade {random.randint(1, 12)}",
        "RoomNumber": f"{random.randint(100, 499)}",
        "HomeroomTeacherID": random.randint(1, NUM_RECORDS)
    } for i in range(NUM_RECORDS)])

# Enrollments
def generate_enrollments():
    return pd.DataFrame([{
        "EnrollmentID": i + 1,
        "StudentID": random.randint(1, NUM_RECORDS),
        "CourseID": random.randint(1, NUM_RECORDS),
        "ClassID": random.randint(1, NUM_RECORDS),
        "EnrollmentDate": fake.date_between(start_date='-3y', end_date='today')
    } for i in range(NUM_RECORDS)])

# Schedules
def generate_schedules():
    return pd.DataFrame([{
        "ScheduleID": i + 1,
        "CourseID": random.randint(1, NUM_RECORDS),
        "ClassID": random.randint(1, NUM_RECORDS),
        "DayOfWeek": random.choice(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"]),
        "StartTime": fake.time(),
        "EndTime": fake.time(),
        "RoomNumber": f"{random.randint(100, 499)}"
    } for i in range(NUM_RECORDS)])

# Grades
def generate_grades():
    return pd.DataFrame([{
        "GradeID": i + 1,
        "StudentID": random.randint(1, NUM_RECORDS),
        "CourseID": random.randint(1, NUM_RECORDS),
        "Grade": random.choice(["A", "B", "C", "D", "F"]),
        "GradeDate": fake.date_between(start_date='-2y', end_date='today'),
        "Comments": fake.sentence()
    } for i in range(NUM_RECORDS)])

# Attendance
def generate_attendance():
    return pd.DataFrame([{
        "AttendanceID": i + 1,
        "StudentID": random.randint(1, NUM_RECORDS),
        "CourseID": random.randint(1, NUM_RECORDS),
        "AttendanceDate": fake.date_between(start_date='-1y', end_date='today'),
        "Status": random.choice(["Present", "Absent", "Late"]),
        "Notes": fake.sentence()
    } for i in range(NUM_RECORDS)])

# Guardians
def generate_guardians():
    return pd.DataFrame([{
        "GuardianID": i + 1,
        "FirstName": fake.first_name(),
        "LastName": fake.last_name(),
        "Phone": fake.phone_number(),
        "Email": fake.email(),
        "Relationship": random.choice(["Mother", "Father", "Guardian", "Sibling"])
    } for i in range(NUM_RECORDS)])

# StudentGuardians
def generate_student_guardians():
    return pd.DataFrame([{
        "StudentGuardianID": i + 1,
        "StudentID": random.randint(1, NUM_RECORDS),
        "GuardianID": random.randint(1, NUM_RECORDS)
    } for i in range(NUM_RECORDS)])

# Users
def generate_users():
    return pd.DataFrame([{
        "UserID": i + 1,
        "Username": fake.user_name(),
        "Password": fake.password(),
        "Role": random.choice(["Admin", "Teacher", "Student"]),
        "LinkedTeacherID": random.randint(1, NUM_RECORDS) if random.random() < 0.3 else None,
        "LinkedStudentID": random.randint(1, NUM_RECORDS) if random.random() < 0.7 else None
    } for i in range(NUM_RECORDS)])

# AuditLog
def generate_audit_log():
    return pd.DataFrame([{
        "LogID": i + 1,
        "TableName": random.choice(["Students", "Courses", "Grades", "Users"]),
        "RecordID": random.randint(1, NUM_RECORDS),
        "Action": random.choice(["INSERT", "UPDATE", "DELETE"]),
        "ActionDate": fake.date_time_this_year(),
        "PerformedBy": fake.user_name()
    } for i in range(NUM_RECORDS)])

# Save all tables to CSV
tables = {
    "Students": generate_students(),
    "Teachers": generate_teachers(),
    "Departments": generate_departments(),
    "Courses": generate_courses(),
    "Classes": generate_classes(),
    "Enrollments": generate_enrollments(),
    "Schedules": generate_schedules(),
    "Grades": generate_grades(),
    "Attendance": generate_attendance(),
    "Guardians": generate_guardians(),
    "StudentGuardians": generate_student_guardians(),
    "Users": generate_users(),
    "AuditLog": generate_audit_log()
}

for name, df in tables.items():
    df.to_csv(f"{name}.csv", index=False)
