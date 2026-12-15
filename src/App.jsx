import React, { Fragment, useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { privateRoutes, publicRoutes } from "./routes";
import { toast, ToastContainer } from "react-toastify";
import { jwtDecode } from "jwt-decode";
import { refreshAccessToken } from "./api/client";
import ProtectedRoute from "./components/ProtectedRoute";
import "react-quill/dist/quill.snow.css";

export function setToken(token) {
  try {
    const decodedToken = jwtDecode(token);
    const { exp, sub, scope } = decodedToken;

    localStorage.setItem("accessToken", token);
    localStorage.setItem("tokenExpiry", exp);
    localStorage.setItem("userId", sub);
    localStorage.setItem("scope", scope);
  } catch (error) {
    console.error("Invalid token", error);
  }
}

export function getToken() {
  return localStorage.getItem("accessToken");
}

export default function App() {
  useEffect(() => {
    const checkTokenExpiry = async () => {
      const token = getToken();
      const tokenExpiry = Number(localStorage.getItem("tokenExpiry") || 0);
      const currentTime = Math.floor(Date.now() / 1000);
      const timeLeft = !token ? 0 : tokenExpiry - currentTime;

      if (timeLeft < 60) {
        const newToken = await refreshAccessToken();
        if (!newToken && token) {
          toast.error("Bạn cần đăng nhập lại");
        }
      }
    };

    checkTokenExpiry();
    const interval = setInterval(checkTokenExpiry, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <>
      <ToastContainer position="top-left" autoClose={3000} newestOnTop />
      <BrowserRouter>
        <Routes>
          {publicRoutes.map((route, index) => {
            const Page = route.component;
            const Layout = route.layout || Fragment;
            return (
              <Route
                key={`pub-${index}`}
                path={route.path}
                element={
                  <Layout>
                    <Page />
                  </Layout>
                }
              />
            );
          })}
          {privateRoutes.map((route, index) => {
            const Page = route.component;
            const Layout = route.layout || Fragment;
            return (
              <Route
                key={`priv-${index}`}
                path={route.path}
                element={
                  <ProtectedRoute requiredRole={route.requiredRole}>
                    <Layout>
                      <Page />
                    </Layout>
                  </ProtectedRoute>
                }
              />
            );
          })}
        </Routes>
      </BrowserRouter>
    </>
  );
}
