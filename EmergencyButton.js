import React from "react";

function EmergencyButton() {
  const handleEmergency = () => {
    // Opens dialer with police number
    window.location.href = "tel:100";
  };

  return <button onClick={handleEmergency}>🚨 Emergency Call</button>;
}

export default EmergencyButton;
