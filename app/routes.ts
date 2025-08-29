import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("routes/layout.tsx", [
    index("routes/dashboard.tsx"),
    route("products", "routes/products/index.tsx"),
    route("products/new", "routes/products/new.tsx"),
    route("products/:id", "routes/products/detail.tsx"),
    route("products/:id/edit", "routes/products/edit.tsx"),
    route("categories", "routes/categories/index.tsx"),
    route("inventory", "routes/inventory/index.tsx"),
    route("variants", "routes/variants/index.tsx"),
    route("variants/new", "routes/variants/new.tsx"),
    route("variants/:id", "routes/variants/detail.tsx"),
  ]),
] satisfies RouteConfig;
