import express from "express";
import authMiddleware from "../middleware/auth-middleware.js";
import { adminMiddleware } from "../middleware/admin-middleware.js";
import uploadMiddleware from "../middleware/upload-middleware.js";
import {
  uploadImageController,
  fetchImagesController,
  deleteImageController,
} from "../controllers/image-controller.js";

const router = express.Router();

// upload the image
router.post(
  "/upload",
  authMiddleware,
  adminMiddleware,
  uploadMiddleware.single("image"),
  uploadImageController,
);

// get all the images
router.get("/get", fetchImagesController);

// delete image route
router.delete("/:id", authMiddleware, adminMiddleware, deleteImageController);

export default router;
