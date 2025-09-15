import React, { useState } from "react";
import { supabase } from "./supabaseClient";

export default function AuthPage({ setUser, setStep }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isNewUser, setIsNewUser] = useState(false); // toggle new user form
  const [name, setName] = useState(""); // for new user

  // Login existing user
  const handleLogin = async () => {
    if (!username || !password) {
      setMessage("Please enter username and password.");
      return;
    }

    const { data: userData } = await supabase
      .from("users")
      .select("*")
      .eq("username", username)
      .single();

    if (!userData) {
      setMessage("User not found! Click 'New User' to register.");
      return;
    }

    if (userData.password !== password) {
      setMessage("Incorrect password!");
      return;
    }

    // Login successful
    setUser({ username });
    setStep("dashboard");
  };

  // Register new user
  const handleSignup = async () => {
    if (!name || !username || !password) {
      setMessage("Please fill all fields.");
      return;
    }

    // Check if username already exists
    const { data: existing } = await supabase
      .from("users")
      .select("*")
      .eq("username", username)
      .single();

    if (existing) {
      setMessage("Username already taken!");
      return;
    }

    // Insert new user
    const { error } = await supabase.from("users").insert([{ name, username, password }]);
    if (error) {
      setMessage(error.message);
      return;
    }

    setMessage("User registered successfully!");
    setUser({ username });
    setStep("dashboard");
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f0f2f5"
    }}>
      <div style={{
        width: 400,
        padding: 40,
        borderRadius: 12,
        backgroundColor: "#fff",
        boxShadow: "0 6px 18px rgba(0,0,0,0.15)"
      }}>
        <h2 style={{ textAlign: "center", marginBottom: 30 }}>
          {isNewUser ? "Register New User" : "Login"}
        </h2>

        {isNewUser && (
          <input
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
          />
        )}

        <input
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          style={{ width: "100%", padding: 12, marginBottom: 15, borderRadius: 6, border: "1px solid #ccc" }}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={{ width: "100%", padding: 12, marginBottom: 20, borderRadius: 6, border: "1px solid #ccc" }}
        />

        {!isNewUser ? (
          <>
            <button
              onClick={handleLogin}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 6,
                border: "none",
                backgroundColor: "#0070f3",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer",
                marginBottom: 10
              }}
            >
              Login
            </button>
            <button
              onClick={() => setIsNewUser(true)}
              style={{
                width: "100%",
                padding: 12,
                borderRadius: 6,
                border: "none",
                backgroundColor: "#28a745",
                color: "#fff",
                fontWeight: "bold",
                cursor: "pointer"
              }}
            >
              New User
            </button>
          </>
        ) : (
          <button
            onClick={handleSignup}
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 6,
              border: "none",
              backgroundColor: "#28a745",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer"
            }}
          >
            Register
          </button>
        )}

        {message && <p style={{ color: "red", textAlign: "center", marginTop: 20 }}>{message}</p>}
      </div>
    </div>
  );
}
