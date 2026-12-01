/* eslint-disable react-refresh/only-export-components */
import {lazy, StrictMode, Suspense} from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./index.css";
import { AuthSessionInitializer } from "./session.jsx";
import { SignIn } from "./SignIn.jsx"
import { SignUp } from "./SignUp.jsx"
const Home=lazy(() => import("./Home"));
import { Protected } from "./Protected.jsx";
import { App } from "./App.jsx";
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Router>
      <AuthSessionInitializer />
      <ToastContainer position="top-right" autoClose={2000} />
      <Suspense fallback={<p>Loading..</p>}>
      <Routes>
        <Route path="/" element={<Home />}/>
        <Route path="/signin" element={<SignIn />}/>
        <Route path="/signup" element={<SignUp />}/>
        <Route element={<Protected />}>
          <Route path="/dashboard" element={<App />}/>
        </Route>
        <Route path="/logout" element={<Home />}/>
      </Routes>
      </Suspense>
    </Router>
  </StrictMode>,
);
