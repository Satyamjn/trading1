// src/components/PrivacyPolicy.jsx
import React, { useEffect, useState } from "react";
import { Shield, FileText } from "lucide-react";
import axios from "axios";

export default function PrivacyPolicy() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchPrivacy = async () => {
      try {
        setLoading(true);

        const res = await axios.get(
          `${import.meta.env.VITE_API_URL}privacy_policy`,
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

    fetchPrivacy();
  }, []);

  return (
    <div className="min-h-screen w-full bg-[#080D11] p-4">
      <div className="max-w-4xl mx-auto">
        
        {/* Header */}
        <div className="bg-[#0B1518] border border-[#11C09C]/40 p-5 rounded-2xl mb-6 flex gap-4 items-center">
          <Shield className="text-[#11C09C]" size={36} />
          <div>
            <h1 className="text-xl sm:text-2xl text-white font-bold">
              {data?.title || "개인정보 처리방침"}
            </h1>

            <p className="text-[#11C09C] text-xs sm:text-sm mt-1">
              마지막 업데이트: {new Date().toLocaleDateString("ko-KR")}
            </p>
          </div>

          {loading && (
            <span className="ml-auto text-[#11C09C] text-sm">불러오는 중...</span>
          )}
        </div>

        {/* BODY */}
        <div className="bg-[#0A1114] border border-[#11C09C]/20 p-6 rounded-2xl">
          <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
            <FileText size={20} className="text-[#11C09C]" />
            {data?.title || "개인정보 처리방침"}
          </h2>

          <p className="text-gray-300 leading-relaxed">
            {data?.description || "내용이 없습니다."}
          </p>
        </div>
      </div>
    </div>
  );
}
