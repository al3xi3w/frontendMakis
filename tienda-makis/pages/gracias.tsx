import Link from "next/link";
import { motion } from "framer-motion";

export default function Gracias() {
  return (
    <div className="min-h-screen bg-[#FFF1EB] text-[#2A2521] flex flex-col justify-center items-center px-6">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-4xl md:text-5xl font-extrabold mb-4 text-center"
      >
        ¡GRACIAS POR CONTACTARNOS!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="text-center text-gray-700 max-w-xl mb-6"
      >
        Tu mensaje ha sido enviado con éxito. <br />
        Muy pronto nos pondremos en contacto contigo 🍣.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.5 }}
      >
        <Link
          href="/"
          className="bg-[#FF8F1E] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#e67d18] transition"
        >
          Ir al inicio
        </Link>
      </motion.div>
    </div>
  );
}
