import React, { useState } from "react";
import { supabase } from "./supabaseClient";

export default function HealthForm({ user, setStep }) {
  const [formData, setFormData] = useState({
    name: "", age: "", gender: "", location: "",
    blood_pressure: "", glucose_level: "", heart_rate: "",
    weight: "", bmi: "",
    existing_conditions: "", past_treatments: "", allergies: "",
    medications: "", exercise_routines: "", sleep_patterns: "",
    diet_habits: "", stress_levels: "",
    activity_data: "", environmental_factors: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Generate fake email for Supabase auth
    const fakeEmail = `${user.username}@example.com`;

    // Sign up user in Supabase
    const { data: authData, error: authError } = await supabase.auth.signUp({
      email: fakeEmail,
      password: "defaultpassword123" // set default or ask password in health form
    });

    if (authError) {
      alert(authError.message);
      return;
    }

    // Save username → email mapping in 'users' table
    await supabase.from("users").insert([{ username: user.username, email: fakeEmail }]);

    // Save health data
    const { error } = await supabase.from("users_health").insert([
      { user_id: authData.user.id, ...formData, email: fakeEmail }
    ]);

    if (error) alert(error.message);
    else {
      alert("Health data saved!");
      setStep("dashboard");
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f0f2f5"
    }}>
      <form onSubmit={handleSubmit} style={{
        width: 600,
        padding: 30,
        borderRadius: 12,
        backgroundColor: "#fff",
        boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 15
      }}>
        <h2 style={{ gridColumn: "1 / -1", textAlign: "center", marginBottom: 20 }}>Health & Personal Info</h2>
        {Object.keys(formData).map((field) => (
          <input
            key={field}
            placeholder={field.replaceAll("_", " ")}
            value={formData[field]}
            onChange={(e) => setFormData({ ...formData, [field]: e.target.value })}
            style={{ padding: 10, borderRadius: 6, border: "1px solid #ccc", width: "100%" }}
          />
        ))}
        <button type="submit" style={{
          gridColumn: "1 / -1",
          padding: 12,
          borderRadius: 6,
          border: "none",
          backgroundColor: "#28a745",
          color: "#fff",
          fontWeight: "bold",
          cursor: "pointer"
        }}>Submit</button>
      </form>
    </div>
  );
}

//change

