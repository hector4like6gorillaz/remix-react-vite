const HomeModule = () => {
  const architecture = [
    {
      title: 'React Router v7 Architecture',
      desc: 'React Router v7 es la evolución directa del framework Remix. Proporciona capacidades híbridas SSR/CSR y permite ejecutar lógica tanto en servidor como en cliente.',
    },
    {
      title: 'Runtime Environment System',
      desc: 'Gracias al servidor Node + Express integrado, las variables de entorno se inyectan en runtime mediante window.__ENV__, permitiendo una sola imagen Docker para todos los entornos.',
    },
    {
      title: 'Feature Based Architecture',
      desc: 'La aplicación está organizada por dominios de negocio (features), lo que permite escalar proyectos grandes manteniendo un código modular y desacoplado.',
    },
    {
      title: 'Enterprise Authentication',
      desc: 'Integración con Azure Active Directory usando MSAL para implementar Single Sign-On (SSO) en entornos corporativos.',
    },
    {
      title: 'Advanced Data Layer',
      desc: 'Patrón api → hooks → UI usando Axios + React Query para caching automático, re-fetching inteligente y manejo de estados de carga.',
    },
    {
      title: 'Secure Storage',
      desc: 'Tokens y datos sensibles se almacenan usando localForage (IndexedDB) y se cifran mediante crypto-js.',
    },
    {
      title: 'Hybrid Rendering Strategy',
      desc: 'La aplicación combina SSR para configuración inicial y CSR para interacción dinámica usando React Query.',
    },
    {
      title: 'Container Ready',
      desc: 'Arquitectura diseñada para funcionar correctamente en Docker y entornos cloud sin necesidad de recompilar la aplicación por entorno.',
    },
  ]

  return (
    <div className="max-w-6xl mx-auto px-6 py-12">
      <div className="mb-14">
        <h1 className="text-4xl font-bold mb-4">
          🚀 React Router v7 Enterprise Template
        </h1>

        <p className="text-lg text-gray-600 max-w-3xl">
          Boilerplate empresarial construido sobre la arquitectura moderna de
          <strong> React Router v7 (evolución de Remix)</strong>, diseñado para
          aplicaciones escalables, seguras y preparadas para contenedores.
        </p>
      </div>

      <div className="mb-14 border rounded-xl p-8 bg-gray-50">
        <h2 className="text-2xl font-semibold mb-4">
          ¿Por qué React Router v7?
        </h2>

        <p className="text-gray-700 mb-4">
          React Router v7 es la evolución del framework <strong>Remix</strong>.
          Esto significa que el router ya no es solo un manejador de rutas, sino
          una capa de arquitectura completa que permite ejecutar lógica tanto en
          el servidor como en el cliente.
        </p>

        <p className="text-gray-700">
          Este template aprovecha esa arquitectura para implementar
          <strong>
            {' '}
            configuración en runtime, integración con Docker, autenticación
            empresarial y estrategias híbridas de renderizado.
          </strong>
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-14">
        {architecture.map((item, i) => (
          <div
            key={i}
            className="border rounded-xl p-6 hover:shadow-md transition"
          >
            <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-600 text-sm">{item.desc}</p>
          </div>
        ))}
      </div>

      <div className="mb-14">
        <h2 className="text-2xl font-semibold mb-4">Stack Tecnológico</h2>

        <div className="flex flex-wrap gap-3 text-sm">
          {[
            'React 19',
            'React Router v7',
            'Remix Architecture',
            'TypeScript',
            'Redux Toolkit',
            'React Query',
            'Vite',
            'Tailwind v4',
            'Ant Design',
            'Axios',
            'MSAL Azure',
            'Docker',
          ].map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 border rounded-full bg-gray-50"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="border rounded-xl p-8 bg-gray-50">
        <h3 className="text-xl font-semibold mb-3">
          📖 Documentación Completa
        </h3>

        <p className="text-gray-600 mb-4">
          Este proyecto incluye documentación completa sobre arquitectura,
          runtime configuration, autenticación empresarial, manejo de estado,
          seguridad y despliegue en contenedores.
        </p>

        <p className="text-gray-600 mb-6">
          Revisa el <strong>README.md</strong> para entender en profundidad cómo
          funciona cada parte del sistema.
        </p>
      </div>

      <div className="mt-12 text-sm text-gray-500">
        Configurado y desarrollado por <strong>Héctor B</strong>
      </div>
    </div>
  )
}

export default HomeModule
