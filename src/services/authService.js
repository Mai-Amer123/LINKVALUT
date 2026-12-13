
import api from "./api";

export const signup = (data) => {
  return api.post("/auth/signup", data);
};

export const verifyOTP = (data) => {
  return api.post("/auth/verify-otp", data);
};

export const resendOTP = (data) => {
  return api.post("/auth/resend-otp", data);
};

export const login = (data) => {
  return api.post("/auth/login", data);
};

export const forgotPassword = (data) => {
  return api.post("/auth/forgot-password", data);
};

export const resetPassword = (data) => {
  return api.post("/auth/reset-password", data);
};

export const getProfile = (token) => {
  return api.get("/auth/profile", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
};
