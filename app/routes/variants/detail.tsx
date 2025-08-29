import { Link, useParams } from "react-router";

export default function VariantDetail() {
  const { id } = useParams();

  // Mock variant data
  const variant = {
    id: 1,
    name: "Natural Titanium - 256GB",
    parentProduct: "iPhone 15 Pro Max",
    sku: "IP15PM-NT-256",
    price: 1199,
    comparePrice: 1299,
    stock: 15,
    reservedStock: 3,
    availableStock: 12,
    weight: "0.221",
    barcode: "1234567890456",
    status: "Active",
    attributes: [
      { name: "Color", value: "Natural Titanium" },
      { name: "Storage", value: "256GB" },
      { name: "Model", value: "iPhone 15 Pro Max" },
    ],
    images: ["📱", "📱", "📱"],
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
    supplier: "Apple Inc.",
    location: "A1-B2-C3",
    unitCost: 950,
    totalValue: 14250,
    lastRestocked: "2024-01-15",
    reorderPoint: 10,
    maxStock: 50,
  };

  const relatedVariants = [
    {
      id: 2,
      name: "Blue Titanium - 256GB",
      sku: "IP15PM-BT-256",
      price: 1199,
      stock: 12,
    },
    {
      id: 3,
      name: "White Titanium - 256GB",
      sku: "IP15PM-WT-256",
      price: 1199,
      stock: 10,
    },
    {
      id: 4,
      name: "Black Titanium - 256GB",
      sku: "IP15PM-BK-256",
      price: 1199,
      stock: 8,
    },
    {
      id: 5,
      name: "Natural Titanium - 512GB",
      sku: "IP15PM-NT-512",
      price: 1399,
      stock: 6,
    },
  ];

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

  const getStockStatusColor = (stock: number, reorderPoint: number) => {
    if (stock === 0) return "bg-red-100 text-red-800";
    if (stock <= reorderPoint) return "bg-yellow-100 text-yellow-800";
    return "bg-green-100 text-green-800";
  };

  const getStockStatus = (stock: number, reorderPoint: number) => {
    if (stock === 0) return "Out of Stock";
    if (stock <= reorderPoint) return "Low Stock";
    return "In Stock";
  };

  const stockPercentage = (variant.stock / variant.maxStock) * 100;

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Breadcrumb */}
      <div className="flex items-center space-x-2 text-sm text-gray-500 mb-6">
        <Link to="/variants" className="hover:text-gray-700">
          Variants
        </Link>
        <span>›</span>
        <Link
          to={`/products/${variant.parentProduct}`}
          className="hover:text-gray-700"
        >
          {variant.parentProduct}
        </Link>
        <span>›</span>
        <span>{variant.name}</span>
      </div>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{variant.name}</h1>
          <p className="text-gray-600">Variant of {variant.parentProduct}</p>
        </div>
        <div className="mt-4 sm:mt-0 flex space-x-3">
          <button className="px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors">
            Edit Variant
          </button>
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
              Variant Images
            </h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
              {variant.images.map((image, index) => (
                <div
                  key={index}
                  className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center text-4xl"
                >
                  {image}
                </div>
              ))}
              <button className="aspect-square border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 hover:border-blue-500 hover:text-blue-500 transition-colors">
                <span className="text-2xl">➕</span>
              </button>
            </div>
          </div>

          {/* Variant Information */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Variant Details
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Parent Product
                  </label>
                  <Link
                    to={`/products/${variant.parentProduct}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {variant.parentProduct}
                  </Link>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Variant Name
                  </label>
                  <p className="text-gray-900">{variant.name}</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Attributes
                </label>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  {variant.attributes.map((attribute, index) => (
                    <div key={index} className="p-3 bg-gray-50 rounded-lg">
                      <div className="text-sm font-medium text-gray-900">
                        {attribute.name}
                      </div>
                      <div className="text-sm text-gray-600">
                        {attribute.value}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Inventory Details */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Inventory Information
            </h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Current Stock
                  </label>
                  <p className="text-2xl font-bold text-gray-900">
                    {variant.stock}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Available
                  </label>
                  <p className="text-2xl font-bold text-green-600">
                    {variant.availableStock}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Reserved
                  </label>
                  <p className="text-2xl font-bold text-yellow-600">
                    {variant.reservedStock}
                  </p>
                </div>
              </div>

              {/* Stock level bar */}
              <div>
                <div className="flex justify-between text-sm text-gray-600 mb-1">
                  <span>Stock Level</span>
                  <span>
                    {variant.stock}/{variant.maxStock}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div
                    className={`h-3 rounded-full ${
                      stockPercentage <= 20
                        ? "bg-red-500"
                        : stockPercentage <= 40
                          ? "bg-yellow-500"
                          : "bg-green-500"
                    }`}
                    style={{ width: `${Math.min(stockPercentage, 100)}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Reorder at: {variant.reorderPoint}</span>
                  <span>{stockPercentage.toFixed(1)}% of capacity</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <p className="text-gray-900 font-mono">{variant.location}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Last Restocked
                  </label>
                  <p className="text-gray-900">{variant.lastRestocked}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Related Variants */}
          <div className="bg-white rounded-lg shadow p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">
              Related Variants
            </h2>
            <div className="space-y-3">
              {relatedVariants.map((relatedVariant) => (
                <Link
                  key={relatedVariant.id}
                  to={`/variants/${relatedVariant.id}`}
                  className="flex items-center justify-between p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div>
                    <div className="text-sm font-medium text-gray-900">
                      {relatedVariant.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {relatedVariant.sku}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium text-gray-900">
                      ${relatedVariant.price}
                    </div>
                    <div className="text-sm text-gray-500">
                      Stock: {relatedVariant.stock}
                    </div>
                  </div>
                </Link>
              ))}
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
                <span className="text-sm text-gray-600">Variant Status</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(variant.status)}`}
                >
                  {variant.status}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Stock Status</span>
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStockStatusColor(variant.stock, variant.reorderPoint)}`}
                >
                  {getStockStatus(variant.stock, variant.reorderPoint)}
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
                <span className="text-sm text-gray-600">Selling Price</span>
                <span className="text-lg font-semibold text-gray-900">
                  ${variant.price}
                </span>
              </div>
              {variant.comparePrice && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Compare Price</span>
                  <span className="text-sm text-gray-500 line-through">
                    ${variant.comparePrice}
                  </span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Unit Cost</span>
                <span className="text-sm text-gray-900">
                  ${variant.unitCost}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Margin</span>
                <span className="text-sm text-green-600">
                  {(
                    ((variant.price - variant.unitCost) / variant.price) *
                    100
                  ).toFixed(1)}
                  %
                </span>
              </div>
              <div className="flex items-center justify-between border-t pt-3">
                <span className="text-sm font-medium text-gray-900">
                  Total Value
                </span>
                <span className="text-lg font-semibold text-gray-900">
                  ${variant.totalValue.toLocaleString()}
                </span>
              </div>
            </div>
          </div>

          {/* Technical Details */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Technical Details
            </h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">SKU</span>
                <span className="text-sm font-mono text-gray-900">
                  {variant.sku}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Barcode</span>
                <span className="text-sm font-mono text-gray-900">
                  {variant.barcode}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Weight</span>
                <span className="text-sm text-gray-900">
                  {variant.weight} kg
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Supplier</span>
                <span className="text-sm text-gray-900">
                  {variant.supplier}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Created</span>
                <span className="text-sm text-gray-900">
                  {variant.createdAt}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Last Updated</span>
                <span className="text-sm text-gray-900">
                  {variant.updatedAt}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Quick Actions
            </h3>
            <div className="space-y-3">
              <button className="w-full px-4 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded-lg hover:bg-blue-100 transition-colors">
                Adjust Stock Level
              </button>
              <button className="w-full px-4 py-2 bg-green-50 text-green-700 text-sm font-medium rounded-lg hover:bg-green-100 transition-colors">
                Create Purchase Order
              </button>
              <button className="w-full px-4 py-2 bg-yellow-50 text-yellow-700 text-sm font-medium rounded-lg hover:bg-yellow-100 transition-colors">
                Update Price
              </button>
              <button className="w-full px-4 py-2 bg-gray-50 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-100 transition-colors">
                Generate Barcode
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
