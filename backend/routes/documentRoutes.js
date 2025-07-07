import express from "express";
import * as documentController from "../controllers/documentController.js";
import { validate } from "../middleware/index.js";
import { createDocumentValidationSchema, updateDocumentValidationSchema } from "../validations/documentValidationSchema.js";

const router = express.Router();

router.post(
  "/upload",
  validate({ body: createDocumentValidationSchema }),
  documentController.uploadDocument
);

router.get("/my", documentController.getMyDocuments);

router.get("/:id/status", documentController.getDocumentStatus);

router.get("/pending", documentController.getPendingDocuments);

router.patch("/:id/review", documentController.reviewDocument);

router.get("/:id", documentController.getDocument);

router.delete("/:id", documentController.deleteDocument);

export default router;