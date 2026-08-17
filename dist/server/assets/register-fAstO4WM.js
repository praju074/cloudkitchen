import { jsxs, jsx } from "react/jsx-runtime";
import { useNavigate, useRouter, Link } from "@tanstack/react-router";
import { useState } from "react";
import { b as registerUser } from "./auth.functions-rSuIAlow.js";
import { u as useAuth } from "./router-BWEm0JwK.js";
import "../server.js";
import "node:async_hooks";
import "h3-v2";
import "@tanstack/router-core";
import "seroval";
import "@tanstack/history";
import "@tanstack/router-core/ssr/client";
import "@tanstack/router-core/ssr/server";
import "@tanstack/react-router/ssr/server";
import "drizzle-orm";
import "./index-BAQew8w1.js";
import "drizzle-orm/netlify-db";
import "drizzle-orm/pg-core";
import "lucide-react";
function RegisterPage() {
  const navigate = useNavigate();
  const router = useRouter();
  const {
    refresh
  } = useAuth();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    const result = await registerUser({
      data: {
        name,
        email,
        password,
        phone
      }
    });
    setLoading(false);
    if ("error" in result) {
      setError(result.error || "");
      return;
    }
    await refresh();
    await router.invalidate();
    navigate({
      to: "/"
    });
  };
  return /* @__PURE__ */ jsxs("main", { className: "mx-auto flex min-h-[70vh] max-w-md flex-col justify-center px-4 py-12 sm:px-6", children: [
    /* @__PURE__ */ jsx("h1", { className: "text-2xl font-bold text-stone-900", children: "Create your account" }),
    /* @__PURE__ */ jsx("p", { className: "mt-1 text-sm text-stone-500", children: "Order from your favorite local kitchens in minutes." }),
    /* @__PURE__ */ jsxs("form", { onSubmit: handleSubmit, className: "mt-6 space-y-4", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1 block text-sm font-medium text-stone-700", children: "Full name" }),
        /* @__PURE__ */ jsx("input", { required: true, value: name, onChange: (e) => setName(e.target.value), className: "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1 block text-sm font-medium text-stone-700", children: "Email" }),
        /* @__PURE__ */ jsx("input", { type: "email", required: true, value: email, onChange: (e) => setEmail(e.target.value), className: "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1 block text-sm font-medium text-stone-700", children: "Phone (optional)" }),
        /* @__PURE__ */ jsx("input", { value: phone, onChange: (e) => setPhone(e.target.value), className: "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" })
      ] }),
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("label", { className: "mb-1 block text-sm font-medium text-stone-700", children: "Password" }),
        /* @__PURE__ */ jsx("input", { type: "password", required: true, minLength: 6, value: password, onChange: (e) => setPassword(e.target.value), className: "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500" })
      ] }),
      error && /* @__PURE__ */ jsx("p", { className: "rounded-lg bg-rose-50 px-3 py-2 text-sm text-rose-600", children: error }),
      /* @__PURE__ */ jsx("button", { type: "submit", disabled: loading, className: "w-full rounded-full bg-orange-600 py-2.5 text-sm font-semibold text-white hover:bg-orange-700 disabled:opacity-60", children: loading ? "Creating account..." : "Create account" })
    ] }),
    /* @__PURE__ */ jsxs("p", { className: "mt-6 text-center text-sm text-stone-500", children: [
      "Already have an account?",
      " ",
      /* @__PURE__ */ jsx(Link, { to: "/login", className: "font-semibold text-orange-600 hover:underline", children: "Sign in" })
    ] })
  ] });
}
export {
  RegisterPage as component
};
