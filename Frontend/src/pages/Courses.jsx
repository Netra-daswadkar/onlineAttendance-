import React, { useEffect, useState } from "react";
import { getCourses, deleteCourse } from "../services/coursesApi";

const Courses = () => {
  const [courses, setCourses] = useState([]);

  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await deleteCourse(id);
      fetchCourses();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="p-10">
      <h2 className="text-2xl mb-4">All Courses</h2>
      <ul>
        {courses.map((course) => (
          <li key={course._id} className="mb-2 flex justify-between items-center">
            {course.name} ({course.department})
            <button
              className="bg-red-500 text-white px-2 py-1 rounded"
              onClick={() => handleDelete(course._id)}
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Courses;
