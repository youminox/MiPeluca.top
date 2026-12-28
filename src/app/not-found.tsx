import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-32">
      <div className="wrap max-w-2xl text-center">
        <span className="inline-flex rounded-full bg-[#c8101a] px-4 py-1 font-mono text-xs font-bold uppercase text-white">
          Error 404
        </span>
        <h1 className="ravel-h mt-5 text-5xl sm:text-7xl">Página no encontrada.</h1>
        <p className="mt-4 text-base text-[#100d0c]/75">
          La guía o categoría que buscas no existe o fue movida. Puedes volver al inicio, explorar
          nuestras 8 categorías capilares o probar el recomendador interactivo.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/" className="btn">
            Ir al inicio
          </Link>
          <Link
            href="/recomendador/"
            className="inline-flex min-h-[56px] items-center rounded-full border-2 border-[#100d0c] px-7 text-base font-black text-[#100d0c] hover:bg-[#100d0c] hover:text-white"
          >
            Abrir recomendador
          </Link>
        </div>
      </div>
    </section>
  );
}
