import { useEffect, useState, type ChangeEvent, type FormEvent } from "react";
import type { EventFormData } from "../../types/campus-event";
import { validateEvent, type EventFormErrors } from "../../utils/validate-event";

interface EventFormProps {
  title: string;
  initialData: EventFormData;
  submitLabel?: string;
  onSubmit: (data: EventFormData) => void;
}

export default function EventForm({
  title,
  initialData,
  submitLabel = "Kaydet",
  onSubmit
}: EventFormProps) {
  const [formData, setFormData] = useState<EventFormData>(initialData);
  const [errors, setErrors] = useState<EventFormErrors>({});

  useEffect(() => {
    setFormData(initialData);
    setErrors({});
  }, [initialData]);

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationErrors = validateEvent(formData);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length === 0) {
      onSubmit(formData);
    }
  }

  return (
    <form className="form" onSubmit={handleSubmit} noValidate>
      <h2>{title}</h2>

      <label htmlFor="title">Etkinlik Adı *</label>
      <input
        id="title"
        name="title"
        type="text"
        maxLength={80}
        placeholder="Örn. Kariyer Günleri 2026"
        value={formData.title}
        onChange={handleChange}
        aria-invalid={errors.title ? "true" : undefined}
      />
      {errors.title && <span className="hata-metni">{errors.title}</span>}

      <label htmlFor="category">Kategori *</label>
      <select
        id="category"
        name="category"
        value={formData.category}
        onChange={handleChange}
        aria-invalid={errors.category ? "true" : undefined}
      >
        <option value="">Seçiniz</option>
        <option value="Seminer">Seminer</option>
        <option value="Atölye">Atölye</option>
        <option value="Söyleşi">Söyleşi</option>
        <option value="Yarışma">Yarışma</option>
      </select>
      {errors.category && <span className="hata-metni">{errors.category}</span>}

      <label htmlFor="date">Tarih *</label>
      <input
        id="date"
        name="date"
        type="date"
        value={formData.date}
        onChange={handleChange}
        aria-invalid={errors.date ? "true" : undefined}
      />
      {errors.date && <span className="hata-metni">{errors.date}</span>}

      <label htmlFor="time">Saat *</label>
      <input
        id="time"
        name="time"
        type="time"
        value={formData.time}
        onChange={handleChange}
        aria-invalid={errors.time ? "true" : undefined}
      />
      {errors.time && <span className="hata-metni">{errors.time}</span>}

      <label htmlFor="location">Yer *</label>
      <input
        id="location"
        name="location"
        type="text"
        placeholder="Örn. A Blok Konferans Salonu"
        value={formData.location}
        onChange={handleChange}
        aria-invalid={errors.location ? "true" : undefined}
      />
      {errors.location && <span className="hata-metni">{errors.location}</span>}

      <label htmlFor="capacity">Kontenjan</label>
      <input
        id="capacity"
        name="capacity"
        type="number"
        min={1}
        max={1000}
        value={formData.capacity}
        onChange={handleChange}
        aria-invalid={errors.capacity ? "true" : undefined}
      />
      {errors.capacity && <span className="hata-metni">{errors.capacity}</span>}

      <label htmlFor="description">Açıklama *</label>
      <textarea
        id="description"
        name="description"
        rows={5}
        value={formData.description}
        onChange={handleChange}
        aria-invalid={errors.description ? "true" : undefined}
      />
      {errors.description && (
        <span className="hata-metni">{errors.description}</span>
      )}

      <button type="submit" className="btn">
        {submitLabel}
      </button>
    </form>
  );
}