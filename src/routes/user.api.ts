import express from "express";
import userController from "../controller/user.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = express.Router();

router
	.route("/user")
	.get(authMiddleware, userController.findUser)
	.post(authMiddleware, userController.createUser);
router
	.route("/user/:id")
	.put(authMiddleware, userController.updateUser)
	.get(authMiddleware, userController.findUserById)
	.delete(authMiddleware, userController.deleteUser);

export default router;


