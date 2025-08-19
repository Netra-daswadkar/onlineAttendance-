// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { toast } from "react-toastify";

// const API_URL = "http://localhost:5000/api/v1/courses";

// const getAuthToken = () => localStorage.getItem("token");

// const AdminCourses = () => {
//   const [courses, setCourses] = useState([]);
//   const [name, setName] = useState("");
//   const [department, setDepartment] = useState("");
//   const [year, setYear] = useState("");
//   const [semester, setSemester] = useState("");
//   const [outcomes, setOutcomes] = useState("");
//   const [marks, setMarks] = useState("");
//   const [editingId, setEditingId] = useState(null);
//   const [showForm, setShowForm] = useState(false);

//   const departments = ["CO", "IT", "ENTC", "EE", "ME", "AUTO", "CE"];
//   const years = ["FY", "SY", "TY"];
//   const semesterOptions = { FY: ["1", "2"], SY: ["3", "4"], TY: ["5", "6"] };

//   const fetchCourses = async () => {
//     try {
//       const res = await axios.get(`${API_URL}/`, {
//         headers: { Authorization: `Bearer ${getAuthToken()}` },
//       });
//       setCourses(res.data);
//     } catch (err) {
//       console.error(err);
//     }
//   };

//   useEffect(() => {
//     fetchCourses();
//   }, []);

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const courseData = {
//       name,
//       department,
//       year,
//       semester,
//       outcomes: outcomes.split(",").map((o) => o.trim()),
//       marks,
//     };

//     try {
//       if (editingId) {
//         await axios.put(`${API_URL}/${editingId}`, courseData, {
//           headers: { Authorization: `Bearer ${getAuthToken()}` },
//         });
//         toast.success("Course updated successfully ✅");
//         setEditingId(null);
//       } else {
//         await axios.post(`${API_URL}/`, courseData, {
//           headers: { Authorization: `Bearer ${getAuthToken()}` },
//         });
//         toast.success("Course added successfully 🎉");
//       }

//       setName("");
//       setDepartment("");
//       setYear("");
//       setSemester("");
//       setOutcomes("");
//       setMarks("");
//       setShowForm(false);
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//       toast.error("Error saving course ❌");
//     }
//   };

//   const handleEdit = (course) => {
//     setEditingId(course._id);
//     setName(course.name);
//     setDepartment(course.department);
//     setYear(course.year || "");
//     setSemester(course.semester || "");
//     setOutcomes(course.outcomes ? course.outcomes.join(", ") : "");
//     setMarks(course.marks || "");
//     setShowForm(true);
//   };

//   const handleDelete = async (id) => {
//     try {
//       await axios.delete(`${API_URL}/${id}`, {
//         headers: { Authorization: `Bearer ${getAuthToken()}` },
//       });
//       toast.success("Course deleted successfully 🗑️");
//       fetchCourses();
//     } catch (err) {
//       console.error(err);
//       toast.error("Error deleting course ❌");
//     }
//   };

//   return (
//     <div className="p-6 bg-gray-50 min-h-screen">
//       {!showForm && (
//         <button
//           onClick={() => setShowForm(true)}
//           className="mb-6 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
//         >
//           ➕ Add Course
//         </button>
//       )}

//       {showForm && (
//         <form
//           onSubmit={handleSubmit}
//           className="bg-white shadow-lg rounded-2xl p-6 mb-8"
//         >
//           <h2 className="text-2xl font-bold mb-6 text-purple-700">
//             {editingId ? "✏️ Edit Course" : "➕ Add Course"}
//           </h2>

//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Course Name
//               </label>
//               <input
//                 type="text"
//                 placeholder="Enter course name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
//                 required
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Department
//               </label>
//               <select
//                 value={department}
//                 onChange={(e) => setDepartment(e.target.value)}
//                 className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
//                 required
//               >
//                 <option value="">-- Select Department --</option>
//                 {departments.map((dept) => (
//                   <option key={dept} value={dept}>
//                     {dept}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Year
//               </label>
//               <select
//                 value={year}
//                 onChange={(e) => {
//                   setYear(e.target.value);
//                   setSemester("");
//                 }}
//                 className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
//                 required
//               >
//                 <option value="">-- Select Year --</option>
//                 {years.map((yr) => (
//                   <option key={yr} value={yr}>
//                     {yr}
//                   </option>
//                 ))}
//               </select>
//             </div>

//             {year && (
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-1">
//                   Semester
//                 </label>
//                 <select
//                   value={semester}
//                   onChange={(e) => setSemester(e.target.value)}
//                   className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
//                   required
//                 >
//                   <option value="">-- Select Semester --</option>
//                   {semesterOptions[year].map((sem) => (
//                     <option key={sem} value={sem}>
//                       {sem}
//                     </option>
//                   ))}
//                 </select>
//               </div>
//             )}

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Outcomes
//               </label>
//               <textarea
//                 placeholder="Enter outcomes, separated by commas"
//                 value={outcomes}
//                 onChange={(e) => setOutcomes(e.target.value)}
//                 className="w-full border rounded-lg p-3 h-20 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
//               />
//             </div>

//             <div>
//               <label className="block text-sm font-medium text-gray-700 mb-1">
//                 Marks
//               </label>
//               <input
//                 type="number"
//                 placeholder="Enter marks"
//                 value={marks}
//                 onChange={(e) => setMarks(e.target.value)}
//                 className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
//               />
//             </div>
//           </div>

//           <div className="flex gap-4 mt-6">
//             <button
//               type="submit"
//               className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
//             >
//               {editingId ? "Update Course" : "Add Course"}
//             </button>
//             <button
//               type="button"
//               onClick={() => {
//                 setShowForm(false);
//                 setEditingId(null);
//                 setName("");
//                 setDepartment("");
//                 setYear("");
//                 setSemester("");
//                 setOutcomes("");
//                 setMarks("");
//               }}
//               className="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500 transition"
//             >
//               Cancel
//             </button>
//           </div>
//         </form>
//       )}

//       <div className="overflow-x-auto bg-white shadow-lg rounded-2xl">
//         <table className="min-w-full border-collapse">
//           <thead>
//             <tr className="bg-purple-100 text-purple-700">
//               <th className="px-6 py-3 text-left text-sm font-semibold border-b">
//                 Name
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold border-b">
//                 Department
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold border-b">
//                 Year
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold border-b">
//                 Semester
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold border-b">
//                 Outcomes
//               </th>
//               <th className="px-6 py-3 text-left text-sm font-semibold border-b">
//                 Marks
//               </th>
//               <th className="px-6 py-3 text-center text-sm font-semibold border-b">
//                 Actions
//               </th>
//             </tr>
//           </thead>
//           <tbody>
//             {courses.map((course) => (
//               <tr key={course._id} className="hover:bg-gray-50">
//                 <td className="px-6 py-4 border-b text-black">{course.name}</td>
//                 <td className="px-6 py-4 border-b text-black">{course.department}</td>
//                 <td className="px-6 py-4 border-b text-black">{course.year}</td>
//                 <td className="px-6 py-4 border-b text-black">{course.semester}</td>
//                 <td className="px-6 py-4 border-b text-black">
//                   {course.outcomes?.join(", ")}
//                 </td>
//                 <td className="px-6 py-4 border-b text-black">{course.marks}</td>
//                 <td className="px-6 py-4 border-b text-center">
//                   <button
//                     onClick={() => handleEdit(course)}
//                     className="text-blue-600 hover:underline mr-2"
//                   >
//                     Edit
//                   </button>
//                   <button
//                     onClick={() => handleDelete(course._id)}
//                     className="text-red-600 hover:underline"
//                   >
//                     Delete
//                   </button>
//                 </td>
//               </tr>
//             ))}
//             {!courses.length && (
//               <tr>
//                 <td colSpan="7" className="text-center py-4 text-gray-500">
//                   No courses available.
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// };

// export default AdminCourses;





import React, { useEffect, useState } from "react";
import { getCourses, addCourse, updateCourse, deleteCourse } from "../../services/coursesApi";
import { toast } from "react-toastify";

const AdminCourses = () => {
  const [courses, setCourses] = useState([]);
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [year, setYear] = useState("");
  const [semester, setSemester] = useState("");
  const [outcomes, setOutcomes] = useState("");
  const [marks, setMarks] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const departments = ["CO", "IT", "ENTC", "EE", "ME", "AUTO", "CE"];
  const years = ["FY", "SY", "TY"];
  const semesterOptions = { FY: ["1", "2"], SY: ["3", "4"], TY: ["5", "6"] };

  // ✅ Fetch courses using service
  const fetchCourses = async () => {
    try {
      const data = await getCourses();
      setCourses(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch courses ❌");
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const courseData = {
      name,
      department,
      year,
      semester,
      outcomes: outcomes.split(",").map((o) => o.trim()),
      marks,
    };

    try {
      if (editingId) {
        await updateCourse(editingId, courseData);
        toast.success("Course updated successfully ✅");
        setEditingId(null);
      } else {
        await addCourse(courseData);
        toast.success("Course added successfully 🎉");
      }

      setName("");
      setDepartment("");
      setYear("");
      setSemester("");
      setOutcomes("");
      setMarks("");
      setShowForm(false);
      fetchCourses();
    } catch (err) {
      console.error(err);
      toast.error("Error saving course ❌");
    }
  };

  const handleEdit = (course) => {
    setEditingId(course._id);
    setName(course.name);
    setDepartment(course.department);
    setYear(course.year || "");
    setSemester(course.semester || "");
    setOutcomes(course.outcomes ? course.outcomes.join(", ") : "");
    setMarks(course.marks || "");
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    try {
      await deleteCourse(id);
      toast.success("Course deleted successfully 🗑️");
      fetchCourses();
    } catch (err) {
      console.error(err);
      toast.error("Error deleting course ❌");
    }
  };

  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {!showForm && (
        <button
          onClick={() => setShowForm(true)}
          className="mb-6 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
        >
          ➕ Add Course
        </button>
      )}

      {showForm && (
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-2xl p-6 mb-8"
        >
          <h2 className="text-2xl font-bold mb-6 text-purple-700">
            {editingId ? "✏️ Edit Course" : "➕ Add Course"}
          </h2>

          {/* Inputs */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Course Name
              </label>
              <input
                type="text"
                placeholder="Enter course name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Department
              </label>
              <select
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
                required
              >
                <option value="">-- Select Department --</option>
                {departments.map((dept) => (
                  <option key={dept} value={dept}>
                    {dept}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Year
              </label>
              <select
                value={year}
                onChange={(e) => {
                  setYear(e.target.value);
                  setSemester("");
                }}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
                required
              >
                <option value="">-- Select Year --</option>
                {years.map((yr) => (
                  <option key={yr} value={yr}>
                    {yr}
                  </option>
                ))}
              </select>
            </div>

            {year && (
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Semester
                </label>
                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
                  required
                >
                  <option value="">-- Select Semester --</option>
                  {semesterOptions[year].map((sem) => (
                    <option key={sem} value={sem}>
                      {sem}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Outcomes
              </label>
              <textarea
                placeholder="Enter outcomes, separated by commas"
                value={outcomes}
                onChange={(e) => setOutcomes(e.target.value)}
                className="w-full border rounded-lg p-3 h-20 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Marks
              </label>
              <input
                type="number"
                placeholder="Enter marks"
                value={marks}
                onChange={(e) => setMarks(e.target.value)}
                className="w-full border rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:outline-none text-black"
              />
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-4 mt-6">
            <button
              type="submit"
              className="bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition"
            >
              {editingId ? "Update Course" : "Add Course"}
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setEditingId(null);
                setName("");
                setDepartment("");
                setYear("");
                setSemester("");
                setOutcomes("");
                setMarks("");
              }}
              className="bg-gray-400 text-white px-6 py-3 rounded-lg hover:bg-gray-500 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {/* Table */}
      <div className="overflow-x-auto bg-white shadow-lg rounded-2xl">
        <table className="min-w-full border-collapse">
          <thead>
            <tr className="bg-purple-100 text-purple-700">
              <th className="px-6 py-3 text-left text-sm font-semibold border-b">Name</th>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b">Department</th>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b">Year</th>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b">Semester</th>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b">Outcomes</th>
              <th className="px-6 py-3 text-left text-sm font-semibold border-b">Marks</th>
              <th className="px-6 py-3 text-center text-sm font-semibold border-b">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course) => (
              <tr key={course._id} className="hover:bg-gray-50">
                <td className="px-6 py-4 border-b text-black">{course.name}</td>
                <td className="px-6 py-4 border-b text-black">{course.department}</td>
                <td className="px-6 py-4 border-b text-black">{course.year}</td>
                <td className="px-6 py-4 border-b text-black">{course.semester}</td>
                <td className="px-6 py-4 border-b text-black">{course.outcomes?.join(", ")}</td>
                <td className="px-6 py-4 border-b text-black">{course.marks}</td>
                <td className="px-6 py-4 border-b text-center">
                  <button
                    onClick={() => handleEdit(course)}
                    className="text-blue-600 hover:underline mr-2"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(course._id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {!courses.length && (
              <tr>
                <td colSpan="7" className="text-center py-4 text-gray-500">
                  No courses available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AdminCourses;



