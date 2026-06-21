export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navbar */}
<header className="flex justify-between items-center px-8 py-5 bg-white shadow-md sticky top-0 z-50">

  <h1 className="text-xl font-bold text-blue-900 tracking-wide">
    Accord Engineering
  </h1>

  <nav className="flex gap-6 text-gray-600 font-medium">

    <a href="/" className="hover:text-blue-700 transition">
      Home
    </a>

    <a href="/services" className="hover:text-blue-700 transition">
      Services
    </a>

    <a href="/about" className="hover:text-blue-700 transition">
      About
    </a>

    <a href="/contact" className="hover:text-blue-700 transition">
      Contact
    </a>

  </nav>

</header>
      {/* Hero Section */}
      <section className="text-center py-28 px-6 bg-gradient-to-b from-white to-gray-50">

  <h2 className="text-5xl font-bold text-gray-900 leading-tight">
    Engineering Precision for Solar & Construction Projects
  </h2>

  <p className="mt-6 text-gray-600 max-w-2xl mx-auto text-lg">
    We deliver PV permit designs, CAD drafting, and engineering support
    for solar installers, EPC firms, and contractors across the US.
  </p>

  <div className="mt-8 flex justify-center gap-4">

    <a
      href="/contact"
      className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition"
    >
      Get a Quote
    </a>

    <a
      href="/services"
      className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg hover:bg-blue-50 transition"
    >
      Our Services
    </a>

  </div>

</section>
{/* Services Section */}
<section className="py-20 px-6 bg-white">
  <h2 className="text-3xl font-bold text-center mb-12">
    Our Services
  </h2>

  <div className="grid md:grid-cols-4 gap-6 max-w-6xl mx-auto">

    <div className="p-6 bg-gray-50 rounded shadow">
      <h3 className="font-bold text-lg">PV Permit Design</h3>
      <p className="text-sm text-gray-600 mt-2">
        Complete solar permit drawing packages.
      </p>
    </div>

    <div className="p-6 bg-gray-50 rounded shadow">
      <h3 className="font-bold text-lg">CAD Drafting</h3>
      <p className="text-sm text-gray-600 mt-2">
        2D & 3D engineering drawings.
      </p>
    </div>

    <div className="p-6 bg-gray-50 rounded shadow">
      <h3 className="font-bold text-lg">PE / EE Stamps</h3>
      <p className="text-sm text-gray-600 mt-2">
        Licensed engineering approvals.
      </p>
    </div>

    <div className="p-6 bg-gray-50 rounded shadow">
      <h3 className="font-bold text-lg">As-Built Drawings</h3>
      <p className="text-sm text-gray-600 mt-2">
        Final project documentation support.
      </p>
    </div>

  </div>
</section>
<section className="py-20 px-6 bg-gray-50">
  <h2 className="text-3xl font-bold text-center mb-12">
    Why Choose Us
  </h2>

  <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 text-center">

    <div>
      <h3 className="font-bold">Fast Delivery</h3>
      <p className="text-gray-600 text-sm mt-2">
        Quick turnaround for all PV permit drawings.
      </p>
    </div>

    <div>
      <h3 className="font-bold">Code Compliance</h3>
      <p className="text-gray-600 text-sm mt-2">
        Fully NEC & AHJ compliant designs.
      </p>
    </div>

    <div>
      <h3 className="font-bold">Expert Team</h3>
      <p className="text-gray-600 text-sm mt-2">
        Experienced CAD & engineering professionals.
      </p>
    </div>

  </div>
</section>

<footer className="bg-blue-900 text-white text-center py-6">
  <p>© 2026 Accord Engineering Services</p>
  <p className="text-sm mt-2">info@accordsolution.in</p>
</footer>
{/* Contact Section */}
<section className="py-20 px-6 bg-white">
  <h2 className="text-3xl font-bold text-center mb-10">
    Contact Us
  </h2>

  <form className="max-w-xl mx-auto space-y-4">

    <input
      type="text"
      placeholder="Your Name"
      className="w-full p-3 border rounded"
    />

    <input
      type="email"
      placeholder="Your Email"
      className="w-full p-3 border rounded"
    />

    <textarea
      placeholder="Your Message"
      className="w-full p-3 border rounded h-32"
    />

    <button
      type="submit"
      className="bg-blue-700 text-white px-6 py-3 rounded w-full"
    >
      Send Message
    </button>

  </form>
</section>
    </main>
  );
}
