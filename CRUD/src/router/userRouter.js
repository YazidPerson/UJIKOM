import express from "express";
import {getAlluser, getDetailuser, CreateUser, updateUser, deleteUser, JumlahPelanggaran } from "../controller/userController.js";
import { PergantianData } from "../controller/userController.js";

const userouter = express.Router();

userouter.get("/", getAlluser);
userouter.post("/", CreateUser);
userouter.get("/:id", getDetailuser);
userouter.put("/:id", updateUser);
userouter.delete("/:id", deleteUser);
PergantianData();
JumlahPelanggaran();

export default userouter;
