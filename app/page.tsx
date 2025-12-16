import { getAllItems } from "@/lib/items";
import { ItemsPage } from "@/components/ItemsPage";

export const revalidate = 3600; // Revalidate every hour

export default async function Home() {
  const items = await getAllItems();
  
  return <ItemsPage items={items} />;
}
