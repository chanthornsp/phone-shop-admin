export default function Dashboard() {
  const stats = [
    {
      name: "Total Products",
      value: "1,247",
      change: "+12%",
      changeType: "positive",
    },
    {
      name: "Active Variants",
      value: "3,892",
      change: "+8%",
      changeType: "positive",
    },
    {
      name: "Low Stock Items",
      value: "23",
      change: "-5%",
      changeType: "negative",
    },
    { name: "Out of Stock", value: "8", change: "+2", changeType: "negative" },
  ];

  const recentProducts = [
    {
      id: 1,
      name: "iPhone 15 Pro Max",
      category: "Phones",
      stock: 45,
      price: "$1,199",
      status: "In Stock",
    },
    {
      id: 2,
      name: "Samsung Galaxy S24",
      category: "Phones",
      stock: 32,
      price: "$899",
      status: "In Stock",
    },
    {
      id: 3,
      name: "AirPods Pro",
      category: "Accessories",
      stock: 8,
      price: "$249",
      status: "Low Stock",
    },
    {
      id: 4,
      name: "iPhone 15 Case",
      category: "Cases",
      stock: 0,
      price: "$29",
      status: "Out of Stock",
    },
  ];

  const topCategories = [
    { name: "Phones", products: 342, revenue: "$2,456,890" },
    { name: "Cases", products: 567, revenue: "$156,742" },
    { name: "Chargers", products: 234, revenue: "$89,234" },
    { name: "Headphones", products: 104, revenue: "$234,567" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">
          Welcome back! Here's what's happening with your store.
        </p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div
                className={`text-sm font-medium ${
                  stat.changeType === "positive"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {stat.change}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Products */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Recent Products
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {recentProducts.map((product) => (
                <div
                  key={product.id}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div className="flex-1">
                    <h3 className="text-sm font-medium text-gray-900">
                      {product.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {product.category} • {product.price}
                    </p>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-gray-600">
                      Stock: {product.stock}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        product.status === "In Stock"
                          ? "bg-green-100 text-green-800"
                          : product.status === "Low Stock"
                            ? "bg-yellow-100 text-yellow-800"
                            : "bg-red-100 text-red-800"
                      }`}
                    >
                      {product.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Categories */}
        <div className="bg-white rounded-lg shadow">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">
              Top Categories
            </h2>
          </div>
          <div className="p-6">
            <div className="space-y-4">
              {topCategories.map((category) => (
                <div
                  key={category.name}
                  className="flex items-center justify-between p-4 border border-gray-200 rounded-lg"
                >
                  <div>
                    <h3 className="text-sm font-medium text-gray-900">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {category.products} products
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">
                      {category.revenue}
                    </p>
                    <p className="text-sm text-gray-500">Revenue</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">
          Quick Actions
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <div className="text-center">
              <span className="text-2xl mb-2 block">➕</span>
              <p className="text-sm font-medium text-gray-900">
                Add New Product
              </p>
            </div>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <div className="text-center">
              <span className="text-2xl mb-2 block">🔀</span>
              <p className="text-sm font-medium text-gray-900">
                Create Variant
              </p>
            </div>
          </button>
          <button className="p-4 border-2 border-dashed border-gray-300 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-colors">
            <div className="text-center">
              <span className="text-2xl mb-2 block">📂</span>
              <p className="text-sm font-medium text-gray-900">
                Manage Categories
              </p>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}
