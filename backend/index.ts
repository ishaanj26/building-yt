import "dotenv/config";
import cors from "cors";
import express from "express";
import authRoutes from "./routes/auth";
import channelRoutes from "./routes/channels";
import uploadRoutes from "./routes/uploads";
import videoRoutes from "./routes/videos";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", authRoutes);
app.use("/api", videoRoutes);
app.use("/api", channelRoutes);
app.use(uploadRoutes);

const port = Number(process.env.PORT ?? 3000);
app.listen(port, () => {
  console.log(`Server listening on port ${port}`);
});
