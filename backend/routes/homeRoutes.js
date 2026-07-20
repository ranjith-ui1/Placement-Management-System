import express from "express";
import { getHome } from  "../controllers/homeController.js";

const router = express.Router();
//get all Home
router.get("/",getHome);

export default router;