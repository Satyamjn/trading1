import { createContext, useState, useEffect } from "react";
import Swal from "sweetalert2";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Load user when app starts
  useEffect(() => {
    const saved = localStorage.getItem("user");
    if (saved) setUser(JSON.parse(saved));
  }, []);

  // --------------------------------------------------
  // Manual User Balance Update (Matches Backend Exactly)
  // --------------------------------------------------
  const updateUserBalance = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch(`${import.meta.env.VITE_API_URL}getUser_Profile`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (data.result === "true" && data.data) {
        const db = data.data;

        const updatedUser = {
          _id: db._id,
          email: db.email,
          name: db.name,
          blance: db.blance,            // backend spelling
          uniqueName: db.uniqueName,
          lastRefillAt: db.lastRefillAt,
          userType: db.userType,
            avatar: db.user_image 
    ? `${import.meta.env.VITE_IMG_URL}${db.user_image}` 
    : null,  
          createdAt: db.createdAt,
          updatedAt: db.updatedAt,
        };

        localStorage.setItem("user", JSON.stringify(updatedUser));
        setUser(updatedUser);
      }
    } catch (err) {
      console.error("Balance update error:", err);
    }
  };

  // --------------------------------------------------
  // Refill Balance
  // --------------------------------------------------
  const refillBalance = async () => {
    try {
      const token = localStorage.getItem("token");

      if (!token) {
        Swal.fire({
          icon: "error",
          title: "Error",
          text: "Please login again",
          confirmButtonColor: "#11C09C",
        });
        return;
      }

      const res = await fetch(`${import.meta.env.VITE_API_URL}refillBalance`, {
        method: "GET",
        headers: { Authorization: `Bearer ${token}` },
      });

      const data = await res.json();

      if (!res.ok) {
        Swal.fire({
          icon: "warning",
          text: data.message,
          confirmButtonColor: "#11C09C",
        });
        return;
      }

      Swal.fire({
        icon: "success",
        title: "Success!",
        text: data.message || "Balance refilled successfully!",
        confirmButtonColor: "#11C09C",
      });

      // Update balance after successful refill
      await updateUserBalance();

    } catch (err) {
      Swal.fire({
        icon: "error",
        text: err.message || "Something went wrong.",
        confirmButtonColor: "#11C09C",
      });
    }
  };

  // --------------------------------------------------
  // Logout User
  // --------------------------------------------------
  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        updateUserBalance,
        refillBalance,
        logout,
      }}
    >
      {children}
    </UserContext.Provider>
  );
};
