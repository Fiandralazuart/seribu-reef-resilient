import express from "express";
import userController from "../controller/user.controller";
import authMiddleware from "../middleware/auth.middleware";

const router = express.Router();

router
	.route("/user")
	.get(userController.findUser)
	.post(authMiddleware, userController.createUser);
router
	.route("/user/:id")
	.put(userController.updateUser)
	.get(userController.findUserById)
	.delete(userController.delete);

export default router;


