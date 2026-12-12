
import { API_BASE_URL } from "../constants/api";

export interface Therapist {
  id: string;
  name: string;
  avatar: string;
  rating: number;
  reviewCount: number;
  experience: number;
  price: number;
  specialties: string[];
  description: string;
  isAvailable: boolean;
}

interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
}

export const getTherapists = async (): Promise<Therapist[]> => {
  const response = await fetch(
    `${API_BASE_URL}/api/therapists`
  );

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const result: ApiResponse<Therapist[]> =
    await response.json();

  if (!result.success) {
    throw new Error(result.message || "Cannot load therapists");
  }

  return result.data;
};

export const getTherapistById = async (
  id: string
): Promise<Therapist> => {
  const response = await fetch(
    `${API_BASE_URL}/api/therapists/${encodeURIComponent(id)}`
  );

  if (!response.ok) {
    throw new Error('Không thể tải thông tin kỹ thuật viên');
  }

  const result = await response.json();

  if (!result.success || !result.data) {
    throw new Error('Không tìm thấy kỹ thuật viên');
  }

  return result.data as Therapist;
};
