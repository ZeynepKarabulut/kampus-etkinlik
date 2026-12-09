import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email.includes("@")) {
      setError("Geçerli bir e-posta girin.");
      setSent("");
    } else {
      setError("");
      setSent(`Bağlantı ${email} adresine gönderildi (demo).`);
    }
  };

  return (
    <div className="container">
      <div className="kart" style={{ maxWidth: "500px", margin: "20px auto" }}>
        <h2 style={{ marginBottom: "12px" }}>Şifremi Unuttum</h2>
        <p style={{ marginBottom: "16px" }}>
          Kayıtlı e-posta adresinizi yazın, şifre yenileme bağlantısı gönderelim.
        </p>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="forgot-email">E-posta</label>
          <input
            id="forgot-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@ogrenci.edu.tr"
            aria-invalid={error ? "true" : undefined}
          />
          {error && <span className="hata-metni">{error}</span>}

          <button type="submit" className="btn">
            Bağlantı gönder
          </button>

          {sent && <div className="bilgi-mesaj">{sent}</div>}

          <div style={{ marginTop: "12px", textAlign: "center", fontSize: "14px" }}>
            <Link to="/login">← Girişe dön</Link>
          </div>
        </form>
      </div>
    </div>
  );
}