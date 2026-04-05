// src/components/CVBuilder/templates/CreativeTemplate.jsx
import React from 'react';

const CreativeTemplate = ({ data, themeColor }) => {
  return (
    <div className="cv-a4-paper" style={{ padding: 0, display: 'flex', overflow: 'hidden' }}>
      
      {/* CỘT TRÁI (SIDEBAR) - Nền màu chủ đạo */}
      <div style={{ width: '35%', backgroundColor: themeColor, color: 'white', padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        <div style={{ textAlign: 'center', marginBottom: '16px' }}>
          {/* Vòng tròn Avatar giả lập */}
          <div style={{ width: '120px', height: '120px', borderRadius: '50%', backgroundColor: 'rgba(255,255,255,0.2)', border: '4px solid white', margin: '0 auto 16px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '40px', fontWeight: 'bold' }}>
            {data.personal.fullName.charAt(0)}
          </div>
          <h1 style={{ fontSize: '20px', fontWeight: '800', textTransform: 'uppercase', margin: '0 0 8px 0', lineHeight: 1.2 }}>{data.personal.fullName}</h1>
          <h2 style={{ fontSize: '14px', fontWeight: '500', opacity: 0.9, margin: 0 }}>{data.personal.jobTitle}</h2>
        </div>

        <div>
          <h3 style={{ fontSize: '14px', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '8px', marginBottom: '12px' }}>Liên hệ</h3>
          <div style={{ fontSize: '12px', display: 'flex', flexDirection: 'column', gap: '8px', opacity: 0.9 }}>
            <span>{data.personal.phone}</span>
            <span>{data.personal.email}</span>
            <span>{data.personal.address}</span>
            <span>{data.personal.links}</span>
          </div>
        </div>

        {data.skills && (
          <div>
            <h3 style={{ fontSize: '14px', textTransform: 'uppercase', borderBottom: '1px solid rgba(255,255,255,0.3)', paddingBottom: '8px', marginBottom: '12px' }}>Kỹ năng</h3>
            <p style={{ fontSize: '12px', lineHeight: 1.6, opacity: 0.9 }}>{data.skills}</p>
          </div>
        )}
      </div>

      {/* CỘT PHẢI (NỘI DUNG CHÍNH) - Nền trắng */}
      <div style={{ width: '65%', backgroundColor: 'white', padding: '32px', color: '#334155' }}>
        
        {data.summary && (
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: themeColor, textTransform: 'uppercase', borderBottom: `2px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '12px' }}>Tóm tắt</h3>
            <p style={{ fontSize: '12px', lineHeight: 1.6, margin: 0 }}>{data.summary}</p>
          </div>
        )}

        {data.experience.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: themeColor, textTransform: 'uppercase', borderBottom: `2px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '16px' }}>Kinh nghiệm làm việc</h3>
            {data.experience.map(exp => (
              <div key={exp.id} style={{ marginBottom: '16px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{exp.role}</h4>
                  <span style={{ fontSize: '11px', color: '#64748b', fontWeight: '500' }}>{exp.startDate} - {exp.endDate}</span>
                </div>
                <div style={{ fontSize: '12px', fontWeight: '600', color: themeColor, marginBottom: '8px' }}>{exp.company}</div>
                <div style={{ fontSize: '12px', lineHeight: 1.6, whiteSpace: 'pre-line', color: '#475569' }}>{exp.description}</div>
              </div>
            ))}
          </div>
        )}

        {data.education.length > 0 && (
          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: themeColor, textTransform: 'uppercase', borderBottom: `2px solid ${themeColor}`, paddingBottom: '4px', marginBottom: '16px' }}>Học vấn</h3>
            {data.education.map(edu => (
              <div key={edu.id} style={{ marginBottom: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                  <h4 style={{ fontSize: '14px', fontWeight: '700', color: '#0f172a', margin: 0 }}>{edu.degree}</h4>
                  <span style={{ fontSize: '11px', color: '#64748b', fontWeight: '500' }}>{edu.startDate} - {edu.endDate}</span>
                </div>
                <div style={{ fontSize: '12px', color: '#475569' }}>{edu.school} {edu.gpa && `• GPA: ${edu.gpa}`}</div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default CreativeTemplate;