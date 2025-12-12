// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import { useState, useEffect } from "react";

// import Home from "./components/Home";
// import Login from "./components/Login";
// import Signup from "./components/Signup";
// import LeaderBoard from "./components/LeaderBoard";
// import UserProfile from "./components/UserProfile";
// import Pagenotfound from "./components/Pagenotfound";
// import Containt from "./components/Containt";
// import OrderDetails from "./components/Orderdetails";

// import { Header } from "./components/Header";
// import ChatButton from "./components/ChatButton";
// import ChatDrawer from "./components/ChatDrawer";
// import Footer from "./components/Footer";
// import ChartDataDetails from "./components/ChartDataDetails";
// import MapComponent from "./components/MapComponent";
// import TradingPage from "./components/TradingPage";

// export default function App() {
//   const [chatOpen, setChatOpen] = useState(false);
//   const [user, setUser] = useState(null);

//   // ⭐ Load user safely
//   const loadUser = () => {
//     try {
//       const saved = localStorage.getItem("user");
//       if (!saved) return setUser(null);

//       const parsed = JSON.parse(saved);
//       setUser(parsed);
//     } catch (err) {
//       console.error("Invalid user JSON in localStorage");
//       setUser(null);
//     }
//   };

//   useEffect(loadUser, []);

//   // ⭐ Auto update App.jsx when login/logout happens
//   useEffect(() => {
//     window.addEventListener("auth-change", loadUser);
//     return () => window.removeEventListener("auth-change", loadUser);
//   }, []);

//   return (
//     <BrowserRouter>
//       <Header />

  

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/leaderboard" element={<LeaderBoard />} />
//         <Route path="/order-history" element={<OrderDetails />} />
//         <Route path="/profile" element={<UserProfile />} />
//         <Route path="/tradingview" element={<TradingPage />} />
//         <Route path="/chart-details" element={<ChartDataDetails />} />
//         {/* <Route path="/map" element={<MapComponent />} /> */}



//         <Route path="*" element={<Pagenotfound />} />
//       </Routes>
//       <Footer />
//     </BrowserRouter>
//   );
// }



import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

// ⭐ Google Login Provider
import { GoogleOAuthProvider } from "@react-oauth/google";

import Home from "./components/Home";
import Login from "./components/Login";
import Signup from "./components/Signup";
import LeaderBoard from "./components/LeaderBoard";
import UserProfile from "./components/UserProfile";
import Pagenotfound from "./components/Pagenotfound";
import Containt from "./components/Containt";
import OrderDetails from "./components/Orderdetails";

import { Header } from "./components/Header";
import Footer from "./components/Footer";
import ChartDataDetails from "./components/ChartDataDetails";
import PrivacyPolicy from "./components/Privacypolicy";
import TermsAndConditions from "./components/TermsAndConditions";
import Aboutus from "./components/Aboutus";
import ContactUs from "./components/ContactUs";

// ⭐ IMPORT PROTECTION FILES
import ProtectedRoute from "./components/ProtectedRoute";
import AuthRedirect from "./components/AuthRedirect";
import TradingLayout from "./components/TradingLayout";
import Test from "./components/Test";
import CommunityFeed from "./components/CommunityFeed";
// import Test from "./components/Test";

export default function App() {
  const [user, setUser] = useState(null);

  const loadUser = () => {
    try {
      const saved = localStorage.getItem("user");
      if (!saved) return setUser(null);

      const parsed = JSON.parse(saved);
      setUser(parsed);
    } catch (err) {
      console.error("Invalid user JSON in localStorage");
      setUser(null);
    }
  };

  useEffect(loadUser, []);

  useEffect(() => {
    window.addEventListener("auth-change", loadUser);
    return () => window.removeEventListener("auth-change", loadUser);
  }, []);

  return (
    <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>
      <BrowserRouter>
        <Header />

        <Routes>
          {/* PUBLIC ROUTES */}
          <Route path="/" element={<Home />} />

          {/* REDIRECT IF USER IS ALREADY LOGGED IN */}
          <Route
            path="/login"
            element={
              <AuthRedirect>
                <Login />
              </AuthRedirect>
            }
          />

          <Route
            path="/signup"
            element={
              <AuthRedirect>
                <Signup />
              </AuthRedirect>
            }
          />

          <Route path="/leaderboard" element={<LeaderBoard />} />
          <Route path="/tradingview" element={<TradingLayout />} />
          <Route path="/chart-details" element={<ChartDataDetails />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms&conditions" element={<TermsAndConditions />} />
          <Route path="/aboutus" element={<Aboutus />} />
          <Route path="/contactus" element={<ContactUs />} />
          <Route path="/test" element={<TradingLayout />} />
          <Route path="/test1" element={<Test />} />
          <Route path="/community" element={<CommunityFeed />} />



          {/* PROTECTED ROUTES */}
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <UserProfile />
              </ProtectedRoute>
            }
          />

          <Route
            path="/order-history"
            element={
              <ProtectedRoute>
                <OrderDetails />
              </ProtectedRoute>
            }
          />

          {/* PAGE NOT FOUND */}
          <Route path="*" element={<Pagenotfound />} />
        </Routes>

        <Footer />
      </BrowserRouter>
    </GoogleOAuthProvider>
  );
}
