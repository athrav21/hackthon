import React, { useEffect, useState } from "react";
import AuthPage from "./AuthPage";
import HealthForm from "./HealthForm";
import Dashboard from "./Dashboard";
import { supabase } from "./supabaseClient";

export default function App() {
  const [user, setUser] = useState(null);
  const [step, setStep] = useState("login");

  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) {
        setUser(data.session.user);
        const { data: health } = await supabase
          .from("users_health")
          .select("*")
          .eq("email", data.session.user.email)
          .single();
        if (health) setStep("dashboard");
        else setStep("health");
      }
    };
    getSession();
  }, []);

  if (step === "login") return <AuthPage setUser={setUser} setStep={setStep} />;
  if (step === "health") return <HealthForm user={user} setStep={setStep} />;
  if (step === "dashboard") return <Dashboard user={user} setStep={setStep} setUser={setUser} />;

  return null;
}

