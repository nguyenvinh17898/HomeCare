
import { therapists } from "../data/therapists.mock";

export const getAllTherapists = () => {
  return therapists;
};

export const getTherapistById = (id: string) => {
  return therapists.find((item) => item.id === id);
};
