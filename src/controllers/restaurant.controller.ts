import { Request, Response } from "express";
import { T } from '../libs/types/common';
import MemberService from "../models/Member.service";

const restaurantController: T = {};
restaurantController.goHome = (req: Request, res: Response) => {
    try {
        console.log("goHome")
        res.send("Home page");
        // send | json | redirect | end | render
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

restaurantController.processLogin = (req: Request, res: Response) => {
    try {
        console.log("processLogin");
        res.send("DONE")
    } catch (err) {
        console.log("Error, processLogin:", err);
    }
};

restaurantController.processSignup = (req: Request, res: Response) => {
    try {
        console.log("processSignup");
        res.send("DONE")
    } catch (err) {
        console.log("Error, processSignup:", err);
    }
};

export default restaurantController;