export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50 p-10">
      <h1 className="text-3xl font-bold text-blue-900 mb-6">
        Contact Us
      </h1>

      <p className="text-gray-600 mb-6">
        We usually respond within 24–48 hours.
      </p>

      <form className="max-w-xl space-y-4 bg-white p-6 shadow rounded">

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
    </main>
  );
}