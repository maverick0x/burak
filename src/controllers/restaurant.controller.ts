import { Request, Response } from "express";
import { T } from '../libs/types/common';
import MemberService from "../models/Member.service";

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        res.send("Home page");
    } catch (err) {
        console.log("Error, goHome:", err);
    }
};

restaurantController.goLogin = (req: Request, res: Response) => {
    try {
        console.log("goLogin")
        res.send("Login page");
    } catch (err) {
        console.log("Error, goLogin:", err);
    }
};

restaurantController.goSignup = (req: Request, res: Response) => {
    try {
        console.log("goSignup")
        res.send("Signup page");
    } catch (err) {
        console.log("Error, goSignup:", err);
    }
};

export default restaurantController;