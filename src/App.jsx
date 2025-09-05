import React, { Suspense, lazy } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import FullScreenLoader from "./Components/Loader/Loader";

const HomeRender = lazy(() => import("./Components/HomePage/HomeRender/Home"));
const MoneyManager = lazy(() => import("./Components/MainPage/MoneyDetails"));
const ProtectedRoute = lazy(() => import("./Components/ProtectedRoutes/ProtectedRoutes"));

export default function App() {
  return (
    <Router>
      <Suspense fallback={<FullScreenLoader />}>
        <Routes>
          {/* home page without login */}
          <Route path="/" element={<HomeRender />} />

          {/* protected route */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <MoneyManager />
              </ProtectedRoute>
            }
          />

          {/* error url */}
          <Route path="*" element={<HomeRender />} />
        </Routes>
      </Suspense>
    </Router>
  );
}
