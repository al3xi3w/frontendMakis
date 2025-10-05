import { useEffect, useState } from "react";
import { useRouter } from "next/router";

interface ItemCarrito {
  id: number;
  nombre: string;
  precio: number;
  cantidad: number;
  imagen: string;
  opcion: string;
  alergico: string;
}

export default function Carrito() {
  const router = useRouter();
  const [carrito, setCarrito] = useState<ItemCarrito[]>([]);
  const [aceptaTerminos, setAceptaTerminos] = useState(false);
  const [recibePromos, setRecibePromos] = useState(false);
  const [mounted, setMounted] = useState(false);

  // 🔄 Solo ejecuta en cliente (evita errores de SSR)
  useEffect(() => {
    setMounted(true);
  }, []);

  // 🛒 Cargar carrito desde localStorage
  useEffect(() => {
    if (mounted) {
      try {
        const stored = localStorage.getItem("carrito");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) setCarrito(parsed);
        }
      } catch (error) {
        console.error("Error leyendo el carrito:", error);
      }
    }
  }, [mounted]);

  // 🧮 Calcular total
  const total = carrito.reduce((sum, item) => sum + item.precio * item.cantidad, 0);

  const handleCantidad = (id: number, delta: number) => {
    setCarrito((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, cantidad: Math.max(1, item.cantidad + delta) }
          : item
      )
    );
  };

  // 💾 Guardar cambios al localStorage
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("carrito", JSON.stringify(carrito));
    }
  }, [carrito, mounted]);

  if (!mounted) return null; // ⚠️ Evita render hasta que el cliente esté listo

  return (
    <div className="bg-[#FFF1EB] min-h-screen p-10 text-[#2A2521] flex flex-col lg:flex-row gap-10 justify-center">
      {/* 🧾 DATOS DEL COMPRADOR */}
      <div className="bg-white shadow rounded-xl p-8 flex-1 max-w-2xl">
        <h2 className="text-xl font-bold mb-6">DATOS DEL COMPRADOR</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input placeholder="Email" className="border rounded-full px-4 py-2" />
          <select className="border rounded-full px-4 py-2">
            <option>DNI</option>
            <option>CE</option>
          </select>
          <input placeholder="Nro. de documento" className="border rounded-full px-4 py-2" />
          <input placeholder="Nombres" className="border rounded-full px-4 py-2" />
          <input placeholder="Apellidos" className="border rounded-full px-4 py-2" />
          <input placeholder="Teléfono celular" className="border rounded-full px-4 py-2" />
        </div>

        <h3 className="text-lg font-bold mt-8 mb-2">DATOS DE QUIEN RECIBE</h3>
        <input placeholder="Nombres y Apellidos" className="border rounded-full px-4 py-2 w-full" />

        <h3 className="text-lg font-bold mt-8 mb-2">TIPO DE ENTREGA</h3>
        <p className="text-sm text-gray-700 mb-1">Recojo en tienda:</p>
        <button className="border border-[#FF8F1E] text-[#2A2521] px-4 py-1 rounded-full hover:bg-[#FF8F1E] hover:text-white transition">
          Cambiar
        </button>

        <h3 className="text-lg font-bold mt-8 mb-2">LOCAL:</h3>
        <p className="text-sm text-gray-700">
          SAN MIGUEL | Plaza San Miguel, Lima - Perú
        </p>

        <h3 className="text-lg font-bold mt-8 mb-2">COMPROBANTE DE PAGO</h3>
        <div className="flex gap-6 items-center mb-3">
          <label className="flex items-center gap-2">
            <input type="radio" name="boleta" defaultChecked /> Boleta
          </label>
          <label className="flex items-center gap-2">
            <input type="radio" name="boleta" /> Factura
          </label>
        </div>
        <select className="border rounded-full px-4 py-2">
          <option>Simple</option>
          <option>Detallada</option>
        </select>
      </div>

      {/* 🛒 RESUMEN DEL PEDIDO */}
      <div className="bg-[#F5F5F5] shadow rounded-xl p-8 w-full max-w-md sticky top-4 h-fit">
        <h2 className="text-xl font-bold mb-6">TU PEDIDO</h2>

        {carrito.length === 0 ? (
          <p className="text-gray-500">Tu carrito está vacío.</p>
        ) : (
          carrito.map((item) => (
            <div key={item.id} className="flex gap-4 mb-6 border-b pb-4">
              <img src={item.imagen} alt={item.nombre} className="w-16 h-16 rounded-lg object-cover" />
              <div className="flex-1">
                <h3 className="font-semibold">{item.nombre}</h3>
                <p className="text-sm text-gray-500">{item.opcion}</p>
                <p className="text-sm text-gray-500">Alérgico: {item.alergico}</p>
                <div className="flex items-center mt-2">
                  <button
                    className="bg-gray-200 w-6 h-6 rounded-full flex items-center justify-center text-lg font-bold"
                    onClick={() => handleCantidad(item.id, -1)}
                  >
                    -
                  </button>
                  <span className="mx-3">{item.cantidad}</span>
                  <button
                    className="bg-gray-200 w-6 h-6 rounded-full flex items-center justify-center text-lg font-bold"
                    onClick={() => handleCantidad(item.id, 1)}
                  >
                    +
                  </button>
                </div>
              </div>
              <div className="text-right font-semibold">
                S/ {(item.precio * item.cantidad).toFixed(2)}
              </div>
            </div>
          ))
        )}

        <div className="mt-4 border-t pt-4">
          <div className="flex justify-between font-semibold text-gray-800">
            <span>Total</span>
            <span>S/ {total.toFixed(2)}</span>
          </div>
        </div>

        <div className="mt-4">
          <label className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={aceptaTerminos}
              onChange={() => setAceptaTerminos(!aceptaTerminos)}
            />
            Acepto los <span className="font-semibold">Términos y Condiciones</span>.
          </label>
          <label className="flex items-center gap-2 text-sm mt-2">
            <input
              type="checkbox"
              checked={recibePromos}
              onChange={() => setRecibePromos(!recibePromos)}
            />
            Autorizo recibir promociones.
          </label>
        </div>

        <button
          disabled={!aceptaTerminos}
          className={`w-full mt-6 py-3 rounded-full text-white font-semibold transition ${
            aceptaTerminos
              ? "bg-[#FF8F1E] hover:bg-[#e67d18]"
              : "bg-gray-400 cursor-not-allowed"
          }`}
        >
          PAGAR
        </button>
      </div>
    </div>
  );
}
