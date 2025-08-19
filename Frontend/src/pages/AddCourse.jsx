import React, { useState } from "react";
import { addCourse } from "../services/coursesApi.js";

const AddCourse = () => {
  const [formData, setFormData] = useState({ name: "", department: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await addCourse(formData);
      alert("Course added successfully!");
      setFormData({ name: "", department: "" });
    } catch (error) {
      console.error("Error adding course", error);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Course Name"
        required
      />
      <input
        name="department"
        value={formData.department}
        onChange={handleChange}
        placeholder="Department"
        required
      />
      <button type="submit">Add Course</button>
    </form>
  );
};

export default AddCourse;
