import React from 'react';
import { Link } from 'react-router-dom';
import { LayoutGrid, Bell, UserCircle } from 'lucide-react';
import './Navbar.css'; 

const Navbar = () => {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        <LayoutGrid className="logo-icon" size={28} />
        CareCV
      </Link>

      <div className="nav-links">
        <Link to="/" className="nav-link active">Trang chủ</Link>
        <Link to="#" className="nav-link">Việc làm</Link>
        <Link to="#" className="nav-link">Tạo CV</Link>
        <Link to="#" className="nav-link">Hồ sơ của tôi</Link>
      </div>

      <div className="nav-actions">
        <button className="icon-btn"><Bell size={22} /></button>
        <Link to="/dang-nhap" className="icon-btn"><UserCircle size={28} /></Link>
      </div>
    </nav>
  );
};

export default Navbar;