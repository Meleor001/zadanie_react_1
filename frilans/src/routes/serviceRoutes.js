import { Router } from "express";
import ServiceController from "../controllers/ServiceController.js";
import auth from "../middleware/auth.js";

const router = Router();

router.get("/", ServiceController.GetAll);
router.get("/:id", ServiceController.GetById);
router.post("/", auth.authUser, ServiceController.Create);
router.patch("/:id", auth.authUser, ServiceController.Update);
router.delete("/:id", auth.authUser, ServiceController.Delete);

export default router;