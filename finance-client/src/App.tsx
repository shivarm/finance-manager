import { useEffect } from "react";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import { routeTree } from "./routeTree.gen";
import { useAuthStore } from "@/store/authStore";
import { TOKEN_KEY } from "@/services/api";

const router = createRouter({
  routeTree,
  defaultPreload: "intent",
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const getProfile = useAuthStore((state) => state.getProfile);

  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (token) {
      void getProfile();
    }
  }, [getProfile]);
  return <RouterProvider router={router} />;
}
