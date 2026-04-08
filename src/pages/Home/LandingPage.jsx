// src/pages/LandingPage.jsx
// ============================================================
// CareCV - Automated CV Evaluation System using Machine Learning
// Premium Landing Page Redesign (Professional AI-Powered Aesthetics)
// ============================================================

// ĐÃ BỔ SUNG useEffect
import React, { useEffect } from 'react';
// ĐÃ BỔ SUNG useNavigate
import { Link, useNavigate } from 'react-router-dom';
import logoCareCV from '../../assets/Logo.jpg'; 
import { 
    Bot, FileSearch, TrendingUp, Sparkles, Building2, Users, Search, Target, CheckCircle, 
    Timer, UsersRound, DollarSign, BrainCircuit, Mic, Award, FileUser, Rocket 
} from 'lucide-react'; 

import './LandingPage.css';

const LandingPage = () => {
    const navigate = useNavigate();

    // THÊM LOGIC KIỂM TRA ĐĂNG NHẬP (TỰ ĐỘNG CHUYỂN HƯỚNG KHI F5)
    useEffect(() => {
        const userData = localStorage.getItem('user');
        if (userData) {
            const user = JSON.parse(userData);
            if (user.role === 'candidate') {
                navigate('/candidate-home');
            } else if (user.role === 'recruiter') {
                navigate('/recruiter-home');
            } else if (user.role === 'admin') {
                navigate('/admin');
            }
        }
    }, [navigate]);

    return (
        <div className="landing-wrapper-premium">
            
            {/* 1. HEADER & NAVIGATION */}
            <nav className="fixed-navbar glassmorphism">
                <div className="navbar-container">
                    <Link to="/" className="logo-container" aria-label="Go to CareCV homepage">
                        <img src={logoCareCV} alt="CareCV Logo" className="logo-img-premium" />
                    </Link>
                    
                    <div className="nav-menu">
                        <Link to="#pain-points" className="nav-item">Thử thách</Link>
                        <Link to="#features-recruiter" className="nav-item">Doanh nghiệp</Link>
                        <Link to="#features-candidate" className="nav-item">Ứng viên</Link>
                        <Link to="#how-it-works" className="nav-item">Quy trình</Link>
                    </div>
                    
                    <div className="nav-actions">
                        <Link to="/dang-nhap" className="btn-text">Đăng nhập</Link>
                        <Link to="/dang-ky" className="btn-primary-small">Đăng ký</Link>
                    </div>
                </div>
            </nav>

            {/* 2. HERO SECTION */}
            <main id="hero" className="hero-section-premium">
                <div className="hero-container hero-flex-layout">
                    
                    <div className="hero-text-container-premium">
                        <div className="badge-ai-gradient fade-in-up delay-1">
                            <Bot size={18} /> <span>Trí tuệ Nhân tạo Định hình Tuyển dụng Tương lai</span>
                        </div>
                        <h1 className="hero-title-premium hero-title-lg fade-in-up delay-2">
                            Định hình lại cách bạn <br />
                            <span className="text-blue-primary">Tuyển dụng</span> <span className="ampersand">&</span> <span className="text-blue-primary">Tìm việc</span> với AI
                        </h1>
                        <p className="hero-description-premium hero-desc-md fade-in-up delay-3">
                            CareCV sử dụng công nghệ Machine Learning và NLP tiên tiến nhất từ thư viện spaCy và Sentence-BERT để tự động phân tích CV, chấm điểm tương thích ngữ nghĩa và kết nối ứng viên sáng giá nhất với nhà tuyển dụng một cách chuẩn xác.
                        </p>
                        <div className="hero-buttons-container fade-in-up delay-4">
                            <Link to="/dang-ky" className="btn-primary-large" aria-label="Tôi là Ứng viên">
                                Tôi là Ứng viên <Target size={20} />
                            </Link>
                            <Link to="/dang-ky" className="btn-outline-large" aria-label="Tôi là Nhà tuyển dụng">
                                Tôi là Nhà tuyển dụng <Search size={20} />
                            </Link>
                        </div>
                        
                        <div className="social-proof-container fade-in-up delay-5">
                            <p className="proof-label">Được tin dùng bởi các doanh nghiệp hàng đầu</p>
                            <div className="proof-logos">
                                <span className="proof-logo">Vinamilk</span>
                                <span className="proof-logo">FPT</span>
                                <span className="proof-logo">Viettel</span>
                                <span className="proof-logo">Techcombank</span>
                            </div>
                        </div>
                    </div>

                    <div className="hero-visual-container-premium fade-in delay-3">
                        <div className="ai-visual-placeholder">
                            <div className="visual-graphic">
                                <div className="moving-particles"></div>
                                <Bot size={180} className="icon-ai-large animated-ai-float" />
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* 3. PAIN POINTS SECTION */}
            <section id="pain-points" className="section-container-premium pain-points-wrapper">
                <div className="section-header-pain fade-in-up">
                    <h2 className="section-title-premium text-center">Xóa bỏ các điểm nghẽn trong quy trình tuyển dụng truyền thống</h2>
                </div>
                
                <div className="pain-points-grid">
                    <div className="pain-card feature-standard-card slide-in-bottom">
                        <div className="card-icon-wrapper card-teal"><Timer size={36} /></div>
                        <h3 className="card-title-pain">Xử lý CV Mất thời gian</h3>
                        <p className="card-desc-pain">Hàng giờ đọc CV thủ công, bỏ sót ứng viên sáng giá. Tốn 60-70% thời gian cho sàng lọc ban đầu.</p>
                        <div className="card-detail-divider card-teal-fade"></div>
                        <p className="card-solution-pain">CareCV tự động hóa 95% khâu sàng lọc ban đầu.</p>
                    </div>

                    <div className="pain-card feature-standard-card slide-in-bottom delay-1">
                        <div className="card-icon-wrapper card-blue"><UsersRound size={36} /></div>
                        <h3 className="card-title-pain">Đánh giá CV Chủ quan</h3>
                        <p className="card-desc-pain">Mỗi người đọc CV có tiêu chí khác nhau, dễ dẫn đến sự không nhất quán và định kiến vô thức.</p>
                        <div className="card-detail-divider card-blue-fade"></div>
                        <p className="card-solution-pain">CareCV chấm điểm dựa trên dữ liệu ngữ nghĩa chuẩn xác.</p>
                    </div>

                    <div className="pain-card feature-standard-card slide-in-bottom delay-2">
                        <div className="card-icon-wrapper card-purple"><DollarSign size={36} /></div>
                        <h3 className="card-title-pain">Chi phí Tuyển dụng Cao</h3>
                        <p className="card-desc-pain">Sử dụng quá nhiều nguồn lực cho sàng lọc ban đầu làm tăng tổng chi phí cho mỗi lần tuyển dụng thành công.</p>
                        <div className="card-detail-divider card-purple-fade"></div>
                        <p className="card-solution-pain">CareCV tối ưu chi phí và nâng cao tỷ lệ đỗ của ứng viên.</p>
                    </div>
                </div>
            </section>

            {/* 4. CORE TECHNOLOGY FOR RECRUITER */}
            <section id="features-recruiter" className="section-container-premium features-recruiter-wrapper bg-slate-100">
                <div className="section-header-premium section-divider fade-in-up">
                    <Building2 className="section-icon-premium icon-recruiter-primary" />
                    <h2 className="section-title-premium">Bộ Giải pháp Tuyển dụng Trí tuệ Nhân tạo dành cho Doanh nghiệp</h2>
                    <p className="section-subtitle-premium">Loại bỏ hàng giờ đọc CV thủ công. Trí tuệ nhân tạo sẽ giúp bạn tìm ra 10% ứng viên sáng giá nhất chỉ trong vài giây.</p>
                </div>

                <div className="recruiter-feature-block recruiter-feature-parsing slide-in-left">
                    <div className="feature-visual-left feature-parsing-visual fade-in delay-2">
                        <div className="ai-visual-placeholder-large">
                            <FileSearch size={120} className="icon-parsing-large animated-parsing-pulse" />
                        </div>
                    </div>
                    <div className="feature-text-right">
                        <div className="feature-category-badge card-teal">AI-ATS Core Technology</div>
                        <h3 className="feature-title-premium-large">Tự động Trích xuất & Số hóa Hồ sơ với AI CV Parsing</h3>
                        <p className="feature-desc-premium-large">Sử dụng mô hình NLP tiên tiến để tự động hóa khâu số hóa dữ liệu thô từ CV.</p>
                        <ul className="feature-detail-list">
                            <li><CheckCircle size={18} className="icon-check card-teal" /> <span>Trích xuất chính xác trên 95% thông tin: Họ tên, Kỹ năng, Học vấn, Kinh nghiệm.</span></li>
                            <li><CheckCircle size={18} className="icon-check card-teal" /> <span>Chuyển đổi dữ liệu PDF/DOCX thành định dạng cấu trúc JSON chuẩn hóa.</span></li>
                            <li><CheckCircle size={18} className="icon-check card-teal" /> <span>Hỗ trợ trích xuất thực thể chuyên biệt (Kỹ năng IT, Vị trí công việc).</span></li>
                            <li><CheckCircle size={18} className="icon-check card-teal" /> <span>Hệ thống học thêm (fine-tuning) trên tập dữ liệu Kaggle để nâng cao độ chính xác.</span></li>
                        </ul>
                    </div>
                </div>

                <div className="recruiter-feature-block recruiter-feature-matching slide-in-right delay-1">
                    <div className="feature-text-left text-right-aligned">
                        <div className="feature-category-badge card-blue">Local ML Engine</div>
                        <h3 className="feature-title-premium-large">Khám phá Ứng viên Chuẩn nhất qua Phân tích Ngữ nghĩa sâu (Semantic Matching)</h3>
                        <p className="feature-desc-premium-large">Chấm điểm tương thích giữa CV và JD dựa trên mức độ phù hợp ngữ nghĩa sâu sắc, không chỉ khớp từ khóa.</p>
                        <ul className="feature-detail-list list-right-aligned">
                            <li><CheckCircle size={18} className="icon-check card-blue" /> <span>Sử dụng mô hình Sentence-BERT để mã hóa dữ liệu thành các véc tơ ngữ nghĩa (embeddings).</span></li>
                            <li><CheckCircle size={18} className="icon-check card-blue" /> <span>Tính toán điểm khớp (Weighted Scoring) chuẩn xác, loại bỏ bias.</span></li>
                            <li><CheckCircle size={18} className="icon-check card-blue" /> <span>Xếp hạng Smart Ranking Dashboard tức thì cho hàng ngàn ứng viên.</span></li>
                            <li><CheckCircle size={18} className="icon-check card-blue" /> <span>Phân tích Gap Analysis chi tiết kỹ năng thiếu hụt của từng ứng viên.</span></li>
                        </ul>
                    </div>
                    <div className="feature-visual-right feature-matching-visual fade-in delay-2">
                        <div className="ai-visual-placeholder-large">
                            <BrainCircuit size={120} className="icon-matching-large animated-matching-pulse" />
                        </div>
                    </div>
                </div>

                <div className="recruiter-feature-block recruiter-feature-gemini slide-in-left delay-2">
                    <div className="feature-visual-left feature-gemini-visual fade-in delay-2">
                        <div className="ai-visual-placeholder-large">
                            <Sparkles size={120} className="icon-gemini-large animated-gemini-pulse" />
                        </div>
                    </div>
                    <div className="feature-text-right">
                        <div className="feature-category-badge card-purple">Generative AI API</div>
                        <h3 className="feature-title-premium-large">Hỗ trợ Phỏng vấn thông minh với Generative AI </h3>
                        <p className="feature-desc-premium-large">Sử dụng sức mạnh của Large Language Model để tối ưu hóa quy trình liên lạc.</p>
                        <ul className="feature-detail-list">
                            <li><CheckCircle size={18} className="icon-check card-purple" /> <span>Tạo mô tả công việc (JD) chuyên nghiệp chỉ từ vài từ khóa.</span></li>
                            <li><CheckCircle size={18} className="icon-check card-purple" /> <span>Tự động soạn thảo Email phỏng vấn được cá nhân hóa cao cho từng ứng viên.</span></li>
                            <li><CheckCircle size={18} className="icon-check card-purple" /> <span>Tích hợp luồng gửi email tự động qua SMTP Server (Gmail/SendGrid).</span></li>
                            <li><CheckCircle size={18} className="icon-check card-purple" /> <span>Cung cấp ngữ cảnh prompt chất lượng cao (Builder info, Candidate Name, JD).</span></li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* 5. BENEFITS FOR CANDIDATE */}
            <section id="features-candidate" className="section-container-premium features-candidate-wrapper bg-slate-900 section-divider-slate">
                <div className="section-header-premium section-header-candidate fade-in-up">
                    <Users className="section-icon-premium icon-candidate-teal" />
                    <h2 className="section-title-premium text-white">Xây dựng Hồ sơ Tương lai dành cho Ứng viên</h2>
                    <p className="section-subtitle-premium text-slate-300">Xây dựng hồ sơ chuẩn ATS, cải thiện kỹ năng và nhận các cơ hội việc làm được cá nhân hóa nhờ công nghệ AI.</p>
                </div>
                
                <div className="candidate-bento-grid">
                    
                    <div className="bento-cell cell-large cell-candidate-teal slide-in-left">
                        <div className="cell-content">
                            <div className="cell-icon-wrapper-premium bento-icon-teal"><Award size={48} /></div>
                            <h3 className="cell-title-premium">AI CV Builder & Tối ưu hóa ATS</h3>
                            <p className="cell-desc-premium">Tạo CV chuyên nghiệp không tốn phí. Mô hình Generative AI của chúng tôi sẽ tự động gợi ý từ khóa phù hợp với ngành, cải thiện văn phong, đảm bảo hồ sơ của bạn vượt qua mọi bộ lọc ATS khắc nghiệt của nhà tuyển dụng.</p>
                            <Link to="/dang-ky" className="btn-primary-small cell-action-btn">Tạo CV Ngay</Link>
                        </div>
                    </div>

                    <div className="bento-cell cell-small cell-candidate-teal slide-in-bottom delay-1">
                        <div className="cell-content">
                            <div className="cell-icon-wrapper-premium bento-icon-teal"><BrainCircuit size={36} /></div>
                            <h3 className="cell-title-premium">Phân tích Kỹ năng chuyên sâu</h3>
                            <p className="cell-desc-premium">Nhận đánh giá chi tiết kỹ năng của bạn từ AI và đề xuất tinh chỉnh CV.</p>
                        </div>
                    </div>

                    <div className="bento-cell cell-small cell-candidate-purple slide-in-right delay-2">
                        <div className="cell-content">
                            <div className="cell-icon-wrapper-premium bento-icon-purple"><Target size={36} /></div>
                            <h3 className="cell-title-premium">Gợi ý Việc làm Cá nhân hóa</h3>
                            <p className="cell-desc-premium">Hệ thống AI tự động đề xuất vị trí công việc phù hợp năng lực của bạn.</p>
                        </div>
                    </div>
                    
                    <div className="bento-cell cell-medium cell-candidate-purple slide-in-bottom delay-3">
                        <div className="cell-content">
                            <div className="cell-icon-wrapper-premium bento-icon-purple"><Mic size={40} /></div>
                            <h3 className="cell-title-premium">Cải thiện Hồ sơ & Kỹ năng</h3>
                            <p className="cell-desc-premium">Nhận đánh giá chi tiết kỹ năng từ AI và đề xuất tinh chỉnh CV của bạn cho chuẩn xác. Nhận các cơ hội học tập để cải thiện kỹ năng.</p>
                        </div>
                    </div>

                </div>
            </section>

            {/* 6. HOW IT WORKS */}
            <section id="how-it-works" className="section-container-premium process-timeline-wrapper">
                <div className="section-header-center section-header-center-dark fade-in-up">
                    <Rocket className="section-icon-recruiter" />
                    <h2 className="section-title text-center">Quy trình Tuyển dụng AI chuẩn hóa</h2>
                </div>
                
                <div className="timeline-items-wrapper">
                    <div className="timeline-item timeline-teal fade-in-up">
                        <div className="timeline-step">1</div>
                        <div className="timeline-content feature-standard-card">
                            <h3 className="timeline-title">Post Job & JD</h3>
                            <p className="timeline-desc">Recruiter đăng bài tuyển dụng. AI gợi ý tạo JD từ Gemini API.</p>
                        </div>
                    </div>
                    
                    <div className="timeline-item timeline-blue fade-in-up delay-1">
                        <div className="timeline-step">2</div>
                        <div className="timeline-content feature-standard-card">
                            <h3 className="timeline-title">AI Processing</h3>
                            <p className="timeline-desc">Hệ thống tự động hóa parsing CV và chấm điểm tương thích.</p>
                        </div>
                    </div>
                    
                    <div className="timeline-item timeline-purple fade-in-up delay-2">
                        <div className="timeline-step">3</div>
                        <div className="timeline-content feature-standard-card">
                            <h3 className="timeline-title">Rank & Invite</h3>
                            <p className="timeline-desc">Hệ thống xếp hạng ứng viên tức thì và gợi ý gửi email mời.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* 7. CALL TO ACTION (CTA) */}
            <section className="cta-section cta-premium fade-in">
                <div className="cta-container-premium cta-content-center">
                    <Sparkles size={40} className="cta-icon-sparkle fade-in-up" />
                    <h2 className="cta-title-premium fade-in-up delay-1">Bắt đầu Tuyển dụng Thông minh hơn <br /> cùng CareCV ngay hôm nay</h2>
                    <p className="cta-description-premium fade-in-up delay- delay-2">
                        Gia nhập hàng trăm doanh nghiệp và ứng viên hàng đầu đang sử dụng <br /> trí tuệ nhân tạo để tối ưu hóa tương lai nghề nghiệp.
                    </p>
                    <div className="fade-in-up delay-3">
                        <Link to="/dang-ky" className="btn-primary-large cta-btn">Đăng ký Miễn phí</Link>
                    </div>
                </div>
            </section>

            {/* 8. FOOTER SECTION */}
            <footer className="footer-container-premium bg-slate-900 section-divider-slate-top">
                <div className="footer-content-premium">
                    <div className="footer-logo-block-premium">
                        <Link to="/" className="footer-logo-link" aria-label="Go to CareCV homepage">
                            <img src={logoCareCV} alt="CareCV Logo" className="logo-img-footer-premium" />
                        </Link>
                        <p className="footer-desc-sm footer-corporate-desc">CareCV - Automated CV Evaluation System using Machine Learning. C2SE.04 Team Capstone 2 Project.</p>
                    </div>
                    
                    <div className="footer-corporate-links">
                        <div className="footer-link-group">
                            <p className="footer-link-group-title">Về CareCV</p>
                            <Link to="/about">Giới thiệu</Link>
                            <Link to="/features">Tính năng</Link>
                            <Link to="/about">Đội ngũ C2SE.04</Link>
                        </div>
                        <div className="footer-link-group">
                            <p className="footer-link-group-title">Dành cho Nhà tuyển dụng</p>
                            <Link to="#features-recruiter">AI CV Parsing</Link>
                            <Link to="#features-recruiter">Semantic Matching</Link>
                            <Link to="#features-recruiter">Gemini Interview</Link>
                        </div>
                        <div className="footer-link-group">
                            <p className="footer-link-group-title">Dành cho Ứng viên</p>
                            <Link to="#features-candidate">AI CV Builder</Link>
                            <Link to="#features-candidate">Phân tích Kỹ năng</Link>
                            <Link to="#features-candidate">Gợi ý Việc làm</Link>
                        </div>
                        <div className="footer-link-group">
                            <p className="footer-link-group-title">Legal & Support</p>
                            <Link to="/terms">Điều khoản</Link>
                            <Link to="/privacy">Bảo mật</Link>
                            <Link to="/about">Hỗ trợ C2SE.04</Link>
                        </div>
                    </div>
                </div>
                
                <div className="footer-bottom-corporate">
                    <div className="footer-info-block-premium">
                        <p>Đồ án Capstone 2 - Đại học Duy Tân</p>
                        <p>C2SE.04 Team - &copy; 2026 CareCV. All rights reserved.</p>
                    </div>
                    <div className="footer-social-icons">
                        <Users size={18}/>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;