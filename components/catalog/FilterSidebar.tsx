"use client";

import { useState } from "react";
import { ChevronDown, Filter } from "lucide-react";
import { countries } from "@/lib/products";

export default function FilterSidebar() {
  const [priceRange, setPriceRange] = useState<[number, number]>([50, 150]);
  const [selectedCountries, setSelectedCountries] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);

  const sizes = ["S", "M", "L", "XL", "XXL"];
  const categories = [
    { id: "home", label: "Domicile" },
    { id: "away", label: "Extérieur" },
    { id: "third", label: "Third" },
  ];

  const toggleCountry = (country: string) => {
    setSelectedCountries(prev =>
      prev.includes(country) ? prev.filter(c => c !== country) : [...prev, country]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev =>
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const toggleCategory = (category: string) => {
    setSelectedCategories(prev =>
      prev.includes(category) ? prev.filter(c => c !== category) : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSelectedCountries([]);
    setSelectedSizes([]);
    setSelectedCategories([]);
    setPriceRange([50, 150]);
  };

  return (
    <aside className="bg-card rounded-xl border border-border p-6 space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold flex items-center gap-2">
          <Filter className="h-5 w-5" />
          Filtres
        </h2>
        <button
          onClick={clearFilters}
          className="text-sm text-muted-foreground hover:text-primary transition-colors"
        >
          Tout effacer
        </button>
      </div>

      {/* Price range */}
      <div>
        <h3 className="font-bold mb-4 flex items-center justify-between">
          Prix
          <ChevronDown className="h-4 w-4" />
        </h3>
        <div className="space-y-4">
          <div className="flex justify-between text-sm">
            <span>{priceRange[0]}€</span>
            <span>{priceRange[1]}€</span>
          </div>
          <input
            type="range"
            min="50"
            max="150"
            step="5"
            value={priceRange[0]}
            onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
          <input
            type="range"
            min="50"
            max="150"
            step="5"
            value={priceRange[1]}
            onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
            className="w-full h-2 bg-secondary rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-center">
            <span className="text-lg font-bold">{priceRange[0]}€ - {priceRange[1]}€</span>
          </div>
        </div>
      </div>

      {/* Countries */}
      <div>
        <h3 className="font-bold mb-4 flex items-center justify-between">
          Pays
          <ChevronDown className="h-4 w-4" />
        </h3>
        <div className="space-y-2">
          {countries.map((country) => (
            <label key={country.code} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCountries.includes(country.code)}
                onChange={() => toggleCountry(country.code)}
                className="h-4 w-4 rounded border-border bg-secondary text-primary focus:ring-primary"
              />
              <span className="text-sm">{country.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Sizes */}
      <div>
        <h3 className="font-bold mb-4 flex items-center justify-between">
          Tailles
          <ChevronDown className="h-4 w-4" />
        </h3>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggleSize(size)}
              className={`px-3 py-2 rounded-lg border text-sm font-medium transition-colors ${selectedSizes.includes(size)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary/50 text-foreground border-border hover:border-primary"
                }`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-bold mb-4 flex items-center justify-between">
          Type de maillot
          <ChevronDown className="h-4 w-4" />
        </h3>
        <div className="space-y-2">
          {categories.map((cat) => (
            <label key={cat.id} className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={selectedCategories.includes(cat.id)}
                onChange={() => toggleCategory(cat.id)}
                className="h-4 w-4 rounded border-border bg-secondary text-primary focus:ring-primary"
              />
              <span className="text-sm">{cat.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Apply button */}
      <button className="w-full bg-primary text-primary-foreground font-medium py-3 rounded-lg hover:bg-primary/90 transition-colors">
        Appliquer les filtres
      </button>
    </aside>
  );
}