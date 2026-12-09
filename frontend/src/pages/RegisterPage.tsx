import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";

interface RegisterErrors {
  name?: string;
  email?: string;
  password?: string;
  password2?: string;
}

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");
  const [errors, setErrors] = useState<RegisterErrors>({});
  const [sent, setSent] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const found: RegisterErrors = {};

    if (name.trim().length < 3) {
      found.name = "Ad Soyad en az 3 karakter olmalıdır.";
    }
    if (!email.includes("@")) {
      found.email = "Geçerli bir e-posta girin.";
    }
    if (password.length < 6) {
      found.password = "Şifre en az 6 karakter olmalıdır.";
    }
    if (password2 !== password) {
      found.password2 = "Şifreler aynı değil.";
    }

    setErrors(found);
    if (Object.keys(found).length === 0) {
      setSent("Kayıt başarıyla oluşturuldu (demo)");
    } else {
      setSent("");
    }
  };

  return (
    <div className="container">
      <div className="kart" style={{ maxWidth: "500px", margin: "20px auto" }}>
        <h2 style={{ marginBottom: "16px" }}>Kayıt Ol</h2>
        <form className="form" onSubmit={handleSubmit} noValidate>
          <label htmlFor="reg-name">Ad Soyad</label>
          <input
            id="reg-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Adınız Soyadınız"
            aria-invalid={errors.name ? "true" : undefined}
          />
          {errors.name && <span className="hata-metni">{errors.name}</span>}

          <label htmlFor="reg-email">E-posta</label>
          <input
            id="reg-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@ogrenci.edu.tr"
            aria-invalid={errors.email ? "true" : undefined}
          />
          {errors.email && <span className="hata-metni">{errors.email}</span>}

          <label htmlFor="reg-password">Şifre</label>
          <input
            id="reg-password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            aria-invalid={errors.password ? "true" : undefined}
          />
          {errors.password && (
            <span className="hata-metni">{errors.password}</span>
          )}

          <label htmlFor="reg-password2">Şifre (Tekrar)</label>
          <input
            id="reg-password2"
            type="password"
            value={password2}
            onChange={(e) => setPassword2(e.target.value)}
            placeholder="••••••"
            aria-invalid={errors.password2 ? "true" : undefined}
          />
          {errors.password2 && (
            <span className="hata-metni">{errors.password2}</span>
          )}

          <button type="submit" className="btn">
            Kayıt Ol
          </button>

          {sent && <div className="bilgi-mesaj">{sent}</div>}

          <div style={{ marginTop: "12px", textAlign: "center", fontSize: "14px" }}>
            <Link to="/login">Zaten hesabın var mı? Giriş yap</Link>
          </div>
        </form>
      </div>
    </div>
  );
}