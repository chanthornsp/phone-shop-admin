import { Link, useParams } from "react-router";

export default function ProductDetail() {
  const { id } = useParams();

  // Mock product data
  const product = {
    id: 1,
    name: "iPhone 15 Pro Max",
    description:
      "The most advanced iPhone ever with titanium design, advanced camera system, and powerful A17 Pro chip. Available in multiple colors and storage configurations.",
    category: "Phones",
    basePrice: 1199,
    comparePrice: 1299,
    sku: "IP15PM-001",
    barcode: "1234567890123",
    stock: 45,
    status: "Active",
    weight: "0.221",
    tags: ["phone", "apple", "premium", "5G"],
    images: ["📱", "📱", "📱"],
    variants: [
      {
        id: "1",
        name: "Natural Titanium - 256GB",
        price: 1199,
        stock: 15,
      },
      {
        id: "2",
        name: "Blue Titanium - 256GB",
        price: 1199,
        stock: 12,
      },
      {
        id: "3",
        name: "White Titanium - 256GB",
        price: 1199,
        stock: 10,
      },
      {
        id: "4",
        name: "Black Titanium - 256GB",
        price: 1199,
        stock: 8,
      },
      {
        id: "5",
        name: "Natural Titanium - 512GB",
        price: 1399,
        stock: 5,
      },
    ],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    metaTitle: "iPhone 15 Pro Max - Premium Smartphone",
    metaDescription:
      "Experience the future with iPhone 15 Pro Max featuring titanium design and advanced camera system.",
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-800";
      case "Draft":
        return "bg-yellow-100 text-yellow-800";
      case "Archived":
        return "bg-gray-100 text-gray-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getVariantStatusColor = (stock: number) => {
    if (stock === 0) return "bg-red-100 text-red-800";
    if (stock <= 5) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  const getVariantStatus = (stock: number) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= 5) return "Low Stock";
    return "In Stock";
  };

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
        <Link to="/products" className="hover:text-gray-700">
          Products
        </Link>
        <span>›</span>
        <span>{product.name}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{product.name}</h1>
          <p className="text-gray-600">Product ID: {product.id}</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <Link
            to={`/products/${id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            Edit Product
          </Link>
          <button className="px-4 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
            Duplicate
          </button>
          <button className="px-4 py-2 border border-red-300 text-red-700 text-sm font-medium rounded-lg hover:bg-red-50 transition-colors">
            Archive
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Images */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Product Images
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {product.images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-4xl"
                >
                  {image}
                </div>
              ))}
            </div>
          </div>

          {/* Product Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Product Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <p className="text-gray-900">{product.description}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <p className="text-gray-900">{product.category}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Weight
                  </label>
                  <p className="text-gray-900">{product.weight} kg</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-blue-100 text-blue-800"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Variants */}
          <div className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-gray-900">
                Product Variants
              </h2>
              <Link
                to={`/products/${id}/edit#variants`}
                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
              >
                + Add Variant
              </Link>
            </div>

            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Variant Name
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Stock
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {product.variants.map((variant) => (
                    <tr key={variant.id} className="hover:bg-gray-50">
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {variant.name}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${variant.price}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {variant.stock}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getVariantStatusColor(variant.stock)}`}
                        >
                          {getVariantStatus(variant.stock)}
                        </span>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium space-x-2">
                        <button className="text-blue-600 hover:text-blue-900">
                          Edit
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
          </div>

          {/* SEO Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              SEO Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Title
                </label>
                <p className="text-gray-900">{product.metaTitle}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Meta Description
                </label>
                <p className="text-gray-900">{product.metaDescription}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Status</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Current Status</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(product.status)}`}
                >
                  {product.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Total Stock</span>
                <span className="text-sm font-medium text-gray-900">
                  {product.stock}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Variants</span>
                <span className="text-sm font-medium text-gray-900">
                  {product.variants.length}
                </span>
              </div>
            </div>
          </div>

          {/* Pricing */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Pricing
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Base Price</span>
                <span className="text-lg font-semibold text-gray-900">
                  ${product.basePrice}
                </span>
              </div>
              {product.comparePrice && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Compare Price</span>
                  <span className="text-sm text-gray-500 line-through">
                    ${product.comparePrice}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Price Range</span>
                <span className="text-sm text-gray-900">
                  ${Math.min(...product.variants.map((v) => v.price))} - $
                  {Math.max(...product.variants.map((v) => v.price))}
                </span>
              </div>
            </div>
          </div>

          {/* Inventory Details */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Inventory
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">SKU</span>
                <span className="text-sm font-mono text-gray-900">
                  {product.sku}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Barcode</span>
                <span className="text-sm font-mono text-gray-900">
                  {product.barcode}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Created</span>
                <span className="text-sm text-gray-900">
                  {product.createdAt}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Last Updated</span>
                <span className="text-sm text-gray-900">
                  {product.updatedAt}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Stats
            </h3>
            <div className="space-y-3">
              <div className="text-center p-3 bg-green-50 rounded-lg">
                <div className="text-2xl font-bold text-green-600">
                  {product.variants.filter((v) => v.stock > 5).length}
                </div>
                <div className="text-sm text-green-800">Variants in Stock</div>
              </div>
              <div className="text-center p-3 bg-yellow-50 rounded-lg">
                <div className="text-2xl font-bold text-yellow-600">
                  {
                    product.variants.filter((v) => v.stock <= 5 && v.stock > 0)
                      .length
                  }
                </div>
                <div className="text-sm text-yellow-800">
                  Low Stock Variants
                </div>
              </div>
              <div className="text-center p-3 bg-red-50 rounded-lg">
                <div className="text-2xl font-bold text-red-600">
                  {product.variants.filter((v) => v.stock === 0).length}
                </div>
                <div className="text-sm text-red-800">
                  Out of Stock Variants
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
