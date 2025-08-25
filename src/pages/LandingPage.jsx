import React from "react";
import Header from "../components/Header";
import Pricing from "../components/Pricing";
import SignupForm from "../components/SignUpForm";

const LandingPage = () => {
  return (
    <div className="flex flex-col justify-between items-center min-h-screen bg-gray-50 pt-10 pb-10">
      <Header />
      <Pricing />
      <SignupForm />
    </div>
  );
};

// ThankYouPage Component

export default LandingPage;
