import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL;

export const api = axios.create({
  baseURL,
  headers: {
    "Content-Type": "application/json"
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export function getErrorMessage(error: unknown): string {
  if (axios.isAxiosError(error)) {
    if (!error.response) {
      return "Sunucuya ulaşılamadı.";
    }

    const status = error.response.status;
    if (status === 401) {
      return "Giriş yapmalısınız.";
    }
    if (status === 403) {
      return "Bu etkinlik size ait değil.";
    }
    if (status === 404) {
      return "Kayıt bulunamadı.";
    }

    const data = error.response.data as { message?: string; error?: string } | undefined;
    if (data?.message) {
      return data.message;
    }
    if (data?.error) {
      return data.error;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return "Beklenmeyen bir hata oluştu.";
}