import express from "express";
import { login, register, logoutUser, authMiddleware, addAdmin } from "../../controllers/auth/auth-controller.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logoutUser);
router.post("/add-admin", addAdmin);
router.get("/check-auth", authMiddleware, (req, res) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    message: "Authenticated user!",
    user,
  });
});

export default router;
