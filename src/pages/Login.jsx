import React, { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";

export default function Login() {
  const { login, loading } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      const res = await login({ email, password });

      if (!res.ok) {
        setError(
          res?.data?.message ||
          res?.data?.error ||
          "Invalid login credentials"
        );
        return;
      }

      // ✅ correct redirect
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError("Login failed. Please try again.");
    }
  }

  return (
    <div className="min-h-screen flex bg-slate-900">
      
     
      <div
        className="hidden lg:flex flex-1 bg-cover bg-center relative"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1524758631624-e2822e304c36')",
        }}
      >
        <div className="absolute inset-0 bg-black/50 flex items-center px-16">
          <h1 className="text-white text-4xl font-semibold leading-snug">
            Welcome to the <br />
            Crowd Management System
          </h1>
        </div>
      </div>

     
      <div className="flex-1 flex items-center justify-center bg-slate-100">
        <div className="w-full max-w-md bg-white rounded-xl shadow-xl p-8">
          
          
          <div className="mb-6 text-center">
            <div className="text-2xl font-bold text-teal-700">
              kloudspot
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Login *
              </label>
              <input
                type="text"
                value={email}
                onChange={e => setEmail(e.target.value)}
                required
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-teal-500"
              />
            </div>

            
            <div>
              <label className="block text-sm font-medium text-slate-600 mb-1">
                Password *
              </label>
              <div className="relative">
                <input
                  type={showPwd ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  className="w-full border rounded-lg px-4 py-2 pr-10 focus:outline-none focus:ring-2 focus:ring-teal-500"
                />
                <button
                  type="button"
                  onClick={() => setShowPwd(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500"
                >
                  {showPwd ? <FiEyeOff /> : <FiEye />}
                </button>
              </div>
            </div>

            
            {error && (
              <div className="text-sm text-red-600">
                {error}
              </div>
            )}

           
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-teal-600 hover:bg-teal-700 text-white font-medium py-2.5 rounded-lg transition"
            >
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
