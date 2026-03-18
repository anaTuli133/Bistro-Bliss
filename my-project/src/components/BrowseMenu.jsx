import React from "react";
import { Coffee, Soup, GlassWater, CakeSlice } from "lucide-react";

const menuItems = [
  {
    icon: <Coffee size={40} />,
    title: "Breakfast",
    desc: "In the new era of technology we look in the future with certainty and pride for our life.",
  },
  {
    icon: <Soup size={40} />,
    title: "Main Dishes",
    desc: "In the new era of technology we look in the future with certainty and pride for our life.",
  },
  {
    icon: <GlassWater size={40} />,
    title: "Drinks",
    desc: "In the new era of technology we look in the future with certainty and pride for our life.",
  },
  {
    icon: <CakeSlice size={40} />,
    title: "Desserts",
    desc: "In the new era of technology we look in the future with certainty and pride for our life.",
  },
];

export default function BrowseMenu() {
  return (
    <section className="py-16 px-6 bg-white">
      <h2 className="text-3xl md:text-4xl font-semibold text-center mb-12">
        Browse Our Menu
      </h2>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 max-w-6xl mx-auto">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 flex flex-col items-center text-center shadow-sm hover:shadow-md transition"
          >
            <div className="mb-4 bg-gray-100 p-4 rounded-full">{item.icon}</div>
            <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
            <p className="text-gray-600 mb-4 text-sm">{item.desc}</p>
            <button className="text-red-600 font-medium hover:underline">
              Explore Menu
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
