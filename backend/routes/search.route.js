import {searchProduct} from "../controller/search.controller.js";
import express from "express";

const searchRouter = express.Router();

searchRouter.get("/", searchProduct);

export default searchRouter;