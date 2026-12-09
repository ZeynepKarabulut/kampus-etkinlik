import type { Category } from "../../types/campus-event";

interface EventFilterProps {
  searchText: string;
  category: Category | "";
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: Category | "") => void;
}

export default function EventFilter({
  searchText,
  category,
  onSearchChange,
  onCategoryChange
}: EventFilterProps) {
  return (
    <section className="filtreler">
      <div style={{ flex: 1 }}>
        <label htmlFor="etkinlik-arama">Etkinlik ara</label>
        <input
          id="etkinlik-arama"
          type="search"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Etkinlik adı veya açıklaması"
        />
      </div>

      <div style={{ minWidth: "200px" }}>
        <label htmlFor="etkinlik-kategori">Kategori</label>
        <select
          id="etkinlik-kategori"
          value={category}
          onChange={(event) =>
            onCategoryChange(event.target.value as Category | "")
          }
        >
          <option value="">Tüm kategoriler</option>
          <option value="Seminer">Seminer</option>
          <option value="Atölye">Atölye</option>
          <option value="Söyleşi">Söyleşi</option>
          <option value="Yarışma">Yarışma</option>
        </select>
      </div>
    </section>
  );
}