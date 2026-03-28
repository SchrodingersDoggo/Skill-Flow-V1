import express, { Router } from "express";
import { editProfile, getProfile, login, logout, regitser } from "../controllers/user.controller.js";
import { verify } from "../controllers/user.controller.js";
import isAuthenticated from "../middlewares/isAuthenticated.js";
import isAdmin from "../middlewares/adminOnly.js";
import isRecruiter from "../middlewares/recruiterOnly.js";
const router = express.Router();

router.route("/register").post(regitser);
router.route("/login").post(login)
router.route("/logout").post(logout);
router.route("/verify/:userId").post(verify);
router.route("/getProfile").get(isAuthenticated,getProfile);
router.route("/editProfile").put(isAuthenticated,editProfile);
export default router;