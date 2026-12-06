import { randomUUID } from "node:crypto";
import { extname } from "node:path";
import { Router } from "express";
import { PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { z } from "zod/v4";
import { requireAuth } from "../middleware/auth";

const router = Router();
const AWS_REGION = process.env.AWS_REGION;
const AWS_BUCKET_NAME = process.env.AWS_BUCKET_NAME;
const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID;
const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY;

const s3Client = new S3Client({
  region: AWS_REGION,
  requestChecksumCalculation: "WHEN_REQUIRED",
  ...(AWS_ACCESS_KEY_ID && AWS_SECRET_ACCESS_KEY
    ? {
        credentials: {
          accessKeyId: AWS_ACCESS_KEY_ID,
          secretAccessKey: AWS_SECRET_ACCESS_KEY,
        },
      }
    : {}),
});

const presignedUrlSchema = z.object({
  fileName: z.string().trim().min(1).max(255),
  contentType: z.string().regex(/^video\/[a-zA-Z0-9.+-]+$/),
});

router.post("/getPreSignedUrl", requireAuth, async (req, res) => {
  const userId = req.userId;
  if (!userId) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const parsed = presignedUrlSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Enter the data in the correct format" });
    return;
  }

  const key = `videos/${userId}/${randomUUID()}${extname(parsed.data.fileName).toLowerCase()}`;
  const expiresIn = 3600;

  try {
    const uploadUrl = await getSignedUrl(
      s3Client,
      new PutObjectCommand({
        Bucket: AWS_BUCKET_NAME,
        Key: key,
        ContentType: parsed.data.contentType,
      }),
      { expiresIn },
    );

    res.json({
      uploadUrl,
      key: `${process.env.R2_Url?.replace(/\/+$/, "")}/${key}`,
      expiresIn,
    });
  } catch (error) {
    console.error("Generating pre-signed URL failed:", error);
    res.status(500).json({ error: "Unable to generate upload URL" });
  }
});

export default router;
