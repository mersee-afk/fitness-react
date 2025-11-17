import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <div>
      <h1>Welcome back, {user?.name} 👋</h1>
      <p className="muted">Here is your health & fitness summary for today.</p>

      <div className="dashboard-grid">
        
        <div className="card" style={{borderTop: "6px solid #22c55e"}}>
          <h3>🏋️ Today's Workout</h3>
          <p className="muted">Cardio + Strength</p>
          <p><strong>42 minutes</strong></p>
        </div>

        <div className="card" style={{borderTop: "6px solid #4f46e5"}}>
          <h3>🔥 Calories Burned</h3>
          <p className="muted">Estimated today</p>
          <p><strong>320 kcal</strong></p>
        </div>

        <div className="card" style={{borderTop: "6px solid #06b6d4"}}>
          <h3>🍎 Nutrition</h3>
          <p className="muted">Calories consumed</p>
          <p><strong>1800 kcal</strong></p>
        </div>

        <div className="card" style={{borderTop: "6px solid #ef4444"}}>
          <h3>💡 Quick Tips</h3>
          <ul>
            <li>Stay hydrated</li>
            <li>Get 7–8 hours of sleep</li>
            <li>Consistency &gt; Intensity</li>
          </ul>
        </div>

      </div>
    </div>
  );
}