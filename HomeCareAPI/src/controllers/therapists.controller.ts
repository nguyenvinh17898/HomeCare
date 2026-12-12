
import { Request, Response } from "express";
import {
  getAllTherapists,
  getTherapistById,
} from "../services/therapists.service";

export const getTherapists = (_req: Request, res: Response) => {
  return res.json({
    success: true,
    data: getAllTherapists(),
  });
};

export const getTherapistDetail = (req: Request, res: Response) => {
  const id = req.params.id;

  if (typeof id !== "string") {
    return res.status(400).json({
      success: false,
      message: "Invalid therapist ID",
    });
  }

  const therapist = getTherapistById(id);

  if (!therapist) {
    return res.status(404).json({
      success: false,
      message: "Therapist not found",
    });
  }

  return res.json({
    success: true,
    data: therapist,
  });
};
