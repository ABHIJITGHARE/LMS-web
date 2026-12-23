import { useState, useEffect } from 'react';
import { getMyCertificates, getMyEnrollments, generateCertificate } from '../services/api';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';
import Message from '../components/Message';

const CertificatesPage = () => {
  const { user } = useAuth();
  const [certs, setCerts]           = useState([]);
  const [eligible, setEligible]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [generating, setGenerating] = useState('');
  const [success, setSuccess]       = useState('');
  const [error, setError]           = useState('');

  useEffect(() => {
    const load = async () => {
      try {
        const [{ data: c }, { data: enr }] = await Promise.all([getMyCertificates(), getMyEnrollments()]);
        setCerts(c);
        // Eligible = completed but no cert yet
        const certCourseIds = c.map(ce => ce.course._id);
        setEligible(enr.filter(e => e.isCompleted && !certCourseIds.includes(e.course._id)));
      } catch {} finally { setLoading(false); }
    };
    load();
  }, []);

  const handleGenerate = async (courseId) => {
    try {
      setGenerating(courseId);
      const { data } = await generateCertificate(courseId);
      setCerts(prev => [...prev, data]);
      setEligible(prev => prev.filter(e => e.course._id !== courseId));
      setSuccess('Certificate generated successfully!');
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to generate certificate');
    } finally { setGenerating(''); }
  };

  if (loading) return <Loader />;

  return (
    <div className="certs-page">
      <div className="certs-header">
        <h1>🏆 My Certificates</h1>
        <p>Your achievements and certifications</p>
      </div>

      {success && <Message type="success">{success}</Message>}
      {error   && <Message type="error">{error}</Message>}

      {/* Eligible for certificate */}
      {eligible.length > 0 && (
        <div className="eligible-section">
          <h2>🎯 Ready to Claim</h2>
          <div className="eligible-grid">
            {eligible.map(e => (
              <div key={e._id} className="eligible-card">
                <div className="ec-icon">🎓</div>
                <div className="ec-info">
                  <h3>{e.course?.title}</h3>
                  <p>Course completed! Claim your certificate now.</p>
                </div>
                <button
                  className="btn-primary"
                  onClick={() => handleGenerate(e.course._id)}
                  disabled={generating === e.course._id}
                >
                  {generating === e.course._id ? 'Generating...' : '🏆 Claim Certificate'}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Earned Certificates */}
      <div className="certs-grid">
        {certs.length === 0 && eligible.length === 0 ? (
          <div className="empty-certs">
            <div className="empty-icon">🏆</div>
            <h3>No certificates yet</h3>
            <p>Complete a course to earn your first certificate!</p>
          </div>
        ) : (
          certs.map(cert => (
            <div key={cert._id} className="cert-card">
              <div className="cert-seal">🏅</div>
              <div className="cert-body">
                <p className="cert-presents">This certifies that</p>
                <h2 className="cert-name">{user?.name}</h2>
                <p className="cert-completed">has successfully completed</p>
                <h3 className="cert-course">{cert.course?.title}</h3>
                <div className="cert-meta">
                  <span className={`level-pill level-${cert.course?.level?.toLowerCase()}`}>{cert.course?.level}</span>
                  <span className="cert-date">{new Date(cert.issuedAt).toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="cert-id">
                  <span>Certificate ID:</span>
                  <code>{cert.certificateId?.slice(0, 16)}...</code>
                </div>
              </div>
              <div className="cert-footer">
                <span className="verified-badge">✅ Verified</span>
                <button className="btn-outline btn-sm" onClick={() => {
                  navigator.clipboard.writeText(cert.certificateId);
                  alert('Certificate ID copied!');
                }}>📋 Copy ID</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default CertificatesPage;
