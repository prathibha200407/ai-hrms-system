import { useState } from "react";

function App() {
  const [name, setName] = useState("");
  const [designation, setDesignation] = useState("");
  const [department, setDepartment] = useState("");
  const [joiningDate, setJoiningDate] = useState("");
  const [manager, setManager] = useState("");
  const [contact, setContact] = useState("");
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");

  const addEmployee = async () => {
    const response = await fetch("http://127.0.0.1:8000/add-employee", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        designation,
        department,
        joining_date: joiningDate,
        manager,
        contact,
      }),
    });

    const data = await response.json();
    alert(data.message);
  };

  const fetchEmployees = async () => {
    const response = await fetch("http://127.0.0.1:8000/employees");
    const data = await response.json();
    setEmployees(data.employees);
  };

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>AI HRMS System</h1>

      <div style={styles.form}>
        <input style={styles.input} placeholder="Name" onChange={(e) => setName(e.target.value)} />
        <input style={styles.input} placeholder="Designation" onChange={(e) => setDesignation(e.target.value)} />
        <input style={styles.input} placeholder="Department" onChange={(e) => setDepartment(e.target.value)} />
        <input style={styles.input} placeholder="Joining Date" onChange={(e) => setJoiningDate(e.target.value)} />
        <input style={styles.input} placeholder="Manager" onChange={(e) => setManager(e.target.value)} />
        <input style={styles.input} placeholder="Contact" onChange={(e) => setContact(e.target.value)} />

        <button style={styles.button} onClick={addEmployee}>
          Add Employee
        </button>
      </div>

      <button style={styles.showBtn} onClick={fetchEmployees}>
        Show Employees
      </button>

      <input
        style={styles.search}
        placeholder="Search by name or department..."
        onChange={(e) => setSearch(e.target.value)}
      />

      <div style={styles.list}>
        {filteredEmployees.map((emp, index) => (
          <div
            key={index}
            style={styles.card}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "scale(1.05)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "scale(1)";
            }}
          >
            <h2 style={styles.name}>{emp.name}</h2>
            <p style={styles.text}>{emp.designation}</p>
            <p style={styles.subText}>{emp.department}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    padding: "30px",
    minHeight: "100vh",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "white",
  },
  title: {
    marginBottom: "20px",
  },
  form: {
    background: "rgba(255,255,255,0.1)",
    backdropFilter: "blur(10px)",
    padding: "20px",
    borderRadius: "12px",
    width: "320px",
    margin: "auto",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
  },
  input: {
    width: "90%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "none",
    outline: "none",
  },
  button: {
    padding: "10px",
    width: "100%",
    background: "linear-gradient(45deg, #00c6ff, #0072ff)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  showBtn: {
    marginTop: "20px",
    padding: "10px 20px",
    background: "linear-gradient(45deg, #ff7e5f, #feb47b)",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
  search: {
    marginTop: "15px",
    padding: "10px",
    width: "300px",
    borderRadius: "6px",
    border: "none",
    outline: "none",
  },
  list: {
    marginTop: "20px",
  },
  card: {
    background: "white",
    margin: "15px auto",
    padding: "20px",
    width: "320px",
    borderRadius: "12px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.2)",
    transition: "transform 0.3s ease",
  },
  name: {
    marginBottom: "10px",
    color: "#333",
  },
  text: {
    fontSize: "16px",
    color: "#444",
  },
  subText: {
    color: "#777",
  },
};

export default App;