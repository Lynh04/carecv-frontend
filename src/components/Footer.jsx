import React from 'react';
import { LayoutGrid, Globe, Facebook, Share2 } from 'lucide-react';
import './Footer.css'; // <-- Import CSS của Footer

const Footer = () => {
  return (
    <footer className="footer-container">
      <div className="footer-grid">
        {/* Cột 1: Logo & Thông tin */}
        <div>
          <div className="logo">
            <LayoutGrid className="logo-icon" size={24} />
            CareCV
          </div>
          <p className="footer-desc">
            Nền tảng ứng dụng công nghệ trí tuệ nhân tạo thông minh hỗ trợ tìm việc tại Việt Nam.
          </p>
        </div>

        {/* Cột 2: Về chúng tôi */}
        <div>
          <h3 className="footer-title">Về chúng tôi</h3>
          <div className="footer-links">
            <a href="#" className="footer-link">Giới thiệu</a>
            <a href="#" className="footer-link">Tin tức</a>
            <a href="#" className="footer-link">Liên hệ</a>
          </div>
        </div>

        {/* Cột 3: Hỗ trợ */}
        <div>
          <h3 className="footer-title">Hỗ trợ</h3>
          <div className="footer-links">
            <a href="#" className="footer-link">Trung tâm trợ giúp</a>
            <a href="#" className="footer-link">Chính sách bảo mật</a>
            <a href="#" className="footer-link">Điều khoản dịch vụ</a>
          </div>
        </div>

        {/* Cột 4: Kết nối */}
        <div>
          <h3 className="footer-title">Kết nối</h3>
          <div className="social-icons">
            <a href="#" className="social-icon"><Globe size={20} /></a>
            <a href="#" className="social-icon"><Facebook size={20} /></a>
            <a href="#" className="social-icon"><Share2 size={20} /></a>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} CareCV. Tất cả quyền lợi được bảo hộ.
      </div>
    </footer>
  );
};

export default Footer;