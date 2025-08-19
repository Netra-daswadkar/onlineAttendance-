// import express from "express";
// import mongoose from "mongoose";
// import dotenv from "dotenv";
// import manageStudentRouter from './routes/ManageStudentRoute.js'
// import authRouter from './routes/AuthRoute.js'
// import adminDahboardRouter from "./routes/AdminDashboardRoute.js";
// import assignfacultyRouter from './routes/FacultyAssignRoute.js'
// import manageClassRouter from "./routes/ManageClassRoute.js"
// import manageFacultyRouter from "./routes/ManageFacultyRoute.js";
// import manageSubjectRouter from "./routes/ManageSubjectRoute.js";
// import adminProfileRouter from "./routes/AdminProfileRoute.js";
// import noticeRouter from "./routes/NoticeRoute.js";
// import { Schedule } from "./models/ScheduleModel.js";
// import cors from "cors";
// import { connectDB } from "./config/db.js";
// import AttendanceRoutes from "./routes/AttendanceRoute.js";
// import examMarkRoutes from "./routes/ExamMarkRoutes.js";
// import courseRoutes from "./routes/CourseRoutes.js";

// dotenv.config();
// const app = express();
// app.use(cors());
// app.use(express.json());

// connectDB();

// const PORT = 5000;


// app.use("/api/v1/auth", authRouter);
// app.use('/api/v1/assignfaculty', assignfacultyRouter);
// app.use("/api/v1/manageclass", manageClassRouter); 
// app.use("/api/v1/faculty",manageFacultyRouter );
// app.use("/api/v1/subjects",manageSubjectRouter)
// app.use("/api/v1/students", manageStudentRouter);
// app.use("/api/v1/admin", adminDahboardRouter);
// app.use("/api/v1/adminprofile",adminProfileRouter);
// app.use("/api/v1/notices", noticeRouter);
// app.use("/api/v1/schedule", Schedule);
// app.use("/api/v1/AteendanceRoutes",AttendanceRoutes);
// app.use("/api/exammarks", examMarkRoutes);
// app.use("/api/courses", courseRoutes);


// app.listen(PORT,()=>{
//   console.log(`server is running on http://localhost:${PORT}`)
// })


import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { connectDB } from "./config/db.js";

// Routes Import
import manageStudentRouter from "./routes/ManageStudentRoute.js";
import authRouter from "./routes/AuthRoute.js";
import adminDahboardRouter from "./routes/AdminDashboardRoute.js";
import assignfacultyRouter from "./routes/FacultyAssignRoute.js";
import manageClassRouter from "./routes/ManageClassRoute.js";
import manageFacultyRouter from "./routes/ManageFacultyRoute.js";
import manageSubjectRouter from "./routes/ManageSubjectRoute.js";
import adminProfileRouter from "./routes/AdminProfileRoute.js";
import noticeRouter from "./routes/NoticeRoute.js";
import AttendanceRoutes from "./routes/AttendanceRoute.js";
import examMarkRoutes from "./routes/ExamMarkRoutes.js";
import courseRoutes from "./routes/CourseRoutes.js"; 

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to DB
connectDB();

const PORT = process.env.PORT || 5000;

// ✅ Routes
app.use("/api/v1/auth", authRouter);
app.use("/api/v1/assignfaculty", assignfacultyRouter);
app.use("/api/v1/manageclass", manageClassRouter); 
app.use("/api/v1/faculty", manageFacultyRouter);
app.use("/api/v1/subjects", manageSubjectRouter);
app.use("/api/v1/students", manageStudentRouter);
app.use("/api/v1/admin", adminDahboardRouter);
app.use("/api/v1/adminprofile", adminProfileRouter);
app.use("/api/v1/notices", noticeRouter);
app.use("/api/v1/attendance", AttendanceRoutes);
app.use("/api/v1/exammarks", examMarkRoutes);
app.use("/api/v1/courses", courseRoutes);

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});
