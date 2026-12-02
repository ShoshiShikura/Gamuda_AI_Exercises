import { useState } from "react";
import SystemDashboard from "./SystemDashboard";

function DashboardToggle() {
const [showDashboard, setShowDashboard] = useState(true);

const handleDashboardToggle = () => {
setShowDashboard((prev) => !prev);
};

return(
<div>
<h2>Exercise 2: System Monitor Dashboard</h2>
<div style={{ padding: "20px" }}>
<button onClick={handleDashboardToggle}>
{showDashboard ? "Stop Dashboard (Unmount)" : "Start Dashboard (Mount)"}
</button>

<hr />

{showDashboard && <SystemDashboard />}
</div>
</div>
)
}

export default DashboardToggle;