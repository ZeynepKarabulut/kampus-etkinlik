import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { register as registerApi } from "../api/auth-service";
import { getErrorMessage } from "../api/client";
import { useAuth } from "../context/AuthContext";

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export default function RegisterPage() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError("");

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError("Lütfen ad soyad girin.");
      return;
    }

    if (!trimmedEmail || !isValidEmail(trimmedEmail)) {
      setError("Lütfen geçerli bir e-posta adresi girin.");
      return;
    }

    if (password.length < 6) {
      setError("Şifre en az 6 karakter olmalıdır.");
      return;
    }

    setSubmitting(true);
    try {
      await registerApi({
        name: trimmedName,
        email: trimmedEmail,
        password
      });
      await login({ email: trimmedEmail, password });
      navigate("/admin");
    } catch (err) {
      if (axios.isAxiosError(err)) {
        if (!err.response) {
          setError("Sunucuya ulaşılamadı.");
        } else if (err.response.status === 409) {
          setError("Bu e-posta zaten kayıtlı.");
        } else {
          setError(getErrorMessage(err));
        }
      } else {
        setError(getErrorMessage(err));
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="container">
      <div className="kart" style={{ maxWidth: "460px", margin: "24px auto" }}>
        <h2 style={{ marginBottom: "16px" }}>Kayıt Ol</h2>

        {error && (
          <p role="alert" className="hata-metni" style={{ marginBottom: "16px" }}>
            {error}
          </p>
        )}

        <form onSubmit={handleSubmit} className="form" noValidate>
          <div>
            <label htmlFor="name">Ad Soyad</label>
            <input
              id="name"
              name="name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Adınız Soyadınız"
              disabled={submitting}
            />
          </div>

          <div>
            <label htmlFor="email">E-posta</label>
            <input
              id="email"
              name="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="ornek@ogrenci.edu.tr"
              disabled={submitting}
            />
          </div>

          <div>
            <label htmlFor="password">Şifre</label>
            <input
              id="password"
              name="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="En az 6 karakter"
              disabled={submitting}
            />
          </div>

          <button type="submit" className="btn" disabled={submitting}>
            {submitting ? "Kaydediliyor..." : "Kayıt ol"}
          </button>
        </form>

        <p style={{ marginTop: "16px", fontSize: "14px" }}>
          Zaten hesabın var mı? <Link to="/login">Giriş yap</Link>
        </p>
      </div>
    </div>
  );
}