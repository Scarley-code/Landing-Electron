// ----- MÓDULOS -----
const { app, BrowserWindow } = require("electron");
const servidor = require("./server");

// ----- VARIABLES -----
const PORT = 3000;
let ventana;
let conexion;

// ----- INICIAMOS ELECTRON -----
app.whenReady().then(() => {
  conexion = servidor.listen(PORT, "127.0.0.1", () => {
    console.log("Servidor iniciado en el puerto " + PORT);

    ventana = new BrowserWindow({
      width: 1100,
      height: 850,
      autoHideMenuBar: true,
    });

    ventana.loadURL("http://127.0.0.1:" + PORT);
  });
});

// ----- CERRAMOS LA APLICACIÓN -----
app.on("window-all-closed", () => {
  conexion.close();
  app.quit();
});
