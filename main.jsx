/* eslint-disable react-refresh/only-export-components */
import {lazy, StrictMode, Suspense} from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";

//import Home from "./Home";
const Home=lazy(() => import("./Home"));

//import {StudentsApp} from "./StudentsApp";
const StudentsApp = lazy(()=>import("./StudentsApp"));
const AddForm = lazy(() => import("./AddForm").then((module) => ({ default: module.AddForm })));
const UpdateForm = lazy(() => import("./UpdatedForm"));

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <ToastContainer position="top-right" autoClose={2000} />
      <Suspense fallback={<p>Loading..</p>}>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/login" element={<StudentsApp />}/>
        <Route path="/logout" element={<Home />}/>
        <Route path="/students" element={<StudentsApp />}/>
        <Route path="/add" element={<AddForm />}/>
        <Route path="/update/:id" element={<UpdateForm />}/>
      </Routes>
      </Suspense>
    </Router>
  </StrictMode>,
);