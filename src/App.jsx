import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { getAnalytics, logEvent } from "firebase/analytics";
import { app } from "./firebase"; // Adjust path to your firebase.js
import LandingPage from "./pages/LandingPage";
import ThankYouPage from "./pages/ThankYouPage";

// Component to handle analytics logging
function AnalyticsTracker() {
  const location = useLocation();
  const analytics = getAnalytics(app);

  useEffect(() => {
    logEvent(analytics, "page_view", { page_path: location.pathname });
  }, [location.pathname, analytics]);

  return null;
}
function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/thanks" element={<ThankYouPage />} />
    </Routes>
  );
}

export default App;
