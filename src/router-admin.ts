import express from "express";
const routerAdmin = express.Router();
import restaurantController from "./controllers/restaurant.controller";

routerAdmin.get("/", restaurantController.goHome)

routerAdmin.get("/login", restaurantController.goLogin).post("/login", restaurantController.processLogin);

routerAdmin.get("/signup", restaurantController.goSignup).post("/signup", restaurantController.processSignup)

/** Product */
/** User */

export default routerAdmin;