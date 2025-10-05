import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/router";
import Header from "../components/Header";

interface Maki {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
}

export default function Home() {
  const [makis, setMakis] = useState<Maki[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const router = useRouter();

  // 🎲 Genera 3 IDs aleatorios del 1 al 200
  const getRandomIds = () => {
    const ids = new Set<number>();
    while (ids.size < 3) {
      ids.add(Math.floor(Math.random() * 200) + 1);
    }
    return Array.from(ids);
  };

  useEffect(() => {
    const fetchMakis = async () => {
      try {
        const ids = getRandomIds();
        const requests = ids.map((id) =>
          fetch(`http://lb-prod-55563764.us-east-1.elb.amazonaws.com:8080/api/makis/${id}`).then(
            (res) => res.json()
          )
        );
        const data = await Promise.all(requests);
        setMakis(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron obtener los makis recomendados.");
      } finally {
        setLoading(false);
      }
    };

    fetchMakis();
  }, []);

  // 🖼️ Imágenes S3 que usarás para los makis
  const makiImages = [
    "https://imagenes-proyecto-parcial-20252.s3.us-east-1.amazonaws.com/Imagenes_Proyecto_Parcial/acevichado.jpg",
    "https://imagenes-proyecto-parcial-20252.s3.us-east-1.amazonaws.com/Imagenes_Proyecto_Parcial/california.jpeg.jpg",
    "https://imagenes-proyecto-parcial-20252.s3.us-east-1.amazonaws.com/Imagenes_Proyecto_Parcial/philadelphia.jpg",
  ];

  return (
    <div
      className="relative bg-[#FFF1EB] text-[#2A2521] min-h-screen bg-no-repeat"
      style={{
        backgroundImage:
          "url('/images/flower-left.png'), url('/images/flower-right.png')",
        backgroundPosition: "left top 60px, right bottom 1050px",
        backgroundRepeat: "no-repeat",
        backgroundSize: "150px, 150px",
      }}
    >
      <Header />

      {/* 🍱 SECCIÓN PRINCIPAL */}
      <section className="relative max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6 pt-36 pb-16">
        <div className="flex-1 text-center md:text-left">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
            Disfruta de un delicioso
            <span className="text-[#FF8F1E]"> Maki</span>
          </h2>
          <p className="text-gray-600 mb-6">
            Vive una experiencia única con nuestros makis preparados con ingredientes frescos y el mejor sabor japonés.
          </p>
          <button
            onClick={() => router.push("/makis")}
            className="bg-[#FF8F1E] hover:bg-[#e67d18] text-white px-5 py-2 rounded-full font-medium transition"
          >
            Ver todos los makis →
          </button>
        </div>
        <div className="flex-1 flex justify-center relative">
          <img src="/images/hero-sushi.png" alt="Hero Sushi" className="w-80 md:w-96" />
        </div>
      </section>

      {/* 🥢 SECCIÓN SOBRE NOSOTROS */}
      <section className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-10 px-6 py-16">
        <div className="flex-1">
          <img src="/images/about-sushi.png" alt="Sobre Nosotros" className="w-80 md:w-96 mx-auto md:mx-0" />
        </div>
        <div className="flex-1 text-center md:text-left">
          <h3 className="text-[#FF8F1E] font-semibold mb-2">Sobre Nosotros</h3>
          <h2 className="text-3xl font-bold mb-4">Ofrecemos comida saludable y deliciosa</h2>
          <p className="text-gray-700 leading-relaxed">
            En Maki Lover creemos que la comida no solo alimenta el cuerpo, sino también el alma. 
            Cada uno de nuestros makis es preparado con dedicación, respeto por los ingredientes 
            y pasión por la gastronomía japonesa.
          </p>
        </div>
      </section>

      {/* 🍣 SECCIÓN DE MAKIS RECOMENDADOS */}
      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h3 className="text-[#FF8F1E] font-semibold mb-2 uppercase">Los Mejores Sabores</h3>
        <h2 className="text-3xl font-bold mb-10">Makis Recomendados</h2>

        {loading ? (
          <p className="text-gray-500 text-lg">Cargando makis recomendados...</p>
        ) : error ? (
          <p className="text-red-500 font-semibold">{error}</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
            {makis.map((maki, index) => (
              <motion.div
                key={maki.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-3xl shadow hover:shadow-lg transition p-6 flex flex-col items-center"
              >
                <img
                  src={makiImages[index % makiImages.length]}
                  alt={maki.nombre}
                  className="h-40 w-40 object-cover rounded-full mb-4"
                />
                <h4 className="text-lg font-semibold">{maki.nombre}</h4>
                <p className="text-gray-500 text-sm mb-2 text-center">
                  {maki.descripcion}
                </p>
                <p className="text-[#FF8F1E] font-bold text-lg mb-4">
                  S/. {maki.precio.toFixed(2)}
                </p>

                {/* 🟡 BOTÓN ORDENAR */}
                <button
                  onClick={() => router.push(`/makis/${maki.id}`)}
                  className="bg-[#FF8F1E] hover:bg-[#e67d18] text-white px-5 py-2 rounded-full font-medium transition"
                >
                  Ordenar 🍣
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
