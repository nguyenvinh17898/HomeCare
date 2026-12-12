
import express from "express";
import cors from "cors";
import therapistsRoutes from "./routes/therapists.routes";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({
    success: true,
    message: "HomeCare API is running",
  });
});

app.use("/api/therapists", therapistsRoutes);

app.listen(PORT, "0.0.0.0", () => {
  console.log(`HomeCare API running at http://localhost:${PORT}`);
});
