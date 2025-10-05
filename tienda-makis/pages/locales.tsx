import { useState } from "react";

export default function Locales() {
  const [localSeleccionado, setLocalSeleccionado] = useState("BARRANCO");

  const locales = {
    BARRANCO: {
      nombre: "BARRANCO",
      direccion: "Jr. Medrano Silva 165, Barranco, Perú",
      telefono: "986 169 527",
      horario:
        "Lunes a Jueves, 12:30 ― 21:45. Viernes a Sábado, 12:30 ― 22:45. Domingo, 12:30 ― 20:45",
      mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.9118123454694!2d-77.0226857!3d-12.135619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105b7fcaea4a133%3A0xb86fbddb0dc89e2e!2sUniversidad%20de%20Ingenier%C3%ADa%20y%20Tecnolog%C3%ADa%20-%20UTEC!5e0!3m2!1ses!2spe!4v1728185883100!5m2!1ses!2spe",
    },
    MIRAFLORES: {
      nombre: "MIRAFLORES - LARCOMAR",
      direccion: "Larcomar, Malecón de la Reserva 610, Miraflores, Perú",
      telefono: "986 169 527",
      horario:
        "Lunes a Jueves, 12:30 ― 21:45. Viernes a Sábado, 12:30 ― 22:45. Domingo, 12:30 ― 20:45",
      mapa: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3900.959545506379!2d-77.0330665!3d-12.1319578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x9105b7e1b4b5a533%3A0xa549043226dcfb18!2sLarcomar!5e0!3m2!1ses!2spe!4v1728185994874!5m2!1ses!2spe",
    },
  };

  const local = locales[localSeleccionado as keyof typeof locales];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#FFF1EB] text-[#2A2521] pt-28">
      {/* 🥢 Panel Izquierdo: Información */}
      <div className="md:w-1/2 w-full bg-[#1C1A18] text-white flex flex-col justify-center px-8 md:px-10 py-16 md:pl-24">
        <h1 className="text-4xl font-bold mb-6">NUESTROS LOCALES</h1>
        <p className="text-gray-300 mb-8">
          ¡Elige tu local de interés y visítanos para disfrutar de la mejor experiencia Maki Lover!
        </p>

        {/* Selector de local */}
        <div className="mb-8">
          <label className="block text-sm font-semibold mb-2 text-gray-300">
            Local:
          </label>
          <select
            value={localSeleccionado}
            onChange={(e) => setLocalSeleccionado(e.target.value)}
            className="px-4 py-3 rounded-full bg-white text-[#2A2521] font-medium w-60 outline-none"
          >
            <option value="BARRANCO">BARRANCO</option>
            <option value="MIRAFLORES">MIRAFLORES - LARCOMAR</option>
          </select>
        </div>

        {/* Datos del local */}
        <h2 className="text-2xl font-bold mb-3">{local.nombre}</h2>
        <div className="space-y-3 text-gray-200">
          <p>📍 {local.direccion}</p>
          <p>📞 {local.telefono}</p>
          <p>🕒 {local.horario}</p>
        </div>

        <div className="flex gap-6 mt-6 text-[#FF8F1E] font-semibold">
          <div className="flex items-center gap-2">
            🛵 <span>Delivery disponible</span>
          </div>
          <div className="flex items-center gap-2">
            🏪 <span>Retiro disponible</span>
          </div>
        </div>
      </div>

      {/* 🗺️ Panel Derecho: Mapa */}
      <div className="md:w-1/2 w-full h-[400px] md:h-auto">
        <iframe
          src={local.mapa}
          width="100%"
          height="100%"
          allowFullScreen
          loading="lazy"
          className="border-0"
        ></iframe>
      </div>
    </div>
  );
}