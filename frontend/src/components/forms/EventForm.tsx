import { useState, type FormEvent } from "react";
import { getErrorMessage } from "../../api/client";
import type { EventFormData } from "../../types/campus-event";

interface EventFormProps {
  initialData?: EventFormData;
  submitLabel?: string;
  onSubmit: (data: EventFormData) => Promise<void>;
}

const EMPTY_FORM: EventFormData = {
  title: "",
  category: "Seminer",
  date: "",
  time: "",
  location: "",
  capacity: "",
  description: ""
};

export default function EventForm({
  initialData,
  submitLabel = "Kaydet",
  onSubmit
}: EventFormProps) {
  const [formData, setFormData] = useState<EventFormData>(
    initialData ?? EMPTY_FORM
  );
  const [error, setError] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);

  function handleChange(field: keyof EventFormData, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    if (!formData.title.trim()) {
      setError("Lütfen etkinlik başlığını girin.");
      return;
    }

    if (!formData.category.trim()) {
      setError("Lütfen bir kategori seçin.");
      return;
    }

    if (!formData.date.trim()) {
      setError("Lütfen tarih seçin.");
      return;
    }

    if (!formData.time.trim()) {
      setError("Lütfen saat girin.");
      return;
    }

    if (!formData.location.trim()) {
      setError("Lütfen etkinlik yerini girin.");
      return;
    }

    const capacityNum = Number(formData.capacity);
    if (!formData.capacity || Number.isNaN(capacityNum) || capacityNum <= 0) {
      setError("Lütfen geçerli bir kontenjan (0'dan büyük sayı) girin.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Lütfen etkinlik açıklamasını girin.");
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        ...formData,
        capacity: String(capacityNum)
      });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form" noValidate>
      {error && (
        <p role="alert" className="hata-metni" style={{ marginBottom: "16px" }}>
          {error}
        </p>
      )}

      <div>
        <label htmlFor="title">Etkinlik Adı</label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={(e) => handleChange("title", e.target.value)}
          disabled={submitting}
        />
      </div>

      <div>
        <label htmlFor="category">Kategori</label>
        <select
          id="category"
          name="category"
          value={formData.category}
          onChange={(e) => handleChange("category", e.target.value)}
          disabled={submitting}
        >
          <option value="Seminer">Seminer</option>
          <option value="Atölye">Atölye</option>
          <option value="Söyleşi">Söyleşi</option>
          <option value="Yarışma">Yarışma</option>
        </select>
      </div>

      <div>
        <label htmlFor="date">Tarih</label>
        <input
          id="date"
          name="date"
          type="date"
          value={formData.date}
          onChange={(e) => handleChange("date", e.target.value)}
          disabled={submitting}
        />
      </div>

      <div>
        <label htmlFor="time">Saat</label>
        <input
          id="time"
          name="time"
          type="time"
          value={formData.time}
          onChange={(e) => handleChange("time", e.target.value)}
          disabled={submitting}
        />
      </div>

      <div>
        <label htmlFor="location">Yer</label>
        <input
          id="location"
          name="location"
          type="text"
          value={formData.location}
          onChange={(e) => handleChange("location", e.target.value)}
          disabled={submitting}
        />
      </div>

      <div>
        <label htmlFor="capacity">Kontenjan</label>
        <input
          id="capacity"
          name="capacity"
          type="number"
          min={1}
          value={formData.capacity}
          onChange={(e) => handleChange("capacity", e.target.value)}
          disabled={submitting}
        />
      </div>

      <div>
        <label htmlFor="description">Açıklama</label>
        <textarea
          id="description"
          name="description"
          rows={4}
          value={formData.description}
          onChange={(e) => handleChange("description", e.target.value)}
          disabled={submitting}
        />
      </div>

      <button type="submit" className="btn" disabled={submitting}>
        {submitting ? "Gönderiliyor..." : submitLabel}
      </button>
    </form>
  );
}