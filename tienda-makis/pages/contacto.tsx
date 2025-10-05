// pages/contacto.tsx
import { FiPhone, FiMail, FiMapPin } from "react-icons/fi";
import { useRouter } from "next/router";
import { useState } from "react";

export default function Contacto() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    telefono: "",
    mensaje: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/gracias");
  };

  return (
    <div className="min-h-screen bg-[#FFF1EB] text-[#2A2521] flex items-center justify-center px-6 py-12">
      <div className="bg-white rounded-2xl shadow-lg flex flex-col md:flex-row max-w-5xl w-full p-10 md:p-14 items-start gap-10">
        {/* 📝 FORMULARIO */}
        <div className="flex-1 w-full">
          <h1 className="text-3xl font-bold mb-4 text-center md:text-left">
            CONTÁCTANOS
          </h1>
          <p className="text-gray-600 mb-8 text-center md:text-left text-sm leading-relaxed">
            Si tienes alguna consulta o deseas hacer un pedido especial, completa el formulario y nos pondremos en contacto contigo lo antes posible.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Nombres y Apellidos"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8F1E] transition"
              required
            />
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Correo Electrónico"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8F1E] transition"
              required
            />
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              placeholder="Teléfono"
              className="w-full p-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF8F1E] transition"
              required
            />
            <textarea
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              placeholder="Mensaje"
              className="w-full p-3 border rounded-lg h-28 resize-none focus:outline-none focus:ring-2 focus:ring-[#FF8F1E] transition"
              required
            />

            <button
              type="submit"
              className="bg-[#FF8F1E] text-white font-semibold px-6 py-3 w-full rounded-full hover:bg-[#e67d18] transition"
            >
              Cotizar
            </button>
          </form>
        </div>

        {/* 📞 INFORMACIÓN DE CONTACTO */}
        <div className="flex flex-col gap-6 text-[#2A2521] text-base w-full md:w-1/3">
          <div className="flex items-center gap-4">
            <div className="bg-[#FF8F1E]/20 p-3 rounded-full">
              <FiPhone size={22} className="text-[#FF8F1E]" />
            </div>
            <p className="font-medium">986 169 527</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-[#FF8F1E]/20 p-3 rounded-full">
              <FiMail size={22} className="text-[#FF8F1E]" />
            </div>
            <p className="font-medium">info@makilover.pe</p>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-[#FF8F1E]/20 p-3 rounded-full">
              <FiMapPin size={22} className="text-[#FF8F1E]" />
            </div>
            <p className="font-medium">Lima, Perú</p>
          </div>
        </div>
      </div>
    </div>
  );
}
