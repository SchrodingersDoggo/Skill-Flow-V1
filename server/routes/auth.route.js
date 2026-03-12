import express from "express";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import {me} from "../controllers/auth.controller.js";

const router = express.Router();

router.get("/me",isAuthenticated,me);

export default router;