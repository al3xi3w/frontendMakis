import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Header from "../components/Header";
import { useRouter } from "next/router";

interface Maki {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

export default function Makis() {
  const [makis, setMakis] = useState<Maki[]>([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [error, setError] = useState("");

  const makiImages = [
    "/images/acevichado.jpg",
    "/images/california.jpeg",
    "/images/philadelphia.jpg",
  ];
  const router = useRouter();
  // Trae los 200 makis
  useEffect(() => {
    const fetchAllMakis = async () => {
      try {
        const requests = Array.from({ length: 200 }, (_, i) =>
          fetch(
            `http://lb-prod-55563764.us-east-1.elb.amazonaws.com:8080/api/makis/${i + 1}`
          ).then((res) => res.json())
        );

        const data = await Promise.all(requests);
        setMakis(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron obtener los makis.");
      } finally {
        setLoading(false);
      }
    };

    fetchAllMakis();
  }, []);

  const itemsPerPage = 20;
  const totalPages = Math.ceil(makis.length / itemsPerPage);

  const currentMakis = makis.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const nextPage = () => setPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setPage((p) => Math.max(p - 1, 1));

  return (
    <div className="bg-[#FFF1EB] min-h-screen text-[#2A2521] pb-20">
      <Header />

      <section className="max-w-6xl mx-auto pt-36 px-6 text-center">
        <h1 className="text-4xl font-bold mb-2">Nuestros Makis</h1>
        <p className="text-[#FF8F1E] mb-10">Listado completo de makis 🍣</p>

        {loading ? (
          <p className="text-gray-500 text-lg">Cargando makis...</p>
        ) : error ? (
          <p className="text-red-500 font-semibold">{error}</p>
        ) : (
          <>
            {/* 🧩 GRID DE MAKIS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
              {currentMakis.map((maki, index) => (
                <motion.div
                  key={maki.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="bg-white rounded-3xl shadow-md overflow-hidden flex flex-col"
                >
                  <img
                    src={makiImages[index % makiImages.length]}
                    alt={maki.nombre}
                    className="h-48 w-full object-cover"
                  />
                  <div className="p-5 flex flex-col items-center text-center flex-grow">
                    <h4 className="text-lg font-bold mb-2 uppercase">
                      {maki.nombre}
                    </h4>
                    <p className="text-gray-500 text-sm mb-3 line-clamp-2">
                      {maki.descripcion}
                    </p>
                    <p className="text-[#2A2521] font-bold text-lg mb-4">
                      S/. {maki.precio.toFixed(2)}
                    </p>
                    <button
                    onClick={() => router.push(`/makis/${maki.id}`)}
                    className="bg-[#FF8F1E] hover:bg-[#e67d18] text-white px-6 py-2 rounded-full font-medium transition flex items-center gap-2"
                  >
                    Ordenar 🍱
                  </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* 🔄 PAGINACIÓN */}
            <div className="flex justify-center items-center gap-4 mt-12">
              <button
                onClick={prevPage}
                disabled={page === 1}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  page === 1
                    ? "bg-gray-300 cursor-not-allowed text-gray-600"
                    : "bg-[#FF8F1E] hover:bg-[#e67d18] text-white"
                }`}
              >
                ← Anterior
              </button>
              <span className="text-[#2A2521] font-semibold">
                Página {page} de {totalPages}
              </span>
              <button
                onClick={nextPage}
                disabled={page === totalPages}
                className={`px-4 py-2 rounded-full font-medium transition ${
                  page === totalPages
                    ? "bg-gray-300 cursor-not-allowed text-gray-600"
                    : "bg-[#FF8F1E] hover:bg-[#e67d18] text-white"
                }`}
              >
                Siguiente →
              </button>
            </div>
          </>
        )}
      </section>
    </div>
  );
}
