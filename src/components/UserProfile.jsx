// src/components/UserProfile.jsx
import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from 'sweetalert2';

export default function UserProfile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    address: "",
    gender: "",
    user_image: null,
    previewImage: ""
  });
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // Token check function
  const checkTokenAndNavigate = () => {
    if (!token) {
      navigate("/login");
      return false;
    }
    return true;
  };

  // Success Alert Function
  const showSuccessAlert = (title, text) => {
    Swal.fire({
      title: title,
      text: text,
      icon: 'success',
      confirmButtonColor: '#11C09C',
      confirmButtonText: '확인',
      background: '#0A1114',
      color: '#fff',
      backdrop: 'rgba(0,0,0,0.8)',
      timer: 3000,
      timerProgressBar: true
    });
  };

  // Error Alert Function
  const showErrorAlert = (title, text) => {
    Swal.fire({
      title: title,
      text: text,
      icon: 'error',
      confirmButtonColor: '#ff4444',
      confirmButtonText: '확인',
      background: '#0A1114',
      color: '#fff',
      backdrop: 'rgba(0,0,0,0.8)'
    });
  };

  // Confirmation Alert Function
  const showConfirmAlert = (title, text, confirmText = "확인", cancelText = "취소") => {
    return Swal.fire({
      title: title,
      text: text,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#11C09C',
      cancelButtonColor: '#ff4444',
      confirmButtonText: confirmText,
      cancelButtonText: cancelText,
      background: '#0A1114',
      color: '#fff',
      backdrop: 'rgba(0,0,0,0.8)'
    });
  };

  // Info Alert Function
  const showInfoAlert = (title, text) => {
    Swal.fire({
      title: title,
      text: text,
      icon: 'info',
      confirmButtonColor: '#11C09C',
      confirmButtonText: '확인',
      background: '#0A1114',
      color: '#fff',
      backdrop: 'rgba(0,0,0,0.8)'
    });
  };

const getImageUrl = (userData) => {
  if (!userData?.user_image) {
    return "https://i.pravatar.cc/200";
  }
  
  // For Google users, image is already full URL
  if (userData.userType === "google" && userData.user_image.startsWith('http')) {
    return userData.user_image;
  }
  
  // Check if it's already a full URL (for safety)
  if (userData.user_image.startsWith('http')) {
    return userData.user_image;
  }
  
  // For local users, prepend IMG_URL
  return `${import.meta.env.VITE_IMG_URL}${userData.user_image}`;
};


