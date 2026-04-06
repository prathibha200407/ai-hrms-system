from fastapi import FastAPI
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# ✅ CORS (IMPORTANT for frontend connection)
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Employee Model
class Employee(BaseModel):
    name: str
    designation: str
    department: str
    joining_date: str
    manager: str
    contact: str

# Temporary storage
employees = []

# Home route
@app.get("/")
def home():
    return {"message": "HRMS Backend Running Successfully 🚀"}

# Add employee with AI checks
@app.post("/add-employee")
def add_employee(emp: Employee):

    # Check incomplete profile
    if len(emp.name) < 2 or len(emp.contact) < 5:
        return {
            "message": "Incomplete employee profile ⚠️",
            "data": emp
        }

    # Check duplicate
    for e in employees:
        if e.name == emp.name and e.contact == emp.contact:
            return {
                "message": "Duplicate employee detected ⚠️",
                "data": emp
            }

    employees.append(emp)

    return {
        "message": "Employee added successfully",
        "data": emp
    }

# Get all employees
@app.get("/employees")
def get_employees():
    return {"employees": employees}

# Search employee
@app.get("/search")
def search_employee(name: str = None, department: str = None):
    result = []

    for emp in employees:
        if name and name.lower() in emp.name.lower():
            result.append(emp)
        elif department and department.lower() in emp.department.lower():
            result.append(emp)

    return {"results": result}

# AI Bio Generator
@app.post("/generate-bio")
def generate_bio(emp: Employee):
    bio = f"{emp.name} is working as a {emp.designation} in the {emp.department} department. \
They joined on {emp.joining_date} and report to {emp.manager}. \
They can be contacted at {emp.contact}. \
They are a valuable asset to the organization."

    return {"generated_bio": bio}