import { Link } from "react-router";
import { useState } from "react";

export default function VariantsIndex() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("all");
  const [selectedStatus, setSelectedStatus] = useState("all");

  const products = [
    "all",
    "iPhone 15 Pro Max",
    "Samsung Galaxy S24",
    "AirPods Pro",
    "MagSafe Case",
  ];
  const statuses = ["all", "In Stock", "Low Stock", "Out of Stock"];

  const variants = [
    {
      id: 1,
      name: "Natural Titanium - 256GB",
      product: "iPhone 15 Pro Max",
      sku: "IP15PM-NT-256",
      price: 1199,
      stock: 15,
      status: "In Stock",
      attributes: ["Color: Natural Titanium", "Storage: 256GB"],
      image: "📱",
    },
    {
      id: 2,
      name: "Blue Titanium - 256GB",
      product: "iPhone 15 Pro Max",
      sku: "IP15PM-BT-256",
      price: 1199,
      stock: 12,
      status: "In Stock",
      attributes: ["Color: Blue Titanium", "Storage: 256GB"],
      image: "📱",
    },
    {
      id: 3,
      name: "White Titanium - 512GB",
      product: "iPhone 15 Pro Max",
      sku: "IP15PM-WT-512",
      price: 1399,
      stock: 5,
      status: "Low Stock",
      attributes: ["Color: White Titanium", "Storage: 512GB"],
      image: "📱",
    },
    {
      id: 4,
      name: "Phantom Black - 256GB",
      product: "Samsung Galaxy S24",
      sku: "SGS24-PB-256",
      price: 899,
      stock: 20,
      status: "In Stock",
      attributes: ["Color: Phantom Black", "Storage: 256GB"],
      image: "📱",
    },
    {
      id: 5,
      name: "White - USB-C",
      product: "AirPods Pro",
      sku: "APP3-W-USBC",
      price: 249,
      stock: 0,
      status: "Out of Stock",
      attributes: ["Color: White", "Connector: USB-C"],
      image: "🎧",
    },
    {
      id: 6,
      name: "Black Leather - iPhone 15 Pro",
      product: "MagSafe Case",
      sku: "MSC-BL-IP15P",
      price: 59,
      stock: 8,
      status: "Low Stock",
      attributes: [
        "Color: Black",
        "Material: Leather",
        "Compatibility: iPhone 15 Pro",
      ],
      image: "📱",
    },
  ];

  const filteredVariants = variants.filter((variant) => {
    const matchesSearch =
      variant.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      variant.sku.toLowerCase().includes(searchTerm.toLowerCase()) ||
      variant.product.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesProduct =
      selectedProduct === "all" || variant.product === selectedProduct;
    const matchesStatus =
      selectedStatus === "all" || variant.status === selectedStatus;

    return matchesSearch && matchesProduct && matchesStatus;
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
          <h1 className="text-2xl font-bold text-gray-900">Product Variants</h1>
          <p className="text-gray-600">
            Manage product variations and configurations
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <Link
            to="/variants/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">🔀</span>
            Add Variant
          </Link>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">🔀</div>
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Variants
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {variants.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">✅</div>
            <div>
              <p className="text-sm font-medium text-gray-600">In Stock</p>
              <p className="text-2xl font-bold text-green-600">
                {variants.filter((v) => v.status === "In Stock").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">⚠️</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Low Stock</p>
              <p className="text-2xl font-bold text-yellow-600">
                {variants.filter((v) => v.status === "Low Stock").length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">❌</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Out of Stock</p>
              <p className="text-2xl font-bold text-red-600">
                {variants.filter((v) => v.status === "Out of Stock").length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Search */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Search Variants
            </label>
            <div className="relative">
              <input
                type="text"
                placeholder="Search by name, SKU, or product..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-400">🔍</span>
              </div>
            </div>
          </div>

          {/* Product filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Product
            </label>
            <select
              value={selectedProduct}
              onChange={(e) => setSelectedProduct(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {products.map((product) => (
                <option key={product} value={product}>
                  {product === "all" ? "All Products" : product}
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

        <div className="mt-4 text-sm text-gray-600">
          Showing {filteredVariants.length} of {variants.length} variants
        </div>
      </div>

      {/* Variants table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Variant
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Product
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                SKU
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Price
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Stock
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
            {filteredVariants.map((variant) => (
              <tr key={variant.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="text-2xl mr-4">{variant.image}</div>
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {variant.name}
                      </div>
                      <div className="text-sm text-gray-500">
                        {variant.attributes.join(" • ")}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {variant.product}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="text-sm font-mono text-gray-900">
                    {variant.sku}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  ${variant.price}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {variant.stock}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(variant.status)}`}
                  >
                    {variant.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                  <Link
                    to={`/variants/${variant.id}`}
                    className="text-blue-600 hover:text-blue-900"
                  >
                    Edit
                  </Link>
                  <button className="text-gray-600 hover:text-gray-900">
                    Duplicate
                  </button>
                  <button className="text-red-600 hover:text-red-900">
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {filteredVariants.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-4xl mb-4">🔀</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No variants found
          </h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search criteria or create a new variant.
          </p>
          <Link
            to="/variants/new"
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">🔀</span>
            Add Your First Variant
          </Link>
        </div>
      )}

      {/* Bulk actions */}
      {filteredVariants.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">
            Bulk Actions
          </h3>
          <div className="flex flex-wrap gap-3">
            <button className="px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors">
              Update Prices
            </button>
            <button className="px-4 py-2 bg-green-50 text-green-700 text-sm font-medium rounded-lg hover:bg-green-100 transition-colors">
              Adjust Stock
            </button>
            <button className="px-4 py-2 bg-yellow-50 text-yellow-700 text-sm font-medium rounded-lg hover:bg-yellow-100 transition-colors">
              Export Data
            </button>
            <button className="px-4 py-2 bg-red-50 text-red-700 text-sm font-medium rounded-lg hover:bg-red-100 transition-colors">
              Archive Selected
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