const fetchUserProfile = async () => {
  // Check token before making request
  if (!checkTokenAndNavigate()) return;

  try {
    setLoading(true);
    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}getUser_Profile`,
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.result === "true") {
      const userData = response.data.data;  // यहाँ define करें
      setUser(userData);
      setEditForm({
        name: userData.name || "",
        address: userData.address || "",
        gender: userData.gender || "",
        user_image: null,
        previewImage: getImageUrl(userData)  // अब userData variable available है
      });
      setError(null);
    } else {
      const errorMsg = response.data.msg || "Failed to fetch user data";
      setError(errorMsg);
      showErrorAlert("오류", errorMsg);
    }
  } catch (error) {
    console.log("Error fetching profile:", error);

    // Check if token is expired or invalid
    if (error.response) {
      // 401 Unauthorized - Token expired/invalid
      if (error.response.status === 401) {
        // Clear token and redirect to login
        localStorage.removeItem("token");
        showErrorAlert("세션 만료", "로그인 세션이 만료되었습니다. 다시 로그인해주세요.");
        navigate("/login");
        return;
      }

      // Other error responses
      const errorMsg = error.response.data?.msg || "Server error occurred";
      setError(errorMsg);
      showErrorAlert("서버 오류", errorMsg);
    } else if (error.request) {
      // Network error
      const errorMsg = "Network error. Please check your connection.";
      setError(errorMsg);
      showErrorAlert("네트워크 오류", "인터넷 연결을 확인해주세요.");
    } else {
      // Other errors
      const errorMsg = "An unexpected error occurred.";
      setError(errorMsg);
      showErrorAlert("오류", errorMsg);
    }
  } finally {
    setLoading(false);
  }
};
  // Update profile function with FormData
const updateUserProfile = async () => {
  if (!checkTokenAndNavigate()) return;

  // Check if there are any changes
  if (
    editForm.name === user.name &&
    editForm.address === user.address &&
    editForm.gender === user.gender &&
    !editForm.user_image
  ) {
    showInfoAlert("변경 사항 없음", "변경된 내용이 없습니다.");
    return;
  }

  try {
    setLoading(true);

    // Create FormData for file upload
    const formData = new FormData();

    // Add fields if changed
    if (editForm.name !== user.name) {
      formData.append("name", editForm.name);
    }

    if (editForm.address !== user.address) {
      formData.append("address", editForm.address);
    }

    if (editForm.gender !== user.gender) {
      formData.append("gender", editForm.gender);
    }

    // Add image if selected
    if (editForm.user_image) {
      formData.append("user_image", editForm.user_image);
    }

    const response = await axios.post(
      `${import.meta.env.VITE_API_URL}update_user`,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.result === "true") {
      const updatedUser = response.data.data;  // यहाँ define करें
      setUser(updatedUser);
      setEditForm({
        name: updatedUser.name || "",
        address: updatedUser.address || "",
        gender: updatedUser.gender || "",
        user_image: null,
        previewImage: getImageUrl(updatedUser)  // अब updatedUser variable available है
      });
      setIsEditing(false);

      // Show success message with SweetAlert
      showSuccessAlert("성공", "프로필이 성공적으로 업데이트되었습니다!");
      setError(null);
    } else {
      const errorMsg = response.data.msg || "프로필 업데이트 실패";
      setError(errorMsg);
      showErrorAlert("업데이트 실패", errorMsg);
    }
  } catch (error) {
    console.log("Error updating profile:", error);

    if (error.response) {
      if (error.response.status === 401) {
        localStorage.removeItem("token");
        showErrorAlert("세션 만료", "다시 로그인해주세요.");
        navigate("/login");
        return;
      }
      const errorMsg = error.response.data?.msg || "서버 오류가 발생했습니다.";
      setError(errorMsg);
      showErrorAlert("업데이트 실패", errorMsg);
    } else if (error.request) {
      const errorMsg = "네트워크 오류. 연결을 확인하세요.";
      setError(errorMsg);
      showErrorAlert("네트워크 오류", "인터넷 연결을 확인해주세요.");
    } else {
      const errorMsg = "예기치 않은 오류가 발생했습니다.";
      setError(errorMsg);
      showErrorAlert("오류", errorMsg);
    }
  } finally {
    setLoading(false);
  }
};

  // Handle file input change
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      // Check file size (e.g., max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        showErrorAlert("파일 크기 초과", "파일 크기는 5MB를 초과할 수 없습니다.");
        return;
      }

      // Check file type
      if (!file.type.match('image.*')) {
        showErrorAlert("파일 형식 오류", "이미지 파일만 업로드 가능합니다.");
        return;
      }

      setEditForm(prev => ({
        ...prev,
        user_image: file,
        previewImage: URL.createObjectURL(file)
      }));
    }
  };

  // Handle form input change
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // Handle gender selection
  const handleGenderChange = (gender) => {
    setEditForm(prev => ({
      ...prev,
      gender
    }));
  };

  // Cancel editing with confirmation
// Cancel editing with confirmation
const cancelEditing = async () => {
  const hasChanges =
    editForm.name !== user.name ||
    editForm.address !== user.address ||
    editForm.gender !== user.gender ||
    editForm.user_image;

  if (hasChanges) {
    const result = await showConfirmAlert(
      "변경 사항 취소",
      "변경된 내용이 저장되지 않습니다. 계속하시겠습니까?",
      "네, 취소합니다",
      "아니요"
    );

    if (result.isConfirmed) {
      setEditForm({
        name: user.name || "",
        address: user.address || "",
        gender: user.gender || "",
        user_image: null,
        previewImage: getImageUrl(user)  // यहाँ भी getImageUrl use करें
      });
      setIsEditing(false);
    }
  } else {
    setIsEditing(false);
  }
};

  // Logout function with confirmation
  const handleLogout = async () => {
    const result = await showConfirmAlert(
      "로그아웃",
      "정말 로그아웃하시겠습니까?",
      "로그아웃",
      "취소"
    );

    if (result.isConfirmed) {
      localStorage.removeItem("token");
      showSuccessAlert("로그아웃", "성공적으로 로그아웃되었습니다.");
      navigate("/login");
    }
  };

 
const handleStatusToggle = async () => {
  const newStatus = user.active_status ? 0 : 1;

  try {
    const result = await showConfirmAlert(
      "계정 상태 변경",
      newStatus === 1 
        ? "계정을 활성화하시겠습니까?" 
        : "계정을 비활성화하시겠습니까?",
      "확인",
      "취소"
    );

    if (!result.isConfirmed) return;

    const response = await axios.get(
      `${import.meta.env.VITE_API_URL}updateUserStatus`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    if (response.data.result === "true") {
      setUser(prev => ({
        ...prev,
        active_status: newStatus
      }));

      showSuccessAlert(
        "성공",
        newStatus === 1 ? "계정이 활성화되었습니다." : "계정이 비활성화되었습니다."
      );
    } else {
      showErrorAlert("오류", response.data.msg || "상태 변경 실패");
    }

  } catch (err) {
    showErrorAlert("서버 오류", "상태 변경 중 오류 발생!");
  }
};


  // Reset password
  const handleResetPassword = async () => {
    const result = await showConfirmAlert(
      "비밀번호 재설정",
      "비밀번호 재설정 링크를 이메일로 보내시겠습니까?",
      "보내기",
      "취소"
    );

    if (result.isConfirmed) {
      // Show loading
      Swal.fire({
        title: '이메일 전송 중...',
        text: '비밀번호 재설정 링크를 보내고 있습니다.',
        allowOutsideClick: false,
        didOpen: () => {
          Swal.showLoading();
        },
        background: '#0A1114',
        color: '#fff'
      });

      try {
        // API call for password reset
        // await axios.post("/reset-password", { email: user.email });

        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));

        Swal.close();
        showSuccessAlert(
          "이메일 전송 완료",
          "비밀번호 재설정 링크가 이메일로 전송되었습니다."
        );
      } catch (error) {
        Swal.close();
        showErrorAlert("전송 실패", "이메일 전송에 실패했습니다. 다시 시도해주세요.");
      }
    }
  };

  useEffect(() => {
    // Initial token check
    if (!token) {
      navigate("/login");
      return;
    }

    fetchUserProfile();
  }, [navigate]);

  // Clean up preview URL
  useEffect(() => {
    return () => {
      if (editForm.previewImage && editForm.previewImage.startsWith('blob:')) {
        URL.revokeObjectURL(editForm.previewImage);
      }
    };
  }, [editForm.previewImage]);

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "정보 없음";
    const date = new Date(dateString);
    return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount || 0);
  };

  // Loading UI
  if (loading) {
    return (
      <div className="text-white p-10 text-center">
        <div className="flex flex-col items-center justify-center">
          <div className="w-12 h-12 border-4 border-[#11C09C] border-t-transparent rounded-full animate-spin mb-4"></div>
          <p>Loading user profile...</p>
        </div>
      </div>
    );
  }

  if (error && !user) {
    return (
      <div className="text-white p-10 text-center">
        <div className="max-w-md mx-auto">
          <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
            <p className="text-red-400 text-lg mb-4">Error: {error}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={fetchUserProfile}
                className="px-4 py-2 bg-[#11C09C] text-black rounded-xl hover:bg-[#0fe0b9] transition font-semibold"
              >
                다시 시도
              </button>
              <button
                onClick={() => {
                  localStorage.removeItem("token");
                  navigate("/login");
                }}
                className="px-4 py-2 border border-red-500 text-red-400 rounded-xl hover:bg-red-500/10 transition font-semibold"
              >
                로그인 페이지로
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // No user data
  if (!user) {
    return (
      <div className="text-white p-10 text-center">
        <div className="max-w-md mx-auto">
          <p className="text-gray-400 mb-6">사용자 정보를 불러올 수 없습니다.</p>
          <button
            onClick={() => {
              localStorage.removeItem("token");
              navigate("/login");
            }}
            className="px-6 py-3 bg-[#11C09C] text-black rounded-xl hover:bg-[#0fe0b9] transition font-semibold"
          >
            로그인 페이지로 이동
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-[#080D11] flex justify-center p-6">
      <div className="w-full max-w-4xl bg-[#0A1114]/60 border border-[#11C09C]/20 
          shadow-[0_0_25px_rgba(17,192,156,0.08)] rounded-3xl p-8">

        {/* Header with Profile and Logout */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-6">
          <div className="flex items-center gap-4">
            {/* Avatar */}
            <div className="relative">
              <img
  src={
    isEditing && editForm.previewImage
      ? editForm.previewImage
      : getImageUrl(user)  // Use helper function here too
  }
  className="w-20 h-20 rounded-full border-2 border-[#11C09C]/40 shadow-[0_0_20px_#11C09C50] object-cover"
  alt="avatar"
  onError={(e) => {
    e.target.src = "https://i.pravatar.cc/200";
  }}
/>

              {isEditing && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <div className="w-20 h-20 rounded-full bg-black/70 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                      <span className="text-white text-xs">이미지 변경</span>
                    </div>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
              )}
            </div>

            <div>
              {isEditing ? (
                <div className="w-full">
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleInputChange}
                    className="w-full bg-[#091214]/60 border border-[#11C09C]/30 text-white px-3 py-2 rounded-xl text-left"
                    placeholder="이름"
                  />
                </div>
              ) : (
                <>
                  <h1 className="text-2xl text-white font-bold">{user.name || "트레이딩 사용자"}</h1>
                  <div className="flex items-center gap-2 mt-1">
                    <p className="text-sm text-gray-400">{user.uniqueName || "No username"}</p>
                    
                  </div>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3">
            {isEditing ? (
              <>
                <button
                  onClick={updateUserProfile}
                  className="px-4 py-2 bg-[#11C09C] text-black font-semibold rounded-xl hover:bg-[#0fe0b9] transition"
                >
                  저장하기
                </button>
                <button
                  onClick={cancelEditing}
                  className="px-4 py-2 border border-red-500/50 text-red-400 font-semibold rounded-xl hover:bg-red-500/10 transition"
                >
                  취소
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsEditing(true)}
                className="px-4 py-2 bg-[#11C09C] text-black font-semibold rounded-xl hover:bg-[#0fe0b9] transition"
              >
                프로필 수정
              </button>
            )}
            <button
              onClick={handleLogout}
              className="px-4 py-2 border border-red-500/50 text-red-400 rounded-xl hover:bg-red-500/10 transition text-sm font-semibold"
            >
              로그아웃
            </button>
          </div>
        </div>

        {/* Divider */}
        <div className="h-px bg-[#11C09C]/20 my-6" />

        {/* Quick Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-[#091214]/60 p-4 rounded-xl border border-[#11C09C]/10">
            <p className="text-gray-400 text-xs">계정 잔액</p>
            <p className="text-[#11C09C] text-xl font-bold mt-1">
              {formatCurrency(user.blance)}
            </p>
          </div>

          <div className="bg-[#091214]/60 p-4 rounded-xl border border-[#11C09C]/10">
            <p className="text-gray-400 text-xs">계정 상태</p>
            <div className="flex items-center justify-between mt-1">

              <div className="flex items-center gap-3">
                <span className={`text-lg font-bold ${user.active_status ? "text-green-400" : "text-red-400"}`}>
                  {user.active_status ? "활성화됨" : "비활성화됨"}
                </span>

                {/* Toggle Switch */}
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    checked={user.active_status}
                    onChange={handleStatusToggle}
                  />
                  <div className="w-11 h-6 bg-gray-600 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-[#11C09C] rounded-full peer 
        peer-checked:after:translate-x-full peer-checked:bg-[#11C09C] 
        after:content-[''] after:absolute after:top-[2px] after:left-[2px] 
        after:bg-white after:border-gray-300 after:border after:rounded-full 
        after:h-5 after:w-5 after:transition-all">
                  </div>
                </label>
              </div>

            </div>

          </div>


        </div>

        {/* Basic Info */}
        <h2 className="text-xl text-white font-bold mb-4">계정 정보</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-[#091214]/60 border border-[#11C09C]/10 rounded-xl p-4">
            <p className="text-gray-400 text-xs">사용자 이름</p>
            {isEditing ? (
              <input
                type="text"
                name="name"
                value={editForm.name}
                onChange={handleInputChange}
                className="w-full bg-transparent text-white text-lg font-medium mt-1 focus:outline-none"
                placeholder="이름 입력"
              />
            ) : (
              <p className="text-white text-lg font-medium">{user.name}</p>
            )}
          </div>

          <div className="bg-[#091214]/60 border border-[#11C09C]/10 rounded-xl p-4">
            <p className="text-gray-400 text-xs">이메일</p>
            <p className="text-white text-lg font-medium">{user.email}</p>

          </div>

          <div className="bg-[#091214]/60 border border-[#11C09C]/10 rounded-xl p-4">
            <p className="text-gray-400 text-xs">주소</p>
            {isEditing ? (
              <input
                type="text"
                name="address"
                value={editForm.address}
                onChange={handleInputChange}
                className="w-full bg-transparent text-white text-lg font-medium mt-1 focus:outline-none"
                placeholder="주소 입력"
              />
            ) : (
              <p className="text-white text-lg font-medium">
                {user.address || "주소가 입력되지 않았습니다"}
              </p>
            )}
          </div>

          <div className="bg-[#091214]/60 border border-[#11C09C]/10 rounded-xl p-4">
            <p className="text-gray-400 text-xs">성별</p>
            {isEditing ? (
              <div className="flex gap-4 mt-2">
                <button
                  type="button"
                  onClick={() => handleGenderChange("male")}
                  className={`px-4 py-2 rounded-lg transition ${editForm.gender === "male"
                      ? "bg-[#11C09C] text-black font-semibold"
                      : "bg-[#091214] border border-[#11C09C]/30 text-white hover:bg-[#11C09C]/20"
                    }`}
                >
                  남성
                </button>
                <button
                  type="button"
                  onClick={() => handleGenderChange("female")}
                  className={`px-4 py-2 rounded-lg transition ${editForm.gender === "female"
                      ? "bg-[#11C09C] text-black font-semibold"
                      : "bg-[#091214] border border-[#11C09C]/30 text-white hover:bg-[#11C09C]/20"
                    }`}
                >
                  여성
                </button>
                <button
                  type="button"
                  onClick={() => handleGenderChange("other")}
                  className={`px-4 py-2 rounded-lg transition ${editForm.gender === "other"
                      ? "bg-[#11C09C] text-black font-semibold"
                      : "bg-[#091214] border border-[#11C09C]/30 text-white hover:bg-[#11C09C]/20"
                    }`}
                >
                  기타
                </button>
              </div>
            ) : (
              <p className="text-white text-lg font-medium capitalize">
                {user.gender === "male" ? "남성" :
                  user.gender === "female" ? "여성" :
                    user.gender === "other" ? "기타" :
                      "성별이 입력되지 않았습니다"}
              </p>
            )}
          </div>



          <div className="bg-[#091214]/60 border border-[#11C09C]/10 rounded-xl p-4">
            <p className="text-gray-400 text-xs">마지막 리필</p>
            <p className="text-white text-lg font-medium">
              {user.lastRefillAt ? formatDate(user.lastRefillAt) : "없음"}
            </p>
          </div>
        </div>




        {/* Account Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          {/* {user.userType !== "google" && (
            <button 
              onClick={handleResetPassword}
              className="px-4 py-2 text-[#11C09C] text-sm hover:underline text-left"
            >
              비밀번호 재설정
            </button>
          )} */}




        </div>
      </div>
    </div>
  );
}