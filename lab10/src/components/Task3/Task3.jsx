import { Routes, Route } from "react-router-dom";

import MainLayout from "../../layouts/MainLayout";
import Home from "../../pages/Home";
import Students from "../../pages/Students";
import StudentDetails from "../../pages/StudentDetails";
import Login from "../../pages/Login";  
import NotFound from "../../pages/NotFound";
import ProtectedRoute from "./ProtectedRoute";

function Task3() {
  return (
    <Routes>

      <Route path="/" element={<MainLayout />}>

        <Route index element={<Home />} />

        <Route
          path="students"
          element={
            <ProtectedRoute>
              <Students />
            </ProtectedRoute>
          }
        />

        <Route
          path="students/:id"
          element={
            <ProtectedRoute>
              <StudentDetails />
            </ProtectedRoute>
          }
        />

        <Route path="login" element={<Login />} />

        <Route path="*" element={<NotFound />} />

      </Route>

    </Routes>
  );
}

export default Task3;
