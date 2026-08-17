import { createRootRoute, HeadContent, Scripts, Link, createFileRoute, lazyRouteComponent, redirect, notFound, createRouter } from "@tanstack/react-router";
import { jsx, jsxs } from "react/jsx-runtime";
import { ChefHat, LayoutDashboard, ShoppingCart, User } from "lucide-react";
import { useState, useEffect, createContext, useContext } from "react";
import { g as getCurrentUser, l as logoutUser, c as createSsrRpc } from "./auth.functions-rSuIAlow.js";
import { c as createServerFn } from "../server.js";
const AuthContext = createContext(null);
function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);
  const refresh = async () => {
    const u = await getCurrentUser();
    setUser(u);
  };
  useEffect(() => {
    refresh().finally(() => setReady(true));
  }, []);
  const logout = async () => {
    await logoutUser();
    setUser(null);
  };
  return /* @__PURE__ */ jsx(AuthContext.Provider, { value: { user, ready, refresh, logout }, children });
}
function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
const CartContext = createContext(null);
const STORAGE_KEY = "cloudcraves_cart";
function loadInitial() {
  if (typeof window === "undefined") return { restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] };
    return JSON.parse(raw);
  } catch {
    return { restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] };
  }
}
function CartProvider({ children }) {
  const [state, setState] = useState({ restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] });
  useEffect(() => {
    setState(loadInitial());
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    }
  }, [state]);
  const addItem = (restaurant, item) => {
    setState((prev) => {
      const sameRestaurant = prev.restaurantId === null || prev.restaurantId === restaurant.id;
      const base = sameRestaurant ? prev.items : [];
      const existing = base.find((i) => i.menuItemId === item.menuItemId);
      const items = existing ? base.map((i) => i.menuItemId === item.menuItemId ? { ...i, quantity: i.quantity + 1 } : i) : [...base, { ...item, quantity: 1 }];
      return { restaurantId: restaurant.id, restaurantName: restaurant.name, restaurantSlug: restaurant.slug, items };
    });
  };
  const removeItem = (menuItemId) => {
    setState((prev) => {
      const items = prev.items.filter((i) => i.menuItemId !== menuItemId);
      return { ...prev, items, ...items.length === 0 ? { restaurantId: null, restaurantName: null, restaurantSlug: null } : {} };
    });
  };
  const updateQuantity = (menuItemId, quantity) => {
    if (quantity <= 0) return removeItem(menuItemId);
    setState((prev) => ({ ...prev, items: prev.items.map((i) => i.menuItemId === menuItemId ? { ...i, quantity } : i) }));
  };
  const clearCart = () => setState({ restaurantId: null, restaurantName: null, restaurantSlug: null, items: [] });
  const subtotal = state.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const itemCount = state.items.reduce((sum, i) => sum + i.quantity, 0);
  return /* @__PURE__ */ jsx(CartContext.Provider, { value: { ...state, addItem, removeItem, updateQuantity, clearCart, subtotal, itemCount }, children });
}
function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
const ensureSeedData = createServerFn({
  method: "GET"
}).handler(createSsrRpc("ed1710d6556a6e1472c6f4233a19d85841eafc9d6899d2967811be317ed2fdf6"));
const Route$g = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "CloudCraves — Cloud Kitchen Ordering Platform" }
    ]
  }),
  loader: async () => {
    await ensureSeedData();
    return null;
  },
  shellComponent: RootDocument
});
function RootDocument({ children }) {
  return /* @__PURE__ */ jsxs("html", { lang: "en", children: [
    /* @__PURE__ */ jsx("head", { children: /* @__PURE__ */ jsx(HeadContent, {}) }),
    /* @__PURE__ */ jsxs("body", { className: "min-h-screen bg-stone-50 text-stone-900", children: [
      /* @__PURE__ */ jsx(AuthProvider, { children: /* @__PURE__ */ jsxs(CartProvider, { children: [
        /* @__PURE__ */ jsx(SiteHeader, {}),
        children,
        /* @__PURE__ */ jsx(SiteFooter, {})
      ] }) }),
      /* @__PURE__ */ jsx(Scripts, {})
    ] })
  ] });
}
function SiteHeader() {
  const { user } = useAuth();
  const { itemCount } = useCart();
  return /* @__PURE__ */ jsx("header", { className: "sticky top-0 z-40 border-b border-stone-200 bg-white/90 backdrop-blur", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6", children: [
    /* @__PURE__ */ jsxs(Link, { to: "/", className: "flex items-center gap-2 font-bold text-orange-600", children: [
      /* @__PURE__ */ jsx(ChefHat, { size: 26 }),
      /* @__PURE__ */ jsx("span", { className: "text-lg tracking-tight", children: "CloudCraves" })
    ] }),
    /* @__PURE__ */ jsxs("nav", { className: "flex items-center gap-2 sm:gap-4", children: [
      user?.role === "admin" && /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/admin",
          className: "hidden items-center gap-1 rounded-full border border-orange-200 px-3 py-1.5 text-sm font-medium text-orange-700 hover:bg-orange-50 sm:flex",
          children: [
            /* @__PURE__ */ jsx(LayoutDashboard, { size: 16 }),
            "Admin Portal"
          ]
        }
      ),
      /* @__PURE__ */ jsx(Link, { to: "/orders", className: "hidden text-sm font-medium text-stone-600 hover:text-orange-600 sm:block", children: "Orders" }),
      /* @__PURE__ */ jsxs(Link, { to: "/cart", className: "relative rounded-full p-2 text-stone-600 hover:bg-orange-50 hover:text-orange-600", children: [
        /* @__PURE__ */ jsx(ShoppingCart, { size: 22 }),
        itemCount > 0 && /* @__PURE__ */ jsx("span", { className: "absolute -right-0.5 -top-0.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-600 text-[11px] font-bold text-white", children: itemCount })
      ] }),
      user ? /* @__PURE__ */ jsxs(
        Link,
        {
          to: "/profile",
          className: "flex items-center gap-1.5 rounded-full bg-stone-100 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-200",
          children: [
            /* @__PURE__ */ jsx(User, { size: 16 }),
            /* @__PURE__ */ jsx("span", { className: "hidden sm:inline", children: user.name.split(" ")[0] })
          ]
        }
      ) : /* @__PURE__ */ jsx(Link, { to: "/login", className: "rounded-full bg-orange-600 px-4 py-1.5 text-sm font-semibold text-white hover:bg-orange-700", children: "Sign in" })
    ] })
  ] }) });
}
function SiteFooter() {
  return /* @__PURE__ */ jsx("footer", { className: "mt-16 border-t border-stone-200 bg-white py-8", children: /* @__PURE__ */ jsxs("div", { className: "mx-auto max-w-6xl px-4 text-center text-sm text-stone-500 sm:px-6", children: [
    /* @__PURE__ */ jsx("p", { className: "font-semibold text-stone-700", children: "CloudCraves" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1", children: "Cloud Kitchen & Local Restaurant Ordering Platform" }),
    /* @__PURE__ */ jsx("p", { className: "mt-3 text-xs text-stone-400", children: "Demo admin login: admin@cloudcraves.com / admin123" })
  ] }) });
}
const $$splitComponentImporter$f = () => import("./register-fAstO4WM.js");
const Route$f = createFileRoute("/register")({
  component: lazyRouteComponent($$splitComponentImporter$f, "component")
});
const getAddresses = createServerFn({
  method: "GET"
}).handler(createSsrRpc("fcdf81214beb908aebbde527a65e83ca861a06bb8114789bb34a77a2ff9651b0"));
const addAddress = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("c5cd2902022cd137129c5112fc4f5ff6eaab042ba4a5efdbfa8d81d7ea229a74"));
const deleteAddress = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("63cd7f93d6ea0324968cf0b89679a53826b4b1b7603dd0cfd8e6a9fd69a59e3d"));
const $$splitComponentImporter$e = () => import("./profile-pYlSC38a.js");
const Route$e = createFileRoute("/profile")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({
      to: "/login"
    });
    return {
      profileUser: user
    };
  },
  loader: async () => ({
    addresses: await getAddresses()
  }),
  component: lazyRouteComponent($$splitComponentImporter$e, "component")
});
const $$splitComponentImporter$d = () => import("./login-DqVII_Za.js");
const Route$d = createFileRoute("/login")({
  component: lazyRouteComponent($$splitComponentImporter$d, "component")
});
const $$splitComponentImporter$c = () => import("./checkout-DTeace9g.js");
const Route$c = createFileRoute("/checkout")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({
      to: "/login"
    });
  },
  loader: async () => {
    const addresses = await getAddresses();
    return {
      addresses
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$c, "component")
});
const $$splitComponentImporter$b = () => import("./cart-CSAXSu3f.js");
const Route$b = createFileRoute("/cart")({
  component: lazyRouteComponent($$splitComponentImporter$b, "component")
});
const $$splitComponentImporter$a = () => import("./route-bE4YO-8T.js");
const Route$a = createFileRoute("/admin")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({
      to: "/login"
    });
    if (user.role !== "admin") throw redirect({
      to: "/"
    });
    return {
      adminUser: user
    };
  },
  component: lazyRouteComponent($$splitComponentImporter$a, "component")
});
const getRestaurants = createServerFn({
  method: "GET"
}).handler(createSsrRpc("cc6d120aaf60b95ff1835f193c1934931551089c8815d70470fb9dc457da9734"));
const getRestaurantBySlug = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("af1dda91aec35f74d5beb66245ef7df6abc61e7c5ce1d63e00ff39842a5ab00f"));
createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("1c6e2104782cf78643dd1d1aeae103b8bc972321e84ea3797de29c643112bd3c"));
const adminGetRestaurants = createServerFn({
  method: "GET"
}).handler(createSsrRpc("dfa1d937851349cd565fae734ef017db5193cf007497b9268b89c1b21024df45"));
const adminCreateRestaurant = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("5b126b6e10ac26fdff3ffa7387be9e0173597db8d75aa0b9965fd7faa7b7c0ac"));
const adminGetCategories = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("bde90a7c8d7049e4c6d41601b449db1f00df1980d406ab8c28c7a856c867c845"));
const adminCreateCategory = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("07bc9bf4e2171780413e1c532a0594eba174de7fc6e925225ead6164256118e4"));
const adminUpdateCategory = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("1504f574fcc4b9d77a110e9b84dd6e3c08397cfdd3dc1bf93f34415aafbe58c4"));
const adminDeleteCategory = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("9e527648f15a9a2b0f754de3b16d0240639a0109e8469eeadad42dd48f5b0775"));
const adminGetMenuItems = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("af49c06c583266a5fec4153d586d147b8a5ac5a61f8ec73cd71d16671c728001"));
const adminCreateMenuItem = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("07de480b247998391375267b5d6210154e39abac576bab53e1668fd38a084e94"));
const adminUpdateMenuItem = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("ff5193f5323bcece48b445f6892ecf9f1f4fe8ec4f26dff28116f604db153b10"));
const adminDeleteMenuItem = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("13a5bce45d33072192ea02944c0ffa1eca4275d18d9964d7d0aeab5d42640af4"));
function Skeleton({ className = "" }) {
  return /* @__PURE__ */ jsx("div", { className: `animate-pulse rounded-md bg-orange-100/70 ${className}` });
}
function RestaurantCardSkeleton() {
  return /* @__PURE__ */ jsxs("div", { className: "overflow-hidden rounded-2xl border border-stone-200 bg-white", children: [
    /* @__PURE__ */ jsx(Skeleton, { className: "h-40 w-full rounded-none" }),
    /* @__PURE__ */ jsxs("div", { className: "space-y-2 p-4", children: [
      /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-2/3" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-3 w-1/2" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-3 w-1/3" })
    ] })
  ] });
}
function FoodCardSkeleton() {
  return /* @__PURE__ */ jsxs("div", { className: "flex gap-4 rounded-xl border border-stone-200 bg-white p-4", children: [
    /* @__PURE__ */ jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-1/2" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-3 w-full" }),
      /* @__PURE__ */ jsx(Skeleton, { className: "h-3 w-16" })
    ] }),
    /* @__PURE__ */ jsx(Skeleton, { className: "h-20 w-20 shrink-0 rounded-lg" })
  ] });
}
function TableRowSkeleton({ cols = 4 }) {
  return /* @__PURE__ */ jsx("tr", { children: Array.from({ length: cols }).map((_, i) => /* @__PURE__ */ jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsx(Skeleton, { className: "h-4 w-full" }) }, i)) });
}
function LineSkeleton({ className = "h-4 w-full" }) {
  return /* @__PURE__ */ jsx(Skeleton, { className });
}
const $$splitComponentImporter$9 = () => import("./index-ThJHEca-.js");
const Route$9 = createFileRoute("/")({
  loader: async () => {
    const restaurants = await getRestaurants();
    return {
      restaurants
    };
  },
  pendingComponent: HomePending,
  component: lazyRouteComponent($$splitComponentImporter$9, "component")
});
function HomePending() {
  return /* @__PURE__ */ jsx("main", { className: "mx-auto max-w-6xl px-4 py-10 sm:px-6", children: /* @__PURE__ */ jsx("div", { className: "grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3", children: Array.from({
    length: 6
  }).map((_, i) => /* @__PURE__ */ jsx(RestaurantCardSkeleton, {}, i)) }) });
}
const placeOrder = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("24a745cad18405ad2aa412a69c6c944c22b431df568a95429c2ccbbb9bde31e1"));
const getMyOrders = createServerFn({
  method: "GET"
}).handler(createSsrRpc("cd133c96fe8d9e16e913dd5ca2af3ac4ac6c134298e8462467b1d1c130d72551"));
const getOrderDetails = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("c2ffc0d9b5b363c9f253a92c85100c7c63d8966272fa84a0381d7b74747e510a"));
createServerFn({
  method: "GET"
}).handler(createSsrRpc("22ae7cb3495ac218068cc64b66daf620768a7200bbfaf237eee1669c80b7d48b"));
const adminGetOrders = createServerFn({
  method: "GET"
}).handler(createSsrRpc("fd00b0c9c6f45f2a075f00d407b6550440466beda1a5e9ca2fdabcf704402235"));
const adminGetOrderDetails = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("6b3e3e1955558c6f12b9077dffbc339480543aa32bd2a0ae5d5ee926297ff170"));
const adminUpdateOrderStatus = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("5315ddced431f87206d7335da78109dc09fe981ca4013662540aae62d4b3f238"));
const adminGetDashboard = createServerFn({
  method: "GET"
}).handler(createSsrRpc("ecbdbd6d807c78997481d0204c51e279741739f23cd6b586b1d0d52262f3685d"));
const adminGetCustomers = createServerFn({
  method: "GET"
}).handler(createSsrRpc("291bd4c6033a3312e5a83bcc11045a1a4bb6505d7390e62a7da13572931ca45d"));
const $$splitComponentImporter$8 = () => import("./index-SJs0OnAU.js");
const Route$8 = createFileRoute("/orders/")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({
      to: "/login"
    });
  },
  loader: async () => ({
    orders: await getMyOrders()
  }),
  pendingComponent: () => /* @__PURE__ */ jsx("main", { className: "mx-auto max-w-3xl px-4 py-8 sm:px-6", children: /* @__PURE__ */ jsx("table", { className: "w-full", children: /* @__PURE__ */ jsx("tbody", { children: Array.from({
    length: 4
  }).map((_, i) => /* @__PURE__ */ jsx(TableRowSkeleton, { cols: 3 }, i)) }) }) }),
  component: lazyRouteComponent($$splitComponentImporter$8, "component")
});
const $$splitComponentImporter$7 = () => import("./index-CHQl-RQm.js");
const Route$7 = createFileRoute("/admin/")({
  loader: async () => ({
    data: await adminGetDashboard()
  }),
  pendingComponent: () => /* @__PURE__ */ jsx("div", { className: "grid grid-cols-2 gap-4 lg:grid-cols-4", children: Array.from({
    length: 4
  }).map((_, i) => /* @__PURE__ */ jsxs("div", { className: "rounded-2xl border border-stone-200 bg-white p-4", children: [
    /* @__PURE__ */ jsx(LineSkeleton, { className: "h-3 w-1/2" }),
    /* @__PURE__ */ jsx(LineSkeleton, { className: "mt-3 h-6 w-2/3" })
  ] }, i)) }),
  component: lazyRouteComponent($$splitComponentImporter$7, "component")
});
const getRestaurantReviews = createServerFn({
  method: "GET"
}).inputValidator((data) => data).handler(createSsrRpc("b164af8a9248235c90fa56b2406eca88fe6e75d9ffd436ae7e304d6bf8bfe2cc"));
const submitReview = createServerFn({
  method: "POST"
}).inputValidator((data) => data).handler(createSsrRpc("7777e8848883128017849437ed4d2d41b0f214d5293a3a2ce9e546bf4514c997"));
const adminGetReviews = createServerFn({
  method: "GET"
}).handler(createSsrRpc("1bca7f6648f3ca93ce54ede5e9808501e089d6993cce72566f257b6d9ae138fe"));
const $$splitComponentImporter$6 = () => import("./_slug-BoeW284p.js");
const $$splitNotFoundComponentImporter = () => import("./_slug-Du5RXIPL.js");
const Route$6 = createFileRoute("/restaurants/$slug")({
  loader: async ({
    params
  }) => {
    const data = await getRestaurantBySlug({
      data: {
        slug: params.slug
      }
    });
    if (!data) throw notFound();
    const reviews = await getRestaurantReviews({
      data: {
        restaurantId: data.restaurant.id
      }
    });
    return {
      ...data,
      reviews
    };
  },
  pendingComponent: MenuPending,
  notFoundComponent: lazyRouteComponent($$splitNotFoundComponentImporter, "notFoundComponent"),
  component: lazyRouteComponent($$splitComponentImporter$6, "component")
});
function MenuPending() {
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto max-w-4xl px-4 py-8 sm:px-6", children: [
    /* @__PURE__ */ jsx("div", { className: "h-8 w-1/3 animate-pulse rounded bg-orange-100" }),
    /* @__PURE__ */ jsx("div", { className: "mt-6 space-y-3", children: Array.from({
      length: 4
    }).map((_, i) => /* @__PURE__ */ jsx(FoodCardSkeleton, {}, i)) })
  ] });
}
const $$splitComponentImporter$5 = () => import("./_orderId-B5RQxkVp.js");
const Route$5 = createFileRoute("/orders/$orderId")({
  beforeLoad: async () => {
    const user = await getCurrentUser();
    if (!user) throw redirect({
      to: "/login"
    });
  },
  loader: async ({
    params
  }) => {
    const details = await getOrderDetails({
      data: {
        id: Number(params.orderId)
      }
    });
    if (!details) throw notFound();
    return details;
  },
  component: lazyRouteComponent($$splitComponentImporter$5, "component")
});
const $$splitComponentImporter$4 = () => import("./reviews-BFAUPAVZ.js");
const Route$4 = createFileRoute("/admin/reviews")({
  loader: async () => ({
    reviews: await adminGetReviews()
  }),
  pendingComponent: () => /* @__PURE__ */ jsx("div", { className: "space-y-3", children: Array.from({
    length: 4
  }).map((_, i) => /* @__PURE__ */ jsx("div", { className: "rounded-xl border border-stone-200 bg-white p-4", children: /* @__PURE__ */ jsx(LineSkeleton, { className: "h-4 w-1/3" }) }, i)) }),
  component: lazyRouteComponent($$splitComponentImporter$4, "component")
});
const $$splitComponentImporter$3 = () => import("./menu-BufUXYrD.js");
const Route$3 = createFileRoute("/admin/menu")({
  loader: async () => ({
    restaurants: await adminGetRestaurants()
  }),
  component: lazyRouteComponent($$splitComponentImporter$3, "component")
});
const $$splitComponentImporter$2 = () => import("./customers-DCyvQf2X.js");
const Route$2 = createFileRoute("/admin/customers")({
  loader: async () => ({
    customers: await adminGetCustomers()
  }),
  pendingComponent: () => /* @__PURE__ */ jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsx("tbody", { children: Array.from({
    length: 5
  }).map((_, i) => /* @__PURE__ */ jsx(TableRowSkeleton, { cols: 3 }, i)) }) }),
  component: lazyRouteComponent($$splitComponentImporter$2, "component")
});
const $$splitComponentImporter$1 = () => import("./orders.index-BIcj-iNh.js");
const Route$1 = createFileRoute("/admin/orders/")({
  loader: async () => ({
    orders: await adminGetOrders()
  }),
  pendingComponent: () => /* @__PURE__ */ jsx("div", { className: "overflow-hidden rounded-2xl border border-stone-200 bg-white", children: /* @__PURE__ */ jsx("table", { className: "w-full text-sm", children: /* @__PURE__ */ jsx("tbody", { children: Array.from({
    length: 6
  }).map((_, i) => /* @__PURE__ */ jsx(TableRowSkeleton, { cols: 5 }, i)) }) }) }),
  component: lazyRouteComponent($$splitComponentImporter$1, "component")
});
const $$splitComponentImporter = () => import("./orders._orderId-vP0Lq8Oh.js");
const Route = createFileRoute("/admin/orders/$orderId")({
  loader: async ({
    params
  }) => {
    const details = await adminGetOrderDetails({
      data: {
        id: Number(params.orderId)
      }
    });
    if (!details) throw notFound();
    return details;
  },
  component: lazyRouteComponent($$splitComponentImporter, "component")
});
const RegisterRoute = Route$f.update({
  id: "/register",
  path: "/register",
  getParentRoute: () => Route$g
});
const ProfileRoute = Route$e.update({
  id: "/profile",
  path: "/profile",
  getParentRoute: () => Route$g
});
const LoginRoute = Route$d.update({
  id: "/login",
  path: "/login",
  getParentRoute: () => Route$g
});
const CheckoutRoute = Route$c.update({
  id: "/checkout",
  path: "/checkout",
  getParentRoute: () => Route$g
});
const CartRoute = Route$b.update({
  id: "/cart",
  path: "/cart",
  getParentRoute: () => Route$g
});
const AdminRouteRoute = Route$a.update({
  id: "/admin",
  path: "/admin",
  getParentRoute: () => Route$g
});
const IndexRoute = Route$9.update({
  id: "/",
  path: "/",
  getParentRoute: () => Route$g
});
const OrdersIndexRoute = Route$8.update({
  id: "/orders/",
  path: "/orders/",
  getParentRoute: () => Route$g
});
const AdminIndexRoute = Route$7.update({
  id: "/",
  path: "/",
  getParentRoute: () => AdminRouteRoute
});
const RestaurantsSlugRoute = Route$6.update({
  id: "/restaurants/$slug",
  path: "/restaurants/$slug",
  getParentRoute: () => Route$g
});
const OrdersOrderIdRoute = Route$5.update({
  id: "/orders/$orderId",
  path: "/orders/$orderId",
  getParentRoute: () => Route$g
});
const AdminReviewsRoute = Route$4.update({
  id: "/reviews",
  path: "/reviews",
  getParentRoute: () => AdminRouteRoute
});
const AdminMenuRoute = Route$3.update({
  id: "/menu",
  path: "/menu",
  getParentRoute: () => AdminRouteRoute
});
const AdminCustomersRoute = Route$2.update({
  id: "/customers",
  path: "/customers",
  getParentRoute: () => AdminRouteRoute
});
const AdminOrdersIndexRoute = Route$1.update({
  id: "/orders/",
  path: "/orders/",
  getParentRoute: () => AdminRouteRoute
});
const AdminOrdersOrderIdRoute = Route.update({
  id: "/orders/$orderId",
  path: "/orders/$orderId",
  getParentRoute: () => AdminRouteRoute
});
const AdminRouteRouteChildren = {
  AdminCustomersRoute,
  AdminMenuRoute,
  AdminReviewsRoute,
  AdminIndexRoute,
  AdminOrdersOrderIdRoute,
  AdminOrdersIndexRoute
};
const AdminRouteRouteWithChildren = AdminRouteRoute._addFileChildren(
  AdminRouteRouteChildren
);
const rootRouteChildren = {
  IndexRoute,
  AdminRouteRoute: AdminRouteRouteWithChildren,
  CartRoute,
  CheckoutRoute,
  LoginRoute,
  ProfileRoute,
  RegisterRoute,
  OrdersOrderIdRoute,
  RestaurantsSlugRoute,
  OrdersIndexRoute
};
const routeTree = Route$g._addFileChildren(rootRouteChildren)._addFileTypes();
const getRouter = () => {
  const router2 = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreloadStaleTime: 0
  });
  return router2;
};
const router = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  getRouter
}, Symbol.toStringTag, { value: "Module" }));
export {
  Route$1 as A,
  Route as B,
  adminUpdateOrderStatus as C,
  router as D,
  LineSkeleton as L,
  Route$e as R,
  addAddress as a,
  Route$c as b,
  useCart as c,
  deleteAddress as d,
  Route$a as e,
  Route$9 as f,
  getRestaurantBySlug as g,
  Route$8 as h,
  Route$7 as i,
  Route$6 as j,
  Route$5 as k,
  Route$4 as l,
  Route$3 as m,
  adminCreateRestaurant as n,
  adminGetCategories as o,
  placeOrder as p,
  adminGetMenuItems as q,
  adminCreateCategory as r,
  submitReview as s,
  adminUpdateCategory as t,
  useAuth as u,
  adminDeleteCategory as v,
  adminCreateMenuItem as w,
  adminUpdateMenuItem as x,
  adminDeleteMenuItem as y,
  Route$2 as z
};
