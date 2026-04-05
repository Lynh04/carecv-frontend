import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  BriefcaseBusiness, Users, CheckCircle2, ArrowRight, 
  MapPin, Star, Bookmark, LineChart, Sparkles, Plus, TrendingUp 
} from 'lucide-react';

const RecruiterDashboardTab = ({ currentUser, goToJobs, goToCandidates }) => {
  // STATE: Quản lý dữ liệu thống kê từ Database
  const [stats, setStats] = useState({
    total_jobs: 0,
    total_candidates: 0,
    high_match_candidates: 0
  });
  const [isLoading, setIsLoading] = useState(true);

  // FETCH DỮ LIỆU TỪ BACKEND
  useEffect(() => {
    if (currentUser?.id) {
      fetchStats();
    }
  }, [currentUser]);

  const fetchStats = async () => {
    try {
      const res = await axios.get(`http://127.0.0.1:8000/api/recruiter/dashboard-stats/${currentUser.id}`);
      setStats(res.data);
    } catch (error) {
      console.error("Không thể lấy dữ liệu thống kê:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', paddingBottom: '60px' }}>
      
      {/* 1. HERO BANNER - GIAO DIỆN SAAS HIỆN ĐẠI CỰC XỊN */}
      <div style={{ 
        background: 'linear-gradient(135deg, #0f172a 0%, #1e3a8a 50%, #3b82f6 100%)', 
        borderRadius: '24px', 
        padding: '56px 48px', 
        color: 'white', 
        marginBottom: '40px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxShadow: '0 20px 40px -15px rgba(30, 58, 138, 0.5)',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Hiệu ứng background nổi ánh sáng */}
        <div style={{ position: 'absolute', top: '-50%', right: '-10%', width: '500px', height: '500px', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }}></div>
        <div style={{ position: 'absolute', bottom: '-20%', left: '10%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.3) 0%, rgba(255,255,255,0) 70%)', borderRadius: '50%' }}></div>

        <div style={{ position: 'relative', zIndex: 1, maxWidth: '650px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px', background: 'rgba(255,255,255,0.15)', padding: '8px 16px', borderRadius: '20px', width: 'fit-content', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.2)' }}>
            <Sparkles size={16} color="#60a5fa" />
            <span style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.5px', color: '#bfdbfe' }}>ĐƯỢC HỖ TRỢ BỞI CARECV AI</span>
          </div>
          
          <h1 style={{ fontSize: '46px', fontWeight: 800, margin: '0 0 20px 0', lineHeight: 1.2, letterSpacing: '-1px' }}>
            Tìm ứng viên phù hợp <br/><span style={{ color: '#60a5fa' }}>nhanh hơn với AI</span>
          </h1>
          
          <p style={{ fontSize: '16px', color: '#e2e8f0', lineHeight: 1.6, marginBottom: '36px', opacity: 0.9 }}>
            Sử dụng công nghệ Trí tuệ nhân tạo để phân tích ngữ nghĩa, kết nối doanh nghiệp của bạn với những ứng viên sáng giá nhất một cách tự động, chính xác và tiết kiệm 80% thời gian lọc hồ sơ.
          </p>
          
          <div style={{ display: 'flex', gap: '16px' }}>
            {/* Sử dụng prop goToJobs của bạn */}
            <button 
              onClick={goToJobs} 
              style={{ background: 'white', color: '#0f172a', border: 'none', padding: '14px 28px', borderRadius: '12px', fontWeight: 700, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
            >
              <Plus size={18} /> Đăng tin tuyển dụng
            </button>
            
            {/* Sử dụng prop goToCandidates của bạn */}
            <button 
              onClick={goToCandidates} 
              style={{ background: 'rgba(255,255,255,0.1)', color: 'white', border: '1px solid rgba(255,255,255,0.3)', padding: '14px 28px', borderRadius: '12px', fontWeight: 600, fontSize: '15px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', backdropFilter: 'blur(10px)', transition: 'all 0.2s' }}
            >
              Xem ứng viên <ArrowRight size={18} />
            </button>
          </div>
        </div>

        {/* Khối hình ảnh giả lập (Mockup UI) bên phải banner */}
        <div style={{ position: 'relative', zIndex: 1, display: 'none', '@media(minWidth: 900px)': { display: 'block' } }}>
           <div style={{ background: 'rgba(255,255,255,0.1)', backdropFilter: 'blur(12px)', border: '1px solid rgba(255,255,255,0.2)', padding: '24px', borderRadius: '20px', width: '280px', transform: 'rotate(5deg)', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)' }}>
              <div style={{ display: 'flex', gap: '12px', marginBottom: '16px', alignItems: 'center' }}>
                 <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #34d399, #059669)' }}></div>
                 <div>
                    <div style={{ height: '8px', width: '80px', background: 'rgba(255,255,255,0.5)', borderRadius: '4px', marginBottom: '6px' }}></div>
                    <div style={{ height: '6px', width: '120px', background: 'rgba(255,255,255,0.3)', borderRadius: '4px' }}></div>
                 </div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.15)', padding: '12px', borderRadius: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                 <span style={{ fontSize: '12px', color: 'white', fontWeight: 600 }}>Điểm tương thích</span>
                 <span style={{ background: '#10b981', color: 'white', padding: '4px 8px', borderRadius: '8px', fontSize: '12px', fontWeight: 'bold' }}>92%</span>
              </div>
           </div>
        </div>
      </div>

      {/* 2. STATS CARDS - ĐỒNG BỘ DỮ LIỆU THẬT */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '48px' }}>
        
        <div onClick={goToJobs} style={{ background: 'white', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'transform 0.2s, boxShadow 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)' }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div style={{ background: '#eff6ff', padding: '12px', borderRadius: '12px' }}>
              <BriefcaseBusiness size={24} color="#2563eb" />
            </div>
            <div style={{ background: '#f8fafc', padding: '6px', borderRadius: '50%', color: '#94a3b8' }}><ArrowRight size={16}/></div>
          </div>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Tin tuyển dụng đang mở</div>
          <div style={{ fontSize: '40px', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
            {isLoading ? '...' : stats.total_jobs}
          </div>
        </div>

        <div onClick={goToCandidates} style={{ background: 'white', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', cursor: 'pointer', transition: 'transform 0.2s, boxShadow 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)' }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div style={{ background: '#fef3c7', padding: '12px', borderRadius: '12px' }}>
              <Users size={24} color="#d97706" />
            </div>
            <span style={{ background: '#ecfdf5', color: '#059669', fontSize: '12px', padding: '4px 10px', borderRadius: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}><TrendingUp size={12}/> Tăng</span>
          </div>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ứng viên đã nộp</div>
          <div style={{ fontSize: '40px', fontWeight: 800, color: '#0f172a', marginTop: '8px' }}>
            {isLoading ? '...' : stats.total_candidates}
          </div>
        </div>

        <div onClick={goToCandidates} style={{ background: 'white', padding: '24px', borderRadius: '20px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.05)', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden', cursor: 'pointer', transition: 'transform 0.2s, boxShadow 0.2s' }} onMouseOver={(e) => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0,0,0,0.1)' }} onMouseOut={(e) => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 10px 25px -5px rgba(0,0,0,0.05)' }}>
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '4px', background: 'linear-gradient(90deg, #10b981, #34d399)' }}></div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
            <div style={{ background: '#ecfdf5', padding: '12px', borderRadius: '12px' }}>
              <CheckCircle2 size={24} color="#059669" />
            </div>
            <span style={{ background: '#f1f5f9', color: '#475569', fontSize: '12px', padding: '4px 10px', borderRadius: '20px', fontWeight: 600 }}>Đề xuất bởi AI</span>
          </div>
          <div style={{ fontSize: '13px', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ứng viên phù hợp cao (&gt;70%)</div>
          <div style={{ fontSize: '40px', fontWeight: 800, color: '#0f172a', marginTop: '8px', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            {isLoading ? '...' : stats.high_match_candidates}
            {stats.total_candidates > 0 && (
              <span style={{ fontSize: '16px', color: '#94a3b8', fontWeight: 500 }}>
                / {stats.total_candidates}
              </span>
            )}
          </div>
        </div>

      </div>

      {/* 3. TÍNH NĂNG NỔI BẬT (BENTO GRID STYLE - 4 CỘT) */}
      <div style={{ textAlign: 'center', marginBottom: '32px' }}>
        <h2 style={{ fontSize: '28px', fontWeight: 800, color: '#0f172a', margin: '0 0 8px 0' }}>Tính năng AI đột phá</h2>
        <p style={{ color: '#64748b', fontSize: '16px' }}>Tối ưu quy trình tuyển dụng với công nghệ lõi hàng đầu</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '20px' }}>
        
        <div style={{ background: '#f8fafc', padding: '28px 20px', borderRadius: '20px', border: '1px solid #e2e8f0', transition: 'background 0.3s' }} onMouseOver={(e) => e.currentTarget.style.background = 'white'} onMouseOut={(e) => e.currentTarget.style.background = '#f8fafc'}>
          <div style={{ background: '#e0e7ff', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <MapPin size={22} color="#4f46e5" />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px 0' }}>AI lọc CV thông minh</h3>
          <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
            Tự động phân tích và trích xuất ngữ nghĩa từ hàng nghìn CV chỉ trong vài giây bằng công nghệ Word Embedding.
          </p>
        </div>

        <div style={{ background: '#f8fafc', padding: '28px 20px', borderRadius: '20px', border: '1px solid #e2e8f0', transition: 'background 0.3s' }} onMouseOver={(e) => e.currentTarget.style.background = 'white'} onMouseOut={(e) => e.currentTarget.style.background = '#f8fafc'}>
          <div style={{ background: '#fce7f3', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Star size={22} color="#e11d48" />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px 0' }}>Xếp hạng ứng viên</h3>
          <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
            Hệ thống chấm điểm Real-time và tự động đẩy các ứng viên xuất sắc nhất lên đầu danh sách chờ duyệt.
          </p>
        </div>

        <div style={{ background: '#f8fafc', padding: '28px 20px', borderRadius: '20px', border: '1px solid #e2e8f0', transition: 'background 0.3s' }} onMouseOver={(e) => e.currentTarget.style.background = 'white'} onMouseOut={(e) => e.currentTarget.style.background = '#f8fafc'}>
          <div style={{ background: '#fef3c7', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <Bookmark size={22} color="#d97706" />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px 0' }}>Giải thích minh bạch</h3>
          <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
            Kết hợp Gemini AI để chỉ ra chính xác điểm mạnh/yếu của ứng viên. Mọi điểm số đều có lý do rõ ràng.
          </p>
        </div>

        <div style={{ background: '#f8fafc', padding: '28px 20px', borderRadius: '20px', border: '1px solid #e2e8f0', transition: 'background 0.3s' }} onMouseOver={(e) => e.currentTarget.style.background = 'white'} onMouseOut={(e) => e.currentTarget.style.background = '#f8fafc'}>
          <div style={{ background: '#dcfce3', width: '44px', height: '44px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '16px' }}>
            <LineChart size={22} color="#059669" />
          </div>
          <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#0f172a', margin: '0 0 8px 0' }}>Phân tích thị trường</h3>
          <p style={{ color: '#475569', fontSize: '13px', lineHeight: 1.6, margin: 0 }}>
            Theo dõi xu hướng nộp hồ sơ, đánh giá chất lượng nguồn ứng viên để điều chỉnh Job Description kịp thời.
          </p>
        </div>

      </div>

    </div>
  );
};

export default RecruiterDashboardTab;