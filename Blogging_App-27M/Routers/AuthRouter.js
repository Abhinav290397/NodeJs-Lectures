const express = require("express");
const { loginController, registerController, logoutController, logoutFromAllDevicesController } = require("../Controllers/AuthController");
const isAuth = require("../Middleware/authMiddleware");
const AuthRouter = express.Router();

// /auth/register
AuthRouter.post("/register",registerController); //Means if endpoint is '/register' send the request to registerController.

// /auth/login
AuthRouter.post("/login",loginController);

// /auth/logout
AuthRouter.post("/logout", isAuth, logoutController); //isAuth -> making this api protected.

// /auth/logout-from-all-device
AuthRouter.post("/logout-from-all-device", isAuth, logoutFromAllDevicesController);
module.exports = AuthRouter;
