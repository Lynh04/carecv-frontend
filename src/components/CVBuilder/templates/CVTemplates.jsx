// src/components/CVBuilder/templates/CVTemplates.jsx
// =========================================================================
// THƯ VIỆN GỒM 6 MẪU CV CAO CẤP DÀNH CHO CÁC NGÀNH NGHỀ KHÁC NHAU
// =========================================================================
import React from 'react';

// 1. MẪU HIỆN ĐẠI (MODERN IT) - Khuyên dùng: CNTT, Phần mềm
export const ModernITTemplate = ({ data, themeColor, currentUser }) => (
  <div className="cv-a4-paper" style={{ padding: 0, display: 'flex', fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif' }}>
    <div style={{ width: '35%', backgroundColor: '#0f172a', color: '#f8fafc', padding: '40px 24px' }}>
      
      {/* ĐÃ SỬA: Hiển thị Avatar thay vì chữ cái đầu tiên, kèm crossOrigin */}
      <div style={{ width: '100px', height: '100px', borderRadius: '16px', backgroundColor: themeColor, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '36px', fontWeight: 'bold', marginBottom: '24px', overflow: 'hidden' }}>
        {currentUser?.avatar_url ? (
            <img 
                src={currentUser.avatar_url} 
                alt="Avatar" 
                crossOrigin="anonymous" 
                style={{ width: '100%', height: '100%', objectFit: 'cover' }} 
            />
        ) : (
            data.personal.fullName.charAt(0).toUpperCase()
        )}
      </div>

      <h2 style={{ fontSize: '16px', textTransform: 'uppercase', color: themeColor, borderBottom: `2px solid ${themeColor}`, paddingBottom: '8px', marginBottom: '16px' }}>Liên hệ</h2>
      <div style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '12px', opacity: 0.9, marginBottom: '32px' }}>
        <span>{data.personal.phone}</span><span>{data.personal.email}</span><span>{data.personal.address}</span><span>{data.personal.links}</span>
      </div>
      <h2 style={{ fontSize: '16px', textTransform: 'uppercase', color: themeColor, borderBottom: `2px solid ${themeColor}`, paddingBottom: '8px', marginBottom: '16px' }}>Tech Stack</h2>
      <p style={{ fontSize: '12px', lineHeight: 1.8 }}>{data.skills}</p>
    </div>
    <div style={{ width: '65%', padding: '40px 32px', backgroundColor: 'white', color: '#334155' }}>
      <h1 style={{ fontSize: '32px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', margin: '0 0 8px 0' }}>{data.personal.fullName}</h1>
      <h2 style={{ fontSize: '18px', fontWeight: '600', color: themeColor, margin: '0 0 24px 0' }}>{data.personal.jobTitle}</h2>
      {data.summary && (<div style={{ marginBottom: '24px' }}><p style={{ fontSize: '13px', lineHeight: 1.6 }}>{data.summary}</p></div>)}
      <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '16px' }}>Kinh nghiệm</h3>
      {data.experience.map(exp => (
        <div key={exp.id} style={{ marginBottom: '16px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><h4 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{exp.role}</h4><span style={{ fontSize: '12px', color: themeColor, fontWeight: '600' }}>{exp.startDate} - {exp.endDate}</span></div>
          <div style={{ fontSize: '13px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>{exp.company}</div>
          <div style={{ fontSize: '12px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{exp.description}</div>
        </div>
      ))}
      <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#0f172a', textTransform: 'uppercase', borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', margin: '24px 0 16px 0' }}>Học vấn</h3>
      {data.education.map(edu => (
        <div key={edu.id} style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}><h4 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{edu.degree}</h4><span style={{ fontSize: '12px', color: themeColor, fontWeight: '600' }}>{edu.startDate} - {edu.endDate}</span></div>
          <div style={{ fontSize: '12px', color: '#64748b' }}>{edu.school} {edu.gpa && `• GPA: ${edu.gpa}`}</div>
        </div>
      ))}
    </div>
  </div>
);

// CÁC MẪU CÒN LẠI GIỮ NGUYÊN (Vẫn nhận currentUser phòng trường hợp sau này bạn muốn thêm ảnh cho chúng)
export const StandardTemplate = ({ data, themeColor, currentUser }) => (
  <div className="cv-a4-paper" style={{ padding: '40px', fontFamily: '"Times New Roman", Times, serif', color: '#000' }}>
    <div style={{ textAlign: 'center', borderBottom: `2px solid ${themeColor}`, paddingBottom: '16px', marginBottom: '24px' }}>
      <h1 style={{ fontSize: '28px', fontWeight: 'bold', textTransform: 'uppercase', margin: '0 0 8px 0' }}>{data.personal.fullName}</h1>
      <h2 style={{ fontSize: '16px', fontStyle: 'italic', margin: '0 0 12px 0' }}>{data.personal.jobTitle}</h2>
      <div style={{ fontSize: '12px', display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap' }}>
        <span>{data.personal.phone}</span> | <span>{data.personal.email}</span> | <span>{data.personal.address}</span>
      </div>
    </div>
    {data.summary && (<div style={{ marginBottom: '20px' }}><h3 style={{ fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold', backgroundColor: '#f1f5f9', padding: '4px 8px', marginBottom: '8px' }}>Tóm tắt</h3><p style={{ fontSize: '12px', lineHeight: 1.5, margin: 0 }}>{data.summary}</p></div>)}
    <div style={{ marginBottom: '20px' }}><h3 style={{ fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold', backgroundColor: '#f1f5f9', padding: '4px 8px', marginBottom: '12px' }}>Kinh nghiệm làm việc</h3>
      {data.experience.map(exp => (
        <div key={exp.id} style={{ marginBottom: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}><strong style={{ fontSize: '13px' }}>{exp.role} - {exp.company}</strong><span style={{ fontSize: '12px' }}>{exp.startDate} tới {exp.endDate}</span></div>
          <div style={{ fontSize: '12px', lineHeight: 1.5, whiteSpace: 'pre-line', marginTop: '4px' }}>{exp.description}</div>
        </div>
      ))}
    </div>
    <div style={{ marginBottom: '20px' }}><h3 style={{ fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold', backgroundColor: '#f1f5f9', padding: '4px 8px', marginBottom: '12px' }}>Học vấn</h3>
      {data.education.map(edu => (
        <div key={edu.id} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div><strong style={{ fontSize: '13px' }}>{edu.degree}</strong><br/><span style={{ fontSize: '12px' }}>{edu.school} {edu.gpa && `(GPA: ${edu.gpa})`}</span></div>
          <span style={{ fontSize: '12px' }}>{edu.startDate} - {edu.endDate}</span>
        </div>
      ))}
    </div>
    <div><h3 style={{ fontSize: '14px', textTransform: 'uppercase', fontWeight: 'bold', backgroundColor: '#f1f5f9', padding: '4px 8px', marginBottom: '8px' }}>Kỹ năng</h3><p style={{ fontSize: '12px', lineHeight: 1.5, margin: 0 }}>{data.skills}</p></div>
  </div>
);

export const CreativeTemplate = ({ data, themeColor, currentUser }) => (
  <div className="cv-a4-paper" style={{ padding: 0, display: 'flex', fontFamily: '"Montserrat", sans-serif' }}>
    <div style={{ width: '40%', backgroundColor: themeColor, color: 'white', padding: '40px 24px', clipPath: 'polygon(0 0, 100% 0, 85% 100%, 0% 100%)' }}>
      <h1 style={{ fontSize: '28px', fontWeight: '900', textTransform: 'uppercase', margin: '0 0 8px 0', lineHeight: 1.1 }}>{data.personal.fullName}</h1>
      <h2 style={{ fontSize: '14px', fontWeight: '500', margin: '0 0 32px 0', letterSpacing: '1px' }}>{data.personal.jobTitle}</h2>
      <h3 style={{ fontSize: '14px', borderBottom: '2px solid rgba(255,255,255,0.5)', paddingBottom: '4px', marginBottom: '16px' }}>PROFILE</h3>
      <p style={{ fontSize: '11px', lineHeight: 1.6, marginBottom: '32px' }}>{data.summary}</p>
      <h3 style={{ fontSize: '14px', borderBottom: '2px solid rgba(255,255,255,0.5)', paddingBottom: '4px', marginBottom: '16px' }}>CONTACT</h3>
      <div style={{ fontSize: '11px', display: 'flex', flexDirection: 'column', gap: '8px' }}><span>{data.personal.phone}</span><span>{data.personal.email}</span><span>{data.personal.address}</span></div>
    </div>
    <div style={{ width: '60%', padding: '40px 24px 40px 0', backgroundColor: 'white', color: '#1e293b' }}>
      <h3 style={{ fontSize: '18px', fontWeight: '800', color: themeColor, marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{width: '24px', height: '4px', background: themeColor}}></span>EXPERIENCE</h3>
      {data.experience.map(exp => (
        <div key={exp.id} style={{ marginBottom: '20px', paddingLeft: '16px', borderLeft: `2px solid ${themeColor}` }}>
          <h4 style={{ fontSize: '14px', fontWeight: '800', margin: 0 }}>{exp.role}</h4>
          <div style={{ fontSize: '12px', fontWeight: '600', color: '#64748b', marginBottom: '8px' }}>{exp.company} | {exp.startDate} - {exp.endDate}</div>
          <div style={{ fontSize: '11px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{exp.description}</div>
        </div>
      ))}
      <h3 style={{ fontSize: '18px', fontWeight: '800', color: themeColor, margin: '32px 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{width: '24px', height: '4px', background: themeColor}}></span>EDUCATION</h3>
      {data.education.map(edu => (
        <div key={edu.id} style={{ marginBottom: '12px', paddingLeft: '16px', borderLeft: `2px solid ${themeColor}` }}>
          <h4 style={{ fontSize: '13px', fontWeight: '800', margin: 0 }}>{edu.degree}</h4>
          <div style={{ fontSize: '11px', color: '#64748b' }}>{edu.school} | {edu.startDate} - {edu.endDate}</div>
        </div>
      ))}
      <h3 style={{ fontSize: '18px', fontWeight: '800', color: themeColor, margin: '32px 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><span style={{width: '24px', height: '4px', background: themeColor}}></span>SKILLS</h3>
      <p style={{ fontSize: '12px', paddingLeft: '16px' }}>{data.skills}</p>
    </div>
  </div>
);

export const SolidTemplate = ({ data, themeColor, currentUser }) => (
  <div className="cv-a4-paper" style={{ padding: '32px', fontFamily: 'Arial, sans-serif', borderTop: `16px solid ${themeColor}` }}>
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', borderBottom: '2px solid #cbd5e1', paddingBottom: '16px', marginBottom: '24px' }}>
      <div>
        <h1 style={{ fontSize: '32px', fontWeight: '900', color: '#0f172a', margin: '0 0 8px 0', textTransform: 'uppercase' }}>{data.personal.fullName}</h1>
        <h2 style={{ fontSize: '16px', color: themeColor, fontWeight: 'bold', margin: 0, textTransform: 'uppercase' }}>{data.personal.jobTitle}</h2>
      </div>
      <div style={{ textAlign: 'right', fontSize: '11px', color: '#475569', lineHeight: 1.5 }}>
        <div>{data.personal.phone}</div><div>{data.personal.email}</div><div>{data.personal.address}</div>
      </div>
    </div>
    {data.summary && (<div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '14px', fontWeight: 'bold', color: themeColor, textTransform: 'uppercase', marginBottom: '8px' }}>Hồ sơ Năng lực</h3><p style={{ fontSize: '12px', lineHeight: 1.6, color: '#334155' }}>{data.summary}</p></div>)}
    <div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '14px', fontWeight: 'bold', color: themeColor, textTransform: 'uppercase', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '16px' }}>Kinh nghiệm Chuyên môn</h3>
      {data.experience.map(exp => (
        <div key={exp.id} style={{ display: 'flex', marginBottom: '16px' }}>
          <div style={{ width: '25%', fontSize: '12px', fontWeight: 'bold', color: '#475569' }}>{exp.startDate} - {exp.endDate}</div>
          <div style={{ width: '75%' }}><div style={{ fontSize: '14px', fontWeight: 'bold', color: '#0f172a' }}>{exp.role}</div><div style={{ fontSize: '12px', fontStyle: 'italic', color: '#64748b', marginBottom: '8px' }}>{exp.company}</div><div style={{ fontSize: '12px', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{exp.description}</div></div>
        </div>
      ))}
    </div>
    <div style={{ display: 'flex', gap: '24px' }}>
      <div style={{ flex: 1 }}><h3 style={{ fontSize: '14px', fontWeight: 'bold', color: themeColor, textTransform: 'uppercase', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>Trình độ Học vấn</h3>
        {data.education.map(edu => (
          <div key={edu.id} style={{ marginBottom: '12px' }}><div style={{ fontSize: '13px', fontWeight: 'bold' }}>{edu.degree}</div><div style={{ fontSize: '11px', color: '#64748b' }}>{edu.school} | {edu.startDate} - {edu.endDate}</div></div>
        ))}
      </div>
      <div style={{ flex: 1 }}><h3 style={{ fontSize: '14px', fontWeight: 'bold', color: themeColor, textTransform: 'uppercase', borderBottom: '1px solid #cbd5e1', paddingBottom: '4px', marginBottom: '12px' }}>Kỹ năng Kỹ thuật</h3><p style={{ fontSize: '12px', lineHeight: 1.6 }}>{data.skills}</p></div>
    </div>
  </div>
);

export const MinimalTemplate = ({ data, themeColor, currentUser }) => (
  <div className="cv-a4-paper" style={{ padding: '40px', fontFamily: '"Inter", sans-serif', backgroundColor: '#fafafa' }}>
    <h1 style={{ fontSize: '24px', fontWeight: '600', color: themeColor, textAlign: 'center', letterSpacing: '2px', marginBottom: '4px' }}>{data.personal.fullName}</h1>
    <h2 style={{ fontSize: '13px', color: '#64748b', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '24px' }}>{data.personal.jobTitle}</h2>
    <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '32px' }}>
      <div>
        <div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '12px', fontWeight: 'bold', borderBottom: `1px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>Thông tin</h3><div style={{ fontSize: '11px', color: '#475569', display: 'flex', flexDirection: 'column', gap: '8px' }}><span>{data.personal.phone}</span><span>{data.personal.email}</span><span>{data.personal.address}</span></div></div>
        <div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '12px', fontWeight: 'bold', borderBottom: `1px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>Kỹ năng</h3><p style={{ fontSize: '11px', lineHeight: 1.6, color: '#475569' }}>{data.skills}</p></div>
        <div><h3 style={{ fontSize: '12px', fontWeight: 'bold', borderBottom: `1px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>Học vấn</h3>
          {data.education.map(edu => (
            <div key={edu.id} style={{ marginBottom: '12px' }}><div style={{ fontSize: '11px', fontWeight: 'bold' }}>{edu.degree}</div><div style={{ fontSize: '10px', color: '#64748b' }}>{edu.school}</div><div style={{ fontSize: '10px', color: '#94a3b8' }}>{edu.startDate} - {edu.endDate}</div></div>
          ))}
        </div>
      </div>
      <div>
        <div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '12px', fontWeight: 'bold', borderBottom: `1px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>Giới thiệu</h3><p style={{ fontSize: '12px', lineHeight: 1.6, color: '#334155' }}>{data.summary}</p></div>
        <div><h3 style={{ fontSize: '12px', fontWeight: 'bold', borderBottom: `1px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '12px', textTransform: 'uppercase' }}>Kinh nghiệm</h3>
          {data.experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '13px', fontWeight: '600', margin: '0 0 4px 0' }}>{exp.role}</h4>
              <div style={{ fontSize: '11px', color: themeColor, fontWeight: '500', marginBottom: '8px' }}>{exp.company} | {exp.startDate} - {exp.endDate}</div>
              <div style={{ fontSize: '12px', lineHeight: 1.6, color: '#475569', whiteSpace: 'pre-line' }}>{exp.description}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export const ElegantTemplate = ({ data, themeColor, currentUser }) => (
  <div className="cv-a4-paper" style={{ padding: '40px', fontFamily: '"Georgia", serif', border: `8px solid ${themeColor}` }}>
    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
      <h1 style={{ fontSize: '36px', fontWeight: 'normal', color: themeColor, margin: '0 0 8px 0' }}>{data.personal.fullName}</h1>
      <h2 style={{ fontSize: '14px', letterSpacing: '2px', color: '#475569', margin: '0 0 16px 0' }}>{data.personal.jobTitle}</h2>
      <div style={{ fontSize: '12px', color: '#64748b' }}>{data.personal.phone} • {data.personal.email} • {data.personal.address}</div>
    </div>
    <div style={{ display: 'flex', gap: '32px' }}>
      <div style={{ flex: 2 }}>
        {data.summary && (<div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '16px', color: themeColor, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '12px' }}>Hồ sơ</h3><p style={{ fontSize: '13px', lineHeight: 1.6, color: '#334155' }}>{data.summary}</p></div>)}
        <div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '16px', color: themeColor, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '12px' }}>Kinh nghiệm</h3>
          {data.experience.map(exp => (
            <div key={exp.id} style={{ marginBottom: '16px' }}>
              <div style={{ fontSize: '14px', fontWeight: 'bold', color: '#0f172a' }}>{exp.role}</div>
              <div style={{ fontSize: '12px', fontStyle: 'italic', color: '#64748b', marginBottom: '8px' }}>{exp.company} ({exp.startDate} - {exp.endDate})</div>
              <div style={{ fontSize: '13px', lineHeight: 1.6, color: '#334155', whiteSpace: 'pre-line' }}>{exp.description}</div>
            </div>
          ))}
        </div>
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ marginBottom: '24px' }}><h3 style={{ fontSize: '16px', color: themeColor, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '12px' }}>Học vấn</h3>
          {data.education.map(edu => (
            <div key={edu.id} style={{ marginBottom: '16px' }}><div style={{ fontSize: '13px', fontWeight: 'bold', color: '#0f172a' }}>{edu.degree}</div><div style={{ fontSize: '12px', color: '#64748b' }}>{edu.school}</div><div style={{ fontSize: '12px', fontStyle: 'italic', color: '#94a3b8' }}>{edu.startDate} - {edu.endDate}</div></div>
          ))}
        </div>
        <div><h3 style={{ fontSize: '16px', color: themeColor, borderBottom: '1px solid #e2e8f0', paddingBottom: '8px', marginBottom: '12px' }}>Kỹ năng</h3><p style={{ fontSize: '13px', lineHeight: 1.6, color: '#334155' }}>{data.skills}</p></div>
      </div>
    </div>
  </div>
);