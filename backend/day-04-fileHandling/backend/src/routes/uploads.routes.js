const express = require("express");
const { uploadController } = require("../controller/uploads.controller");
const upload = require("../config/muler");

const router = express.Router();

router.post("/", upload.single("profile-pic"), uploadController);

module.exports = router;
