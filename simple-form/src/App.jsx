import { useState } from "react";
import "./App.css";

function App() {
  
  const [formData, setFormData] = useState({
    name: "",
    studentId: "",
    email: "",
    password: "",
    institution: "",
    course: "",
    year: "",
  });

  const [errors, setErrors] = useState({});

  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Validation form
  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Email is invalid";
    if (!formData.password) newErrors.password = "Password is required";
    else if (formData.password.length < 6)
      newErrors.password = "Password must be at least 6 characters";
    if (!formData.institution.trim()) newErrors.institution = "Institution is required";
    else if (!/University|College|Institute/i.test(formData.institution))
      newErrors.institution = "Only tertiary institutions are allowed";
    if (!formData.course.trim()) newErrors.course = "Course name is required";
    if (!formData.year.trim()) newErrors.year = "Year of study is required";
     else if (!/^[1-9][0-9]*$/.test(formData.year))
      newErrors.year = "Year of study must be a positive integer";
    if (!formData.studentId) {
     newErrors.studentId = "Student ID is required";
     } else if (!/^\d{9}$/.test(formData.studentId)) {
         newErrors.studentId = "Student ID must be exactly 9 digits";
     }



    return newErrors;
  };

  //  submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const formErrors = validate();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
    } else {
      setErrors({});
      alert(`Form submitted successfully!\n${JSON.stringify(formData, null, 2)}`);
      setFormData({ name: "", email: "", password: "" });
    }
  };

  return (
    <div className="app">
      <h1 className="title">---Simple Form---</h1>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className="error">{errors.name}</p>}
        </div>
        
        <div className="stu-id">
          <label>Student ID:</label>
          <input
            type="text"
            name="studentId"
            value={formData.studentId || ""}
            onChange={handleChange}
          />
        </div>
        {errors.studentId && <p className="error">{errors.studentId}</p>}

        <div className="form-group">
          <label> Student Email:</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}
        </div>

        <div className="form-group">
          <label>Password:</label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}
          <h2 className="caution">Note:Password must be atleast 6 characters</h2>
        </div>

        <div className="form-group">
          <label>Institution Nmae</label>
          <input
            type="text"
            name="institution"
            value={formData.institution || ""}
            onChange={handleChange}
            
          />
          <h2 className="caution">Note:Only tertiary institutions are allowed.</h2>
        </div>
        {errors.institution && <p className="error">{errors.institution}</p>}
        

        <div className="form-group">
          <label>Course Name</label>
          <input
            type="text"
            name="course"
            value={formData.course || ""}
            onChange={handleChange}
          />
           
        </div>
        {errors.course && <p className="error">{errors.course}</p>} 

        <div className="form-group">
          <label>Year of Study</label>
          <input
            type="text"
            name="year"
            value={formData.year || ""}
            onChange={handleChange}
          />
        </div>
        {errors.year && <p className="error">{errors.year}</p>}

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;
