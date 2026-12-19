// ----- MÓDULOS -----
const express = require("express");

// ----- INICIAMOS EXPRESS -----
const app = express();

// ----- CONFIGURACIÓN -----
app.use(express.json());
app.use(express.static(__dirname + "/public"));

// ----- USUARIO DE PRUEBA -----
const usuario = {
  correo: "mario@gmail.com",
  clave: "1234",
};

// ----- LOGIN -----
app.post("/api/login", (req, res) => {
  const correo = req.body.correo;
  const clave = req.body.clave;

  if (correo !== usuario.correo) {
    return res.status(401).json({
      error: "El usuario no existe",
    });
  }

  if (clave !== usuario.clave) {
    return res.status(401).json({
      error: "Contraseña incorrecta",
    });
  }

  return res.status(200).json({
    mensaje: "Login correcto",
  });
});

// ----- EXPORTAMOS EXPRESS A ELECTRON -----
module.exports = app;
