export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <nav>
            <ul className="flex space-x-8">
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Overview
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Reports
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-600 hover:text-gray-900">
                  Settings
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900">Overview</h2>
            <p className="mt-4 text-gray-600">Welcome to your dashboard overview.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900">Recent Activity</h2>
            <ul className="mt-4 space-y-4">
              <li className="text-gray-600">Activity 1</li>
              <li className="text-gray-600">Activity 2</li>
              <li className="text-gray-600">Activity 3</li>
            </ul>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-semibold text-gray-900">Quick Actions</h2>
            <div className="mt-4 space-y-4">
              <a href="#" className="block text-gray-600 hover:text-gray-900">
                Action 1
              </a>
              <a href="#" className="block text-gray-600 hover:text-gray-900">
                Action 2
              </a>
              <a href="#" className="block text-gray-600 hover:text-gray-900">
                Action 3
              </a>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}