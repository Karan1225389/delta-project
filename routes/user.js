const express = require("express");
const router = express.Router();
const User = require("../models/user.js");
const wrapAsyc = require("../utils/wrapAsyc.js");
const passport = require("passport");
const { saveRedirectUrl } = require("../middleware.js");


const userControllor = require("../controllers/users.js");

router
    .route("/signup")
    .get(userControllor.renderSignupForm )
    .post(wrapAsyc(userControllor.signup));

router
    .route("/login")
    .get(userControllor.renderLoginForm )
    .post(saveRedirectUrl,passport.authenticate("local", {failureRedirect: "/login" , failureFlash:true}), userControllor.login);

router.get("/logout", userControllor.logout);



module.exports = router;