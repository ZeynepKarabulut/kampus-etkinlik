import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="nav">
      <Link to="/">Ana Sayfa</Link>
      <Link to="/events">Etkinlikler</Link>

      {user ? (
        <>
          <Link to="/admin">Yönetim</Link>
          <span className="kullanici-adi">{user.name}</span>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-cikis"
          >
            Çıkış
          </button>
        </>
      ) : (
        <>
          <Link to="/login">Giriş</Link>
          <Link to="/register">Kayıt</Link>
        </>
      )}
    </nav>
  );
}