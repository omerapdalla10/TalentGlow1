import express from "express";
import * as userController from "../controllers/userController.js";
import { restrictTo } from "../middleware/index.js";
import { validate } from "../middleware/index.js";
import { updatePasswordValidationSchema,updateUserValidationSchema } from "../validations/userValidationSchema.js";



const router = express.Router();


router.route("/me").get(userController.getCurrentUser);
router.patch("/updateMe", userController.updateMe);
router.patch("/update-my-password",validate({body:updatePasswordValidationSchema}),userController.updatePassword);

// restrictTo("admin")
router.use(restrictTo("admin"));

router.route("/").get(userController.getUsers);
router
  .route("/:id")
  .get(userController.getUser)
  .patch(validate({body:updateUserValidationSchema}),userController.updateUser)
  .delete(userController.deleteUser);



export default router;
