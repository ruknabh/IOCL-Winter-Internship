import React from "react";
import { Link, useNavigate } from "react-router-dom";

import SignupForm from "@/components/auth/SignupForm";

const Signup = () => {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen items-center justify-center bg-linear-to-br from-[#161E54] to-[#1E2670] px-4">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-xl">
        {/* Brand */}
        <div className="mb-6 flex flex-col items-center">
          <img
            src="https://upload.wikimedia.org/wikipedia/commons/a/a3/Indian_Oil_Logo.svg"
            alt="IOCL"
            className="mb-3 h-16"
          />
          <h1 className="text-xl font-semibold text-[#161E54]">
            Asset Management System
          </h1>
          <p className="text-sm text-muted-foreground">
            New User Registration
          </p>
        </div>

        <SignupForm onSuccess={() => navigate("/login")} />

        <p className="mt-6 text-center text-sm text-muted-foreground">
          Already registered?{" "}
          <Link to="/login" className="text-[#F16D34] hover:underline">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;
