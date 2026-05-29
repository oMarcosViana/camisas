import type { Metadata } from "next";
import { JerseysStoreClient } from "./JerseysStoreClient";

export const metadata: Metadata = {
  title: "World Cup 2026 Jerseys",
  description: "Shop national team jerseys inspired by the FIFA World Cup 2026 collection.",
};

export default function JerseysPage() {
  return <JerseysStoreClient />;
}
