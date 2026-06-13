import {Router} from "express";
import multer from "multer";

import { uploadFile } from "../controller/upload.js";

const router = Router();

const storage = multer.memoryStorage()

const upload = multer({
    storage,
})

router.route("/load").post(upload.single("image"),uploadFile)

export default router;