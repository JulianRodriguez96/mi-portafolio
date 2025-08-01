export default function Portfolio() {
  return (
    <main className="min-h-screen bg-white text-gray-800 p-6">
      <section className="text-center mb-10">
        <h1 className="text-4xl font-bold mb-2">Julian Felipe Rodriguez</h1>
        <p className="text-lg">Contador Público | Web Developer en formación | Bilingüe (EN/ES)</p>
      </section>

      <section className="mb-10 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Sobre mí</h2>
        <p>
          Soy contador público titulado en Colombia, residente en Miami y próximo Enrolled Agent (EA). 
          Estoy desarrollando mis habilidades como desarrollador web con HTML, CSS, JavaScript y React, 
          con interés en combinar mi experiencia contable y financiera con tecnología para ofrecer 
          soluciones modernas a clientes y negocios. Hablo español nativo e inglés avanzado.
        </p>
      </section>

      <section className="mb-10 max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Proyectos</h2>
        <ul className="space-y-4">
          <li className="border p-4 rounded-xl shadow">
            <h3 className="text-xl font-bold">Portafolio Personal</h3>
            <p>Sitio web donde presento mi perfil profesional, habilidades y proyectos en desarrollo.</p>
            <a href="#" className="text-blue-600 hover:underline">Ver proyecto</a>
          </li>
          <li className="border p-4 rounded-xl shadow">
            <h3 className="text-xl font-bold">Landing Page de Servicios de Taxes</h3>
            <p>Diseño de una página ficticia para ofrecer servicios de preparación de impuestos a la comunidad latina en EE.UU.</p>
            <a href="#" className="text-blue-600 hover:underline">Ver proyecto</a>
          </li>
        </ul>
      </section>

      <section className="max-w-3xl mx-auto">
        <h2 className="text-2xl font-semibold mb-4">Contacto</h2>
        <p>📧 julianfel.1005@hotmail.com</p>
        <p>🔗 <a href="https://www.linkedin.com/in/julian-felipe-rodriguez-alfaro-7b96bb72/" className="text-blue-600 hover:underline">LinkedIn</a></p>
        <p>📍 Miami, FL</p>
      </section>
    </main>
  );
}
