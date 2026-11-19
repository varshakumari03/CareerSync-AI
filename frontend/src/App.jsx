import { Navigate, Route, Routes } from "react-router-dom";
import React from "react";
import { useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";
import AuthPage from "./pages/AuthPage";
import Dashboard from "./pages/Dashboard";
import Jobs from "./pages/Jobs";
import Analyzer from "./pages/Analyzer";

function PrivateLayout(){return <ProtectedRoute><Layout/></ProtectedRoute>;}

export default function App(){
  const {user}=useAuth();
  return <Routes>
    <Route path="/login" element={user?<Navigate to="/dashboard"/>:<AuthPage mode="login"/>}/>
    <Route path="/register" element={user?<Navigate to="/dashboard"/>:<AuthPage mode="register"/>}/>
    <Route element={<PrivateLayout/>}>
      <Route path="/dashboard" element={<Dashboard/>}/>
      <Route path="/jobs" element={<Jobs/>}/>
      <Route path="/analyzer" element={<Analyzer/>}/>
    </Route>
    <Route path="*" element={<Navigate to={user?"/dashboard":"/login"} replace/>}/>
  </Routes>;
}
