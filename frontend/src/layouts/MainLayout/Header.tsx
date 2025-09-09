import { Link } from "react-router-dom";
import { useState } from "react";
import { Button, Popover } from 'antd';


const Header = () => {
  const token = localStorage.getItem("token");
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const content = (
    <div style={{ minWidth: "150px" }}   >
      <Link to="/profile" onClick={() => setMenuOpen(false)} style={{ display: "block", marginBottom: "8px", color: "#333" }}>
        Profilim
      </Link>
      <button
        onClick={handleLogout}
        style={{
          background: "none",
          border: "none",
          color: "red",
          cursor: "pointer",
          textAlign: "left",
          padding: 0,
        }}
      >
        Çıkış Yap
      </button>
    </div>
  );

 return (
  <header style={{ background: "#333", color: "#fff", padding: "10px" }}>
    <nav style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Link
        to="/"
        style={{
          marginRight: "15px",
          color: "white",
          textDecoration: "none",
          fontSize: "24px",
          fontWeight: "bold"
        }}
      >
         ITEM🎬
        </Link>

        <div style={{ position: "relative" }}>
          {!token ? (
            <>
              <Link to="/login" style={{ marginRight: "15px", color: "white" }}>
                Giriş
              </Link>
              <Link to="/register" style={{ color: "white" }}>
                Kayıt Ol
              </Link>
            </>
          ) : (
            <Popover content={content} trigger="click" arrow={false} open={menuOpen}>
              <Button type="text" onClick={() => setMenuOpen(!menuOpen)}>
                <img
                  src="https://i.pravatar.cc/30"
                  alt="Avatar"
                  style={{ borderRadius: "50%", width: "34px", height: "34px", border: "1px solid #fff" }}
                />
              </Button>
            </Popover>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;
