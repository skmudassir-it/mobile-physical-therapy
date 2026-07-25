import type { Metadata } from "next";
import HomeClient from "./HomeClient";

export const metadata: Metadata = {
  title: "FlexCare Mobile PT — Physical Therapy That Comes to You",
  description:
    "Expert physical therapy delivered to your home, workplace, or care facility. No travel, no waiting rooms — just personalized care where you need it.",
};

export default function HomePage() {
  return <HomeClient />;
}
