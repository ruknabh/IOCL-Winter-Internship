import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { useAuth } from "./context/AuthContext";

import ErrorBoundary from "./components/ErrorBoundary";
import { DialogProvider } from "@/components/dialogs/DialogProvider";

import Signup from "./pages/Signup";
import Login from "./pages/Login";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import AssetList from "./pages/AssetList";
import AddAsset from "./pages/AddAsset";
import Maintenance from "./pages/Maintenance";

const App = () => {
  const { auth } = useAuth();

  return (
    <ErrorBoundary>
      <DialogProvider>
        <Routes>
          {auth ? (
            <Route path="/" element={<Layout />}>
              <Route index element={<Dashboard />} />
              <Route path="assets" element={<AssetList />} />
              <Route path="assets/add" element={<AddAsset />} />
              <Route path="maintenance" element={<Maintenance />} />
            </Route>
          ) : (
            <>
              <Route path="/" element={<Signup />} />
              <Route path="/login" element={<Login />} />
              <Route path="*" element={<Navigate to="/" />} />
            </>
          )}
        </Routes>
      </DialogProvider>
    </ErrorBoundary>
  );
};

export default App;
