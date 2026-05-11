import { useEffect, useState } from "react";
import Papa from "papaparse";

export default function DirectorioWeb() {
  const [empleados, setEmpleados] = useState([]);
  const [filtroGeneral, setFiltroGeneral] = useState("");
  const [filtroEspecifica, setFiltroEspecifica] = useState("");
  const [busqueda, setBusqueda] = useState("");
  
  useEffect(() => {
    Papa.parse("/directorio-derecho.csv", {
      download: true,
      header: true,
      complete: (results) => {
        const datosFiltrados = results.data.filter(
          (empleado) => empleado["Nombre"]
        );
        setEmpleados(datosFiltrados);
      },
    });
  }, []);

  const opcionesGeneral = [
  ...new Set(
    empleados
      .map((empleado) => empleado["General"])
      .filter(Boolean)
  ),
];

const opcionesEspecifica = [
  ...new Set(
    empleados
      .filter((empleado) =>
        filtroGeneral
          ? empleado["General"] === filtroGeneral
          : true
      )
      .map((empleado) => empleado["Especifica"])
      .filter(Boolean)
  ),
];

  const empleadosFiltrados = empleados.filter((empleado) => {
    const coincideGeneral =
      !filtroGeneral ||
      empleado["General"] === filtroGeneral;

    const coincideEspecifica =
      !filtroEspecifica ||
      empleado["Especifica"] === filtroEspecifica;

    return coincideGeneral && coincideEspecifica;
  });

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <header className="bg-[#1F3A5F] text-white rounded-3xl p-10 shadow-xl mb-10">
          <h1 className="text-5xl font-bold mb-3">
            Directorio de Emprendedores
          </h1>

          <p className="text-lg opacity-80">
            Facultad de Derecho
          </p>
        </header>

        <div className="bg-white rounded-3xl shadow-lg p-6 mb-8 grid grid-cols-1 md:grid-cols-2 gap-4">

          <select
            value={filtroGeneral}
            onChange={(e) => setFiltroGeneral(e.target.value)}
            className="border border-gray-300 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#1F3A5F]"
          >
            <option value="">Todas las categorías</option>

            {opcionesGeneral.map((opcion, index) => (
              <option key={index} value={opcion}>
                {opcion}
              </option>
           ))}
          </select>

          <select
            value={filtroEspecifica}
            onChange={(e) => setFiltroEspecifica(e.target.value)}
            className="border border-gray-300 rounded-2xl px-5 py-4 text-lg focus:outline-none focus:ring-2 focus:ring-[#1F3A5F]"
          >
            <option value="">Todos los servicios</option>

            {opcionesEspecifica.map((opcion, index) => (
              <option key={index} value={opcion}>
                {opcion}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {empleadosFiltrados.map((empleado, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg overflow-hidden hover:scale-105 transition duration-300"
            >
              <div className="bg-[#1F3A5F] h-24"></div>

              <div className="flex flex-col items-center px-6 pb-8">
                <h2 className="text-2xl font-bold text-gray-800 mt-6 text-center">
                  {empleado["Nombre"]}
                </h2>

                <p className="text-[#C9A227] font-semibold mt-2 text-center">
                  {empleado["Nombre del emprendimiento"]}
                </p>

                <div className="mt-6 w-full space-y-3 text-gray-600">
                  <div className="bg-gray-100 rounded-xl p-3">
                    📞 {empleado["Número"]}
                  </div>

                  <div className="bg-gray-100 rounded-xl p-3 break-all">
                    ✉ {empleado["Correo"]}
                  </div>

                  <div className="bg-gray-100 rounded-xl p-3 text-sm">
                   📝 {empleado["Descripción"]}
                  </div>
                </div>

                <button className="mt-6 bg-[#1F3A5F] hover:bg-[#162b45] text-white px-6 py-3 rounded-2xl font-semibold shadow-md transition">
                  Ver Perfil
                </button>
              </div>
            </div>
            
          ))}
        </div>

        <footer className="mt-16 text-center text-gray-500 text-sm">
          © CEDEMCO 2026
        </footer>
      </div>
    </div>
  );
}