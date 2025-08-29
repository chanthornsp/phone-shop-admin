import { Link, useParams } from "react-router";
import { useState } from "react";

export default function EditProduct() {
  const { id } = useParams();

  // Mock existing product data
  const [formData, setFormData] = useState({
    name: "iPhone 15 Pro Max",
    description:
      "The most advanced iPhone ever with titanium design, advanced camera system, and powerful A17 Pro chip. Available in multiple colors and storage configurations.",
    category: "Phones",
    basePrice: "1199",
    comparePrice: "1299",
    sku: "IP15PM-001",
    barcode: "1234567890123",
    trackQuantity: true,
    continueSellingOutOfStock: false,
    quantity: "45",
    weight: "0.221",
    tags: "phone, apple, premium, 5G",
    metaTitle: "iPhone 15 Pro Max - Premium Smartphone",
    metaDescription:
      "Experience the future with iPhone 15 Pro Max featuring titanium design and advanced camera system.",
    searchEngine: true,
  });

  const [variants, setVariants] = useState([
    {
      id: "1",
      name: "Natural Titanium - 256GB",
      price: "1199",
      stock: "15",
      attributes: {
        color: "Natural Titanium",
        colorHex: "#d4af37",
        ram: "8GB",
        storage: "256GB",
        material: "Titanium",
      },
      image: "💛",
      sku: "IP15PM-NT-256-8GB",
    },
    {
      id: "2",
      name: "Blue Titanium - 256GB",
      price: "1199",
      stock: "12",
      attributes: {
        color: "Titanium Blue",
        colorHex: "#3498db",
        ram: "8GB",
        storage: "256GB",
        material: "Titanium",
      },
      image: "💙",
      sku: "IP15PM-BT-256-8GB",
    },
    {
      id: "3",
      name: "White Titanium - 256GB",
      price: "1199",
      stock: "10",
      attributes: {
        color: "Titanium White",
        colorHex: "#ecf0f1",
        ram: "8GB",
        storage: "256GB",
        material: "Titanium",
      },
      image: "🤍",
      sku: "IP15PM-WT-256-8GB",
    },
    {
      id: "4",
      name: "Black Titanium - 256GB",
      price: "1199",
      stock: "8",
      attributes: {
        color: "Titanium Black",
        colorHex: "#2c3e50",
        ram: "8GB",
        storage: "256GB",
        material: "Titanium",
      },
      image: "🖤",
      sku: "IP15PM-BK-256-8GB",
    },
    {
      id: "5",
      name: "Natural Titanium - 512GB",
      price: "1399",
      stock: "5",
      attributes: {
        color: "Natural Titanium",
        colorHex: "#d4af37",
        ram: "12GB",
        storage: "512GB",
        material: "Titanium",
      },
      image: "💛",
      sku: "IP15PM-NT-512-12GB",
    },
  ]);

  const [variantAttributes] = useState({
    colors: [
      { name: "Titanium Black", hex: "#2c3e50", image: "🖤" },
      { name: "Titanium White", hex: "#ecf0f1", image: "🤍" },
      { name: "Titanium Blue", hex: "#3498db", image: "💙" },
      { name: "Titanium Gray", hex: "#95a5a6", image: "🩶" },
      { name: "Natural Titanium", hex: "#d4af37", image: "💛" },
    ],
    ramOptions: ["4GB", "6GB", "8GB", "12GB", "16GB", "24GB"],
    storageOptions: ["64GB", "128GB", "256GB", "512GB", "1TB", "2TB"],
    materials: ["Aluminum", "Titanium", "Plastic", "Glass", "Carbon Fiber"],
  });

  const [images, setImages] = useState<File[]>([]);
  const [imagePreview, setImagePreview] = useState<string[]>([
    "/api/placeholder/150/150",
    "/api/placeholder/150/150",
    "/api/placeholder/150/150",
  ]);

  const categories = [
    "Phones",
    "Cases",
    "Chargers",
    "Headphones",
    "Accessories",
    "Screen Protectors",
  ];

  const handleVariantChange = (index: number, field: string, value: string) => {
    setVariants((prev) =>
      prev.map((variant, i) => {
        if (i === index) {
          if (field.startsWith("attributes.")) {
            const attributeField = field.split(".")[1];
            return {
              ...variant,
              attributes: {
                ...variant.attributes,
                [attributeField]: value,
              },
            };
          }
          return { ...variant, [field]: value };
        }
        return variant;
      })
    );
  };

  const handleColorSelect = (index: number, colorOption: any) => {
    setVariants((prev) =>
      prev.map((variant, i) => {
        if (i === index) {
          return {
            ...variant,
            attributes: {
              ...variant.attributes,
              color: colorOption.name,
              colorHex: colorOption.hex,
            },
            image: colorOption.image,
          };
        }
        return variant;
      })
    );
  };

  const generateVariantName = (variant: any) => {
    const parts = [];
    if (variant.attributes.color) parts.push(variant.attributes.color);
    if (variant.attributes.ram) parts.push(variant.attributes.ram);
    if (variant.attributes.storage) parts.push(variant.attributes.storage);
    return parts.join(" - ");
  };

  const addVariant = () => {
    setVariants((prev) => [
      ...prev,
      {
        id: (prev.length + 1).toString(),
        name: "",
        price: formData.basePrice || "",
        stock: "",
        attributes: {
          color: "",
          colorHex: "#000000",
          ram: "",
          storage: "",
          material: "",
        },
        image: "",
        sku: "",
      },
    ]);
  };

  const removeVariant = (index: number) => {
    if (variants.length > 1) {
      setVariants((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    setImages((prev) => [...prev, ...files]);

    // Create preview URLs
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview((prev) => [...prev, e.target?.result as string]);
      };
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
    setImagePreview((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Calculate total stock from all variants
    const totalStock = variants.reduce(
      (sum, variant) => sum + parseInt(variant.stock || "0"),
      0
    );

    const productData = {
      ...formData,
      variants: variants.map((variant, index) => ({
        ...variant,
        id: variant.id || `variant_${Date.now()}_${index}`,
        price: parseFloat(variant.price || formData.basePrice || "0"),
        stock: parseInt(variant.stock || "0"),
      })),
      stock: totalStock,
    };

    console.log("Product updated:", productData, images);
    // Handle form submission logic here
    // This would typically involve an API call to update the product
  };

  return (
    <div className="p-6">
      {/* Page header */}
      <div className="mb-6">
        <div className="flex items-center space-x-2 text-sm text-gray-500 mb-2">
          <Link to="/products" className="hover:text-gray-700">
            Products
          </Link>
          <span>›</span>
          <Link to={`/products/${id}`} className="hover:text-gray-700">
            {formData.name}
          </Link>
          <span>›</span>
          <span>Edit</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">Edit Product</h1>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Information */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Basic Information
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Product Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter product name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Describe your product"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Category
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Select category</option>
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Tags
                    </label>
                    <input
                      type="text"
                      name="tags"
                      value={formData.tags}
                      onChange={handleInputChange}
                      placeholder="phone, apple, premium (comma separated)"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Media */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Product Images
              </h2>

              <div className="space-y-4">
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                    id="image-upload"
                  />
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <div className="text-4xl text-gray-400 mb-2">📷</div>
                    <p className="text-sm text-gray-600">
                      Click to upload images or drag and drop
                    </p>
                    <p className="text-xs text-gray-500 mt-1">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  </label>
                </div>

                {imagePreview.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {imagePreview.map((preview, index) => (
                      <div key={index} className="relative group">
                        <div className="w-full h-24 bg-gray-200 rounded-lg border border-gray-200 flex items-center justify-center text-4xl">
                          📱
                        </div>
                        <button
                          type="button"
                          onClick={() => removeImage(index)}
                          className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          ✕
                        </button>
                        {index === 0 && (
                          <span className="absolute bottom-1 left-1 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                            Primary
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Pricing */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Pricing
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Base Price ($)
                  </label>
                  <input
                    type="number"
                    name="basePrice"
                    value={formData.basePrice}
                    onChange={handleInputChange}
                    step="0.01"
                    placeholder="0.00"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    This will be the default price for variants
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Compare at Price ($)
                  </label>
                  <input
                    type="number"
                    name="comparePrice"
                    value={formData.comparePrice}
                    onChange={handleInputChange}
                    step="0.01"
                    placeholder="0.00"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Show customers the original price
                  </p>
                </div>
              </div>
            </div>

            {/* Variants */}
            <div id="variants" className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">
                  Product Variants
                </h2>
                <button
                  type="button"
                  onClick={addVariant}
                  className="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
                >
                  + Add Variant
                </button>
              </div>

              <div className="space-y-6">
                {variants.map((variant, index) => (
                  <div
                    key={variant.id}
                    className="border border-gray-200 rounded-lg p-6 bg-gray-50"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <h3 className="text-sm font-medium text-gray-900">
                          Variant {index + 1}
                        </h3>
                        {variant.image && (
                          <span className="text-2xl">{variant.image}</span>
                        )}
                        {generateVariantName(variant) && (
                          <span className="text-sm text-gray-600 bg-white px-2 py-1 rounded">
                            {generateVariantName(variant)}
                          </span>
                        )}
                      </div>
                      {variants.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeVariant(index)}
                          className="text-red-600 hover:text-red-800 text-sm font-medium"
                        >
                          Remove
                        </button>
                      )}
                    </div>

                    {/* Color Selection */}
                    <div className="mb-4">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Color
                      </label>
                      <div className="grid grid-cols-5 gap-2">
                        {variantAttributes.colors.map((colorOption) => (
                          <button
                            key={colorOption.name}
                            type="button"
                            onClick={() =>
                              handleColorSelect(index, colorOption)
                            }
                            className={`p-3 border-2 rounded-lg text-center transition-all ${
                              variant.attributes.color === colorOption.name
                                ? "border-blue-500 bg-blue-50"
                                : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <div
                              className="w-8 h-8 rounded-full mx-auto mb-1 border border-gray-200"
                              style={{ backgroundColor: colorOption.hex }}
                            ></div>
                            <div className="text-xs text-gray-600">
                              {colorOption.name}
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Attributes Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          RAM
                        </label>
                        <select
                          value={variant.attributes.ram}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              "attributes.ram",
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select RAM</option>
                          {variantAttributes.ramOptions.map((ram) => (
                            <option key={ram} value={ram}>
                              {ram}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Storage
                        </label>
                        <select
                          value={variant.attributes.storage}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              "attributes.storage",
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select Storage</option>
                          {variantAttributes.storageOptions.map((storage) => (
                            <option key={storage} value={storage}>
                              {storage}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Material
                        </label>
                        <select
                          value={variant.attributes.material}
                          onChange={(e) =>
                            handleVariantChange(
                              index,
                              "attributes.material",
                              e.target.value
                            )
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                          <option value="">Select Material</option>
                          {variantAttributes.materials.map((material) => (
                            <option key={material} value={material}>
                              {material}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Stock Quantity
                        </label>
                        <input
                          type="number"
                          value={variant.stock}
                          onChange={(e) =>
                            handleVariantChange(index, "stock", e.target.value)
                          }
                          min="0"
                          placeholder="0"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>
                    </div>

                    {/* Price and SKU */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Custom Name (Optional)
                        </label>
                        <input
                          type="text"
                          value={variant.name}
                          onChange={(e) =>
                            handleVariantChange(index, "name", e.target.value)
                          }
                          placeholder={
                            generateVariantName(variant) ||
                            "Auto-generated from attributes"
                          }
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Price ($)
                        </label>
                        <input
                          type="number"
                          value={variant.price}
                          onChange={(e) =>
                            handleVariantChange(index, "price", e.target.value)
                          }
                          step="0.01"
                          placeholder={formData.basePrice || "0.00"}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          SKU
                        </label>
                        <input
                          type="text"
                          value={variant.sku}
                          onChange={(e) =>
                            handleVariantChange(index, "sku", e.target.value)
                          }
                          placeholder="Auto-generated"
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <strong>Tip:</strong> Modify existing variants or add new
                  ones. Each variant can have its own price and stock level.
                </p>
              </div>
            </div>

            {/* Inventory */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">
                Inventory
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      SKU
                    </label>
                    <input
                      type="text"
                      name="sku"
                      value={formData.sku}
                      onChange={handleInputChange}
                      placeholder="SKU-001"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Barcode
                    </label>
                    <input
                      type="text"
                      name="barcode"
                      value={formData.barcode}
                      onChange={handleInputChange}
                      placeholder="1234567890123"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="trackQuantity"
                      checked={formData.trackQuantity}
                      onChange={handleInputChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label className="ml-2 text-sm text-gray-700">
                      Track quantity
                    </label>
                  </div>

                  {formData.trackQuantity && (
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Quantity
                      </label>
                      <input
                        type="number"
                        name="quantity"
                        value={formData.quantity}
                        onChange={handleInputChange}
                        placeholder="0"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  )}

                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      name="continueSellingOutOfStock"
                      checked={formData.continueSellingOutOfStock}
                      onChange={handleInputChange}
                      className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    <label className="ml-2 text-sm text-gray-700">
                      Continue selling when out of stock
                    </label>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>💡 Dynamic Variants:</strong> Modify colors, RAM,
                storage, and materials for existing variants or create new ones.
                Names are auto-generated from attributes, but you can customize
                them. Each variant maintains its own pricing and inventory.
              </p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Product Status
              </h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                  <span className="text-sm font-medium text-green-800">
                    Active
                  </span>
                  <span className="w-3 h-3 bg-green-400 rounded-full"></span>
                </div>
                <p className="text-sm text-gray-600">
                  This product is visible to customers.
                </p>
                <button className="w-full px-3 py-2 text-sm text-gray-700 bg-gray-100 rounded hover:bg-gray-200 transition-colors">
                  Set as Draft
                </button>
              </div>
            </div>

            {/* Product Organization */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Organization
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    name="weight"
                    value={formData.weight}
                    onChange={handleInputChange}
                    step="0.01"
                    placeholder="0.00"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* SEO */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Search Engine Listing
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Page Title
                  </label>
                  <input
                    type="text"
                    name="metaTitle"
                    value={formData.metaTitle}
                    onChange={handleInputChange}
                    placeholder="Product page title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Meta Description
                  </label>
                  <textarea
                    name="metaDescription"
                    value={formData.metaDescription}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="Description for search engines"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
              </div>
            </div>

            {/* Danger Zone */}
            <div className="bg-white rounded-lg shadow p-6 border border-red-200">
              <h3 className="text-lg font-semibold text-red-900 mb-4">
                Danger Zone
              </h3>
              <div className="space-y-3">
                <button className="w-full px-3 py-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded hover:bg-red-100 transition-colors">
                  Archive Product
                </button>
                <button className="w-full px-3 py-2 text-sm text-red-700 bg-red-50 border border-red-200 rounded hover:bg-red-100 transition-colors">
                  Delete Product
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex items-center justify-between pt-6 border-t border-gray-200">
          <Link
            to={`/products/${id}`}
            className="px-6 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
          >
            Cancel
          </Link>
          <div className="flex space-x-3">
            <button
              type="button"
              className="px-6 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Save as Draft
            </button>
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Update Product
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
