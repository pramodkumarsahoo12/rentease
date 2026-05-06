import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-blue-50">
      <nav className="bg-blue-700 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">RentEase</h1>
        <div className="flex gap-4">
          <Link href="/products" className="text-white font-semibold hover:underline">Products</Link>
          <Link href="/login" className="bg-white text-blue-700 px-4 py-2 rounded-lg font-semibold">Login</Link>
          <Link href="/register" className="bg-blue-900 text-white px-4 py-2 rounded-lg font-semibold">Register</Link>
        </div>
      </nav>

      <div className="text-center py-20 px-6">
        <h2 className="text-5xl font-bold text-blue-800 mb-4">Rent Furniture and Appliances</h2>
        <p className="text-xl text-blue-600 mb-4">Affordable monthly rentals for students and working professionals.</p>
        <p className="text-lg text-gray-500 mb-8">No upfront costs. Flexible plans. Easy relocation.</p>
        <div className="flex gap-4 justify-center">
          <Link href="/products" className="bg-blue-700 text-white px-8 py-4 rounded-lg text-xl font-semibold hover:bg-blue-800">Browse Products</Link>
          <Link href="/register" className="bg-white text-blue-700 border-2 border-blue-700 px-8 py-4 rounded-lg text-xl font-semibold">Get Started</Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 px-10 py-10">
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-bold text-blue-700 mb-2">Furniture</h3>
          <p className="text-gray-600 text-sm">Beds, sofas, tables and more on monthly rent.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-bold text-blue-700 mb-2">Appliances</h3>
          <p className="text-gray-600 text-sm">Fridge, washing machine, TV at affordable rates.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-bold text-blue-700 mb-2">Free Delivery</h3>
          <p className="text-gray-600 text-sm">Doorstep delivery and pickup included.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow text-center">
          <h3 className="text-lg font-bold text-blue-700 mb-2">Maintenance</h3>
          <p className="text-gray-600 text-sm">Free maintenance support during rental period.</p>
        </div>
      </div>

      <div className="bg-white py-12 px-10">
        <h2 className="text-3xl font-bold text-blue-800 text-center mb-8">How It Works</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center">
          <div>
            <h3 className="font-bold text-blue-700 text-xl mb-2">1. Browse</h3>
            <p className="text-gray-500 text-sm">Browse furniture and appliances</p>
          </div>
          <div>
            <h3 className="font-bold text-blue-700 text-xl mb-2">2. Select Plan</h3>
            <p className="text-gray-500 text-sm">Choose your rental tenure</p>
          </div>
          <div>
            <h3 className="font-bold text-blue-700 text-xl mb-2">3. Schedule</h3>
            <p className="text-gray-500 text-sm">Pick your delivery date</p>
          </div>
          <div>
            <h3 className="font-bold text-blue-700 text-xl mb-2">4. Enjoy</h3>
            <p className="text-gray-500 text-sm">Use it and return when done</p>
          </div>
        </div>
      </div>

      <footer className="text-center py-6 text-gray-500 bg-blue-50">
        2024 RentEase. Affordable rentals for everyone.
      </footer>
    </div>
  );
}