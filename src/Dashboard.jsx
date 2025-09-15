import React, { useEffect, useState } from "react";
import { supabase } from "./supabaseClient";

export default function Dashboard({ user }) {
  const [healthData, setHealthData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await supabase.from("users_health").select("*").eq("email", user.email).single();
      if (data) setHealthData(data);
    };
    fetchData();
  }, [user]);

  if (!healthData) return <div>Loading...</div>;

  return (
    <div style={{ maxWidth: 600, margin: "auto", padding: 20 }}>
      <h2>Dashboard for {user.email}</h2>
      {Object.keys(healthData).map(key => (
        key !== "id" && key !== "email" ? <p key={key}><strong>{key.replaceAll("_", " ")}:</strong> {healthData[key]}</p> : null
      ))}
    </div>
  );
}

//change