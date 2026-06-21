export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">
      
      <h1 className="text-3xl font-bold text-blue-900 mb-8">
        Our Services
      </h1>

      <div className="grid md:grid-cols-3 gap-6">

        <div className="bg-white p-6 shadow rounded-lg hover:shadow-xl transition hover:-translate-y-1">
          <h2 className="font-bold text-lg">PV Permit Design</h2>
          <p className="text-gray-600 mt-2">
            Complete solar permit drawing packages for AHJ approval.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg hover:shadow-xl transition hover:-translate-y-1">
          <h2 className="font-bold text-lg">CAD Drafting</h2>
          <p className="text-gray-600 mt-2">
            2D & 3D engineering drawings for construction projects.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg hover:shadow-xl transition hover:-translate-y-1">
          <h2 className="font-bold text-lg">PE / EE Stamps</h2>
          <p className="text-gray-600 mt-2">
            Licensed engineering review and approval support.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg hover:shadow-xl transition hover:-translate-y-1">
          <h2 className="font-bold text-lg">As-Built Drawings</h2>
          <p className="text-gray-600 mt-2">
            Final documentation after project completion.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg hover:shadow-xl transition hover:-translate-y-1">
          <h2 className="font-bold text-lg">3D Modeling</h2>
          <p className="text-gray-600 mt-2">
            Visualization and design modeling for projects.
          </p>
        </div>

        <div className="bg-white p-6 shadow rounded-lg hover:shadow-xl transition hover:-translate-y-1">
          <h2 className="font-bold text-lg">Consulting</h2>
          <p className="text-gray-600 mt-2">
            Engineering guidance for solar installers & EPC firms.
          </p>
        </div>

      </div>

    </main>
  );
}