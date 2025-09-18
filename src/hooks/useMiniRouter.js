import { useEffect, useState } from "react";

export default function useMiniRouter(initial = "home") {
  const [route, setRoute] = useState(initial);

  useEffect(() => {
    const apply = () => {
      const h = (window.location.hash || "#home").slice(1);
      setRoute(h || "home");
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, []);

  return { route };
}
