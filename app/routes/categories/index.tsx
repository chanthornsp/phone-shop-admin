import { Link } from "react-router";
import { useState } from "react";

export default function Categories() {
  const [searchTerm, setSearchTerm] = useState("");
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState<number | null>(null);
  const [newCategory, setNewCategory] = useState({
    name: "",
    description: "",
    parent: "",
  });

  const categories = [
    {
      id: 1,
      name: "Phones",
      description: "Smartphones and mobile devices",
      productCount: 342,
      parent: null,
      subcategories: [
        { id: 11, name: "iPhones", productCount: 156 },
        { id: 12, name: "Samsung Galaxy", productCount: 98 },
        { id: 13, name: "Google Pixel", productCount: 45 },
        { id: 14, name: "OnePlus", productCount: 28 },
        { id: 15, name: "Other Brands", productCount: 15 },
      ],
      icon: "📱",
    },
    {
      id: 2,
      name: "Cases & Protection",
      description: "Phone cases, screen protectors, and protective accessories",
      productCount: 567,
      parent: null,
      subcategories: [
        { id: 21, name: "Phone Cases", productCount: 342 },
        { id: 22, name: "Screen Protectors", productCount: 156 },
        { id: 23, name: "Camera Protectors", productCount: 69 },
      ],
      icon: "🛡️",
    },
    {
      id: 3,
      name: "Charging & Power",
      description:
        "Chargers, cables, power banks, and wireless charging solutions",
      productCount: 234,
      parent: null,
      subcategories: [
        { id: 31, name: "Wall Chargers", productCount: 89 },
        { id: 32, name: "Car Chargers", productCount: 45 },
        { id: 33, name: "Power Banks", productCount: 67 },
        { id: 34, name: "Wireless Chargers", productCount: 33 },
      ],
      icon: "🔌",
    },
    {
      id: 4,
      name: "Audio & Headphones",
      description: "Headphones, earbuds, speakers, and audio accessories",
      productCount: 189,
      parent: null,
      subcategories: [
        { id: 41, name: "Wireless Earbuds", productCount: 78 },
        { id: 42, name: "Wired Headphones", productCount: 45 },
        { id: 43, name: "Bluetooth Speakers", productCount: 66 },
      ],
      icon: "🎧",
    },
    {
      id: 5,
      name: "Mounts & Stands",
      description: "Phone mounts, stands, and holders for various uses",
      productCount: 123,
      parent: null,
      subcategories: [
        { id: 51, name: "Car Mounts", productCount: 45 },
        { id: 52, name: "Desktop Stands", productCount: 34 },
        { id: 53, name: "Wall Mounts", productCount: 44 },
      ],
      icon: "📐",
    },
    {
      id: 6,
      name: "Storage & Memory",
      description: "Memory cards, USB drives, and storage solutions",
      productCount: 76,
      parent: null,
      subcategories: [
        { id: 61, name: "MicroSD Cards", productCount: 34 },
        { id: 62, name: "USB Flash Drives", productCount: 42 },
      ],
      icon: "💾",
    },
  ];

  const filteredCategories = categories.filter(
    (category) =>
      category.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      category.description.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Adding category:", newCategory);
    setNewCategory({ name: "", description: "", parent: "" });
    setShowAddForm(false);
  };

  const handleEditCategory = (id: number) => {
    setEditingCategory(id);
  };

  const handleDeleteCategory = (id: number) => {
    if (
      confirm(
        "Are you sure you want to delete this category? This action cannot be undone."
      )
    ) {
      console.log("Deleting category:", id);
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Page header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-gray-600">
            Organize your products into categories and subcategories
          </p>
        </div>
        <div className="mt-4 sm:mt-0">
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">📂</span>
            Add Category
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📂</div>
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Categories
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {categories.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📁</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Subcategories</p>
              <p className="text-2xl font-bold text-gray-900">
                {categories.reduce(
                  (sum, cat) => sum + cat.subcategories.length,
                  0
                )}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">📦</div>
            <div>
              <p className="text-sm font-medium text-gray-600">
                Total Products
              </p>
              <p className="text-2xl font-bold text-gray-900">
                {categories.reduce((sum, cat) => sum + cat.productCount, 0)}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center">
            <div className="text-2xl mr-3">⭐</div>
            <div>
              <p className="text-sm font-medium text-gray-600">Most Popular</p>
              <p className="text-lg font-bold text-gray-900">
                {
                  categories.reduce((max, cat) =>
                    cat.productCount > max.productCount ? cat : max
                  ).name
                }
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="bg-white rounded-lg shadow p-6">
        <div className="relative">
          <input
            type="text"
            placeholder="Search categories..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400">🔍</span>
          </div>
        </div>
      </div>

      {/* Add Category Form */}
      {showAddForm && (
        <div className="bg-white rounded-lg shadow p-6 border-l-4 border-blue-500">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Add New Category
            </h2>
            <button
              onClick={() => setShowAddForm(false)}
              className="text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
          </div>

          <form onSubmit={handleAddCategory} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Category Name
                </label>
                <input
                  type="text"
                  value={newCategory.name}
                  onChange={(e) =>
                    setNewCategory((prev) => ({
                      ...prev,
                      name: e.target.value,
                    }))
                  }
                  placeholder="Enter category name"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Parent Category
                </label>
                <select
                  value={newCategory.parent}
                  onChange={(e) =>
                    setNewCategory((prev) => ({
                      ...prev,
                      parent: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">None (Top Level)</option>
                  {categories.map((category) => (
                    <option key={category.id} value={category.id.toString()}>
                      {category.name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea
                value={newCategory.description}
                onChange={(e) =>
                  setNewCategory((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                rows={3}
                placeholder="Describe this category"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div className="flex justify-end space-x-3">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Categories List */}
      <div className="space-y-4">
        {filteredCategories.map((category) => (
          <div key={category.id} className="bg-white rounded-lg shadow">
            {/* Main Category */}
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="text-3xl">{category.icon}</div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {category.name}
                    </h3>
                    <p className="text-sm text-gray-600">
                      {category.description}
                    </p>
                    <div className="flex items-center space-x-4 mt-2 text-sm text-gray-500">
                      <span>{category.productCount} products</span>
                      <span>•</span>
                      <span>{category.subcategories.length} subcategories</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleEditCategory(category.id)}
                    className="p-2 text-gray-500 hover:text-blue-600 hover:bg-blue-50 rounded"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => handleDeleteCategory(category.id)}
                    className="p-2 text-gray-500 hover:text-red-600 hover:bg-red-50 rounded"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            </div>

            {/* Subcategories */}
            {category.subcategories.length > 0 && (
              <div className="p-6">
                <h4 className="text-sm font-medium text-gray-700 mb-3">
                  Subcategories
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                  {category.subcategories.map((subcategory) => (
                    <div
                      key={subcategory.id}
                      className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                    >
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {subcategory.name}
                        </div>
                        <div className="text-xs text-gray-500">
                          {subcategory.productCount} products
                        </div>
                      </div>
                      <div className="flex items-center space-x-1">
                        <button className="p-1 text-gray-400 hover:text-blue-600 rounded">
                          ✏️
                        </button>
                        <button className="p-1 text-gray-400 hover:text-red-600 rounded">
                          🗑️
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button className="mt-3 text-sm text-blue-600 hover:text-blue-800 font-medium">
                  + Add Subcategory
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {filteredCategories.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-4xl mb-4">📂</div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">
            No categories found
          </h3>
          <p className="text-gray-600 mb-4">
            Try adjusting your search or create a new category.
          </p>
          <button
            onClick={() => setShowAddForm(true)}
            className="inline-flex items-center px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <span className="mr-2">📂</span>
            Add Your First Category
          </button>
        </div>
      )}

      {/* Bulk Actions */}
      <div className="bg-white rounded-lg shadow p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Category Management
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">
              Import Categories
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Upload a CSV file to bulk import categories
            </p>
            <button className="w-full px-3 py-2 bg-blue-50 text-blue-700 text-sm font-medium rounded hover:bg-blue-100 transition-colors">
              Import CSV
            </button>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">
              Export Categories
            </h4>
            <p className="text-sm text-gray-600 mb-3">
              Download category data as CSV or JSON
            </p>
            <button className="w-full px-3 py-2 bg-green-50 text-green-700 text-sm font-medium rounded hover:bg-green-100 transition-colors">
              Export Data
            </button>
          </div>

          <div className="p-4 border border-gray-200 rounded-lg">
            <h4 className="font-medium text-gray-900 mb-2">Reorganize</h4>
            <p className="text-sm text-gray-600 mb-3">
              Bulk move products between categories
            </p>
            <button className="w-full px-3 py-2 bg-purple-50 text-purple-700 text-sm font-medium rounded hover:bg-purple-100 transition-colors">
              Bulk Edit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
