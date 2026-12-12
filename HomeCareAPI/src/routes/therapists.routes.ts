
import { Router } from "express";
import {
  getTherapists,
  getTherapistDetail,
} from "../controllers/therapists.controller";

const router = Router();

router.get("/", getTherapists);
router.get("/:id", getTherapistDetail);

export default router;
