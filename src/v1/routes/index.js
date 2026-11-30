const express = require("express");
const router = express.Router(); //Para modularizar las rutas

router.route("/").get((req,res) => {
    res.send(`<h2> HOLA desde ${req.baseUrl}</h2>`);
})

module.exports = router;