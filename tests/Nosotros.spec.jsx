/* =====================================================================
   PRUEBA 22 — Página Nosotros (pages/Nosotros.jsx)
   Tipo: RENDERIZADO.

   ¿Qué se prueba?
   Que la página muestre el video embebido con controles, su póster y
   subtítulos en español, y que liste a los tres integrantes del equipo.
   ===================================================================== */

import Nosotros from "../src/pages/Nosotros";                              // página a probar
import { hayTexto, limpiarPantalla, renderizar } from "./utils/pantalla";  // ayudantes

describe("Nosotros", () => {

  afterEach(() => limpiarPantalla()); // limpiamos después de cada prueba

  it("muestra el video embebido con controles, póster y subtítulos", () => {
    renderizar(<Nosotros />);                                                   // dibujamos la página
    const video = document.querySelector("video");                              // buscamos el <video>
    expect(video).not.toBeNull();                                               // el video existe
    expect(video.hasAttribute("controls")).toBe(true);                          // tiene botones de reproducir/pausar
    expect(video.getAttribute("poster")).toContain("tour-auraarriendos-poster"); // imagen antes de reproducir
    expect(video.querySelector("source").getAttribute("type")).toBe("video/webm"); // formato declarado
    const pista = video.querySelector("track");                                 // subtítulos
    expect(pista.getAttribute("kind")).toBe("captions");
    expect(pista.getAttribute("srclang")).toBe("es");
    expect(hayTexto("Así funciona AuraArriendos")).toBe(true);                   // título de la sección
  });

  it("presenta a los tres integrantes del equipo", () => {
    renderizar(<Nosotros />);
    ["Roberto Bustamante", "Sebastian Reyes", "Renato Navarrete"].forEach((n) => expect(hayTexto(n)).toBe(true));
  });
});
