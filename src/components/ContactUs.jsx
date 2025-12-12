// src/components/ContactUs.jsx
import React, { useEffect, useState } from "react";
import {
  Shield,
  Phone,
  Mail,
  User2,
  MessageSquare,
  ChevronRight,
  Globe,
  Inbox,
  Smartphone,
  PhoneCall,
} from "lucide-react";
import axios from "axios";

export default function ContactUs() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchContactUs = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}contactUs`,
          {
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setData(res.data?.data);
      } catch (err) {
        console.error("Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchContactUs();
  }, []);

  // --- Click Handlers ---
  const openWhatsApp = () => {
    window.open(`https://wa.me/${data?.whatsup_no}`, "_blank");
  };

  const callNumber = () => {
    window.open(`tel:${data?.mobile_no}`);
  };

  const sendEmail = () => {
    window.open(`mailto:${data?.email}`);
  };

 

  return (
    <div className="min-h-screen w-full bg-[#080D11] p-4">
      <div className="max-w-3xl mx-auto">

        {/* HEADER */}
        <div className="bg-[#0B1518] border border-[#11C09C]/40 p-5 rounded-2xl mb-6 flex gap-4 items-center">
          <Shield className="text-[#11C09C]" size={36} />

          <div>
            <h1 className="text-xl sm:text-2xl text-white font-bold">
              Contact Us
            </h1>
            <p className="text-[#11C09C] text-xs sm:text-sm mt-1">
              Last updated: {new Date().toLocaleDateString()}
            </p>
          </div>

          {loading && (
            <span className="ml-auto text-[#11C09C] text-sm">Loading...</span>
          )}
        </div>

        {/* DETAILS CARD */}
        <div className="bg-[#0A1114] border border-[#11C09C]/20 p-6 rounded-2xl space-y-5">

          {/* NAME */}
          <div className="flex items-center justify-between gap-3 group hover:bg-[#0B1A1D] p-3 rounded-xl transition">
            <div className="flex items-center gap-3">
              <User2 className="text-[#11C09C]" size={22} />
              <div>
                <p className="text-gray-400 text-sm">Name</p>
                <p className="text-white text-lg font-semibold">{data?.name}</p>
              </div>
            </div>
            <ChevronRight className="text-[#11C09C] opacity-60 group-hover:opacity-100 transition" />
          </div>

          <hr className="border-[#11C09C]/10" />

          {/* MOBILE */}
          <div className="flex items-center justify-between gap-3 group hover:bg-[#0B1A1D] p-3 rounded-xl transition">
            <div className="flex items-center gap-3">
              <Smartphone className="text-[#11C09C]" size={22} />
              <div>
                <p className="text-gray-400 text-sm">Mobile Number</p>
                <p className="text-white text-lg font-semibold">{data?.mobile_no}</p>
              </div>
            </div>
            <Phone className="text-[#11C09C] opacity-60 group-hover:opacity-100 transition" />
          </div>

          <hr className="border-[#11C09C]/10" />

          {/* WHATSAPP */}
          <div className="flex items-center justify-between gap-3 group hover:bg-[#0B1A1D] p-3 rounded-xl transition">
            <div className="flex items-center gap-3">
              <MessageSquare className="text-[#11C09C]" size={22} />
              <div>
                <p className="text-gray-400 text-sm">WhatsApp Number</p>
                <p className="text-white text-lg font-semibold">{data?.whatsup_no}</p>
              </div>
            </div>
            <Globe className="text-[#11C09C] opacity-60 group-hover:opacity-100 transition" />
          </div>

          <hr className="border-[#11C09C]/10" />

          {/* EMAIL */}
          <div className="flex items-center justify-between gap-3 group hover:bg-[#0B1A1D] p-3 rounded-xl transition">
            <div className="flex items-center gap-3">
              <Mail className="text-[#11C09C]" size={22} />
              <div>
                <p className="text-gray-400 text-sm">Email</p>
                <p className="text-white text-lg font-semibold">{data?.email}</p>
              </div>
            </div>
            <Inbox className="text-[#11C09C] opacity-60 group-hover:opacity-100 transition" />
          </div>
        </div>

        {/* ⚡BOTTOM ACTION ICON BAR⚡ */}
        <div className="bg-[#0B1518] border border-[#11C09C]/30 p-4 rounded-2xl mt-6">
          <div className="flex justify-around items-center">

            {/* WhatsApp */}
            <button
              onClick={openWhatsApp}
              className="flex flex-col items-center text-[#11C09C] hover:scale-110 transition"
            >
              <MessageSquare size={28} />
              <span className="text-xs mt-1 text-white">WhatsApp</span>
            </button>

            {/* Call */}
            <button
              onClick={callNumber}
              className="flex flex-col items-center text-[#11C09C] hover:scale-110 transition"
            >
              <PhoneCall size={28} />
              <span className="text-xs mt-1 text-white">Call</span>
            </button>

            {/* Email */}
            <button
              onClick={sendEmail}
              className="flex flex-col items-center text-[#11C09C] hover:scale-110 transition"
            >
              <Mail size={28} />
              <span className="text-xs mt-1 text-white">Email</span>
            </button>

       

          </div>
        </div>

      </div>
    </div>
  );
}
