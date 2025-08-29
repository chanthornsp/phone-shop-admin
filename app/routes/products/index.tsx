import { Link } from "react-router";
import { useState } from "react";

export default function ProductsIndex() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  const categories = [
    "all",
    "Phones",
    "Cases",
    "Chargers",
    "Headphones",
    "Accessories",
  ];
  const statuses = ["all", "In Stock", "Low Stock", "Out of Stock"];

  // Mock data
  const [products] = useState([
    {
      id: "1",
      name: "iPhone 15 Pro",
      description: "Latest iPhone with titanium design",
      category: "Phones",
      basePrice: 999,
      stock: 25,
      variants: [
        {
          id: "1",
          name: "Titanium Blue",
          price: 999,
          stock: 10,
          image: "💙",
          attributes: { color: "Titanium Blue", ram: "8GB", storage: "256GB" },
        },
        {
          id: "2",
          name: "Titanium White",
          price: 999,
          stock: 8,
          image: "🤍",
          attributes: { color: "Titanium White", ram: "8GB", storage: "256GB" },
        },
        {
          id: "3",
          name: "Titanium Black",
          price: 999,
          stock: 7,
          image: "🖤",
          attributes: { color: "Titanium Black", ram: "8GB", storage: "256GB" },
        },
      ],
      status: "active",
      image: "📱",
    },
    {
      id: "2",
      name: "Samsung Galaxy S24",
      description: "Flagship Android phone",
      category: "Phones",
      basePrice: 899,
      stock: 18,
      variants: [
        {
          id: "4",
          name: "Phantom Black",
          price: 899,
          stock: 8,
          image: "🖤",
          attributes: { color: "Phantom Black", ram: "12GB", storage: "256GB" },
        },
        {
          id: "5",
          name: "Phantom Silver",
          price: 899,
          stock: 6,
          image: "🩶",
          attributes: {
            color: "Phantom Silver",
            ram: "12GB",
            storage: "256GB",
          },
        },
        {
          id: "6",
          name: "Phantom Violet",
          price: 899,
          stock: 4,
          image: "💜",
          attributes: {
            color: "Phantom Violet",
            ram: "12GB",
            storage: "256GB",
          },
        },
      ],
      status: "active",
      image: "📱",
    },
    {
      id: "3",
      name: "AirPods Pro",
      description: "Wireless earbuds with ANC",
      category: "Accessories",
      basePrice: 249,
      stock: 45,
      variants: [
        {
          id: "7",
          name: "White",
          price: 249,
          stock: 30,
          image: "🤍",
          attributes: { color: "White" },
        },
        {
          id: "8",
          name: "Black",
          price: 249,
          stock: 15,
          image: "🖤",
          attributes: { color: "Black" },
        },
      ],
      status: "active",
      image: "🎧",
    },
    {
      id: "4",
      name: "MagSafe Charger",
      description: "Wireless charging pad",
      category: "Accessories",
      basePrice: 39,
      stock: 0,
      variants: [
        {
          id: "9",
          name: "White",
          price: 39,
          stock: 0,
          image: "🤍",
          attributes: { color: "White" },
        },
      ],
      status: "out-of-stock",
      image: "🔌",
    },
  ]);

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    const matchesStatus =
      selectedStatus === "all" || product.status === selectedStatus;

    return matchesSearch && matchesCategory && matchesStatus;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "In Stock":
        return "bg-green-100 text-green-800";
      case "Low Stock":
        return "bg-yellow-100 text-yellow-800";
      case "Out of Stock":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Products</h1>
          <p className="text-gray-600">Manage your product catalog</p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/products/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">➕</span>
            Add Product
          </Link>
        </div>
      </div>

      {/* Filters and search */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
          {/* Search */}
          <div className="md:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Products
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>

          {/* Category filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Category
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </option>
              ))}
            </select>
          </div>

          {/* Status filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stock Status
            </label>
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>
                  {status === "all" ? "All Status" : status}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* View mode toggle */}
        <div className="flex items-center justify-between">
          <div className="text-sm text-gray-600">
            Showing {filteredProducts.length} of {products.length} products
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">View:</span>
            <button
              onClick={() => setViewMode("grid")}
              className={`p-2 rounded ${viewMode === "grid" ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              ⊞
            </button>
            <button
              onClick={() => setViewMode("list")}
              className={`p-2 rounded ${viewMode === "list" ? "bg-blue-100 text-blue-600" : "text-gray-500 hover:text-gray-700"}`}
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Products grid/list */}
      {viewMode === "grid" ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-lg shadow hover:shadow-md transition-shadow"
            >
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-4xl">{product.image}</div>
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}
                  >
                    {product.status}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  {product.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Base Price:</span>
                    <span className="font-medium">${product.basePrice}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Total Stock:</span>
                    <span className="font-medium">{product.stock}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Variants:</span>
                    <span className="font-medium">
                      {product.variants.length}
                    </span>
                  </div>
                  <div className="text-xs text-gray-500 mt-2">
                    {product.variants.slice(0, 2).map((variant) => (
                      <div
                        key={variant.id}
                        className="flex justify-between items-center mb-1"
                      >
                        <div className="flex items-center space-x-2">
                          {variant.image && (
                            <span className="text-sm">{variant.image}</span>
                          )}
                          <span className="truncate">{variant.name}</span>
                        </div>
                        <span className="font-medium">${variant.price}</span>
                      </div>
                    ))}
                    {product.variants.length > 2 && (
                      <div className="text-gray-400 text-center mt-1">
                        +{product.variants.length - 2} more variants
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex space-x-2">
                  <Link
                    to={`/products/${product.id}`}
                    className="flex-1 px-3 py-2 text-center text-sm font-medium text-blue-600 bg-blue-50 rounded hover:bg-blue-100 transition-colors"
                  >
                    View
                  </Link>
                  <Link
                    to={`/products/${product.id}/edit`}
                    className="flex-1 px-3 py-2 text-center text-sm font-medium text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition-colors"
                  >
                    Edit
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-lg shadow overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Product
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Category
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Base Price
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Total Stock
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Variants
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="text-2xl mr-4">{product.image}</div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {product.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {product.description}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    ${product.basePrice}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.stock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="space-y-1">
                      <div>{product.variants.length} variants</div>
                      <div className="text-xs text-gray-500">
                        {product.variants.slice(0, 2).map((variant, index) => (
                          <div key={variant.id}>
                            {variant.name} (${variant.price})
                          </div>
                        ))}
                        {product.variants.length > 2 && (
                          <div className="text-gray-400">
                            +{product.variants.length - 2} more
                          </div>
                        )}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}
                    >
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                    <Link
                      to={`/products/${product.id}`}
                      className="text-blue-600 hover:text-blue-900"
                    >
                      View
                    </Link>
                    <Link
                      to={`/products/${product.id}/edit`}
                      className="text-gray-600 hover:text-gray-900"
                    >
                      Edit
                    </Link>
                    <button className="text-red-600 hover:text-red-900">
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredProducts.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-4xl mb-4">📱</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No products found
          </h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search criteria or add a new product.
          </p>
          <Link
            to="/products/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">➕</span>
            Add Your First Product
          </Link>
        </div>
      )}
    </div>
  );
}
