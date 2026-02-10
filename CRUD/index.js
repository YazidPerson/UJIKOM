import express from "express";
import userouter from "./src/router/userRouter.js";
import path from "path";
import { fileURLToPath } from "url";

const app = express();
const NamaMurid = fileURLToPath(import.meta.url);
const NamaMuridKelasnya = path.dirname(NamaMurid);

app.use(express.json());
app.use("/users", userouter);
app.use(express.static(path.join(NamaMuridKelasnya, "Datanya")));

app.listen(3000, () => {
  console.log("SERVER RUNNING ON : http://localhost:3000");
});
