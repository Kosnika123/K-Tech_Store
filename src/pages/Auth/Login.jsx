import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { supabase } from '../../lib/supabase';
import { LuEye, LuEyeOff, LuChevronLeft } from 'react-icons/lu';
import { FcGoogle } from 'react-icons/fc';
import { FaFacebook } from 'react-icons/fa';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) throw error;

      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", data.user.id)
        .single();

      if (profileError) throw profileError;
      navigate(profile.role === "admin" ? "/admin/dashboard" : "/dashboard");
    } catch (err) {
      setError(err.message || 'Invalid login credentials');
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = async (provider) => {
    try {
      const { error } = await supabase.auth.signInWithOAuth({ provider });
      if (error) throw error;
    } catch (err) {
      setError(`Failed to connect to ${provider}`);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      backgroundColor: '#f8fafc', // Soft slate background
      padding: '1.5rem',
      fontFamily: '"Inter", system-ui, -apple-system, sans-serif'
    },
    card: {
      width: '100%',
      maxWidth: '440px',
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.05), 0 8px 10px -6px rgba(0, 0, 0, 0.05)',
      padding: '2.5rem',
      border: '1px solid #f1f5f9'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    title: {
      fontSize: '1.875rem',
      fontWeight: '700',
      color: '#0f172a',
      letterSpacing: '-0.025em',
      marginBottom: '0.5rem'
    },
    subtitle: {
      color: '#64748b',
      fontSize: '0.875rem'
    },
    label: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#334155',
      marginBottom: '0.5rem'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      backgroundColor: '#ffffff',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: '1rem',
      transition: 'all 0.2s ease',
      outline: 'none',
      boxSizing: 'border-box'
    },
    inputGroup: {
      marginBottom: '1.25rem',
      position: 'relative'
    },
    button: {
      width: '100%',
      backgroundColor: '#0f172a', // Clean black/dark slate for professional look
      color: 'white',
      fontWeight: '600',
      padding: '0.75rem',
      borderRadius: '8px',
      border: 'none',
      cursor: loading ? 'not-allowed' : 'pointer',
      fontSize: '0.95rem',
      marginTop: '0.5rem',
      transition: 'opacity 0.2s'
    },
    dividerContainer: {
      display: 'flex',
      alignItems: 'center',
      margin: '1.5rem 0',
      color: '#94a3b8',
      fontSize: '0.75rem',
      textTransform: 'uppercase',
      letterSpacing: '0.05em'
    },
    dividerLine: {
      flex: 1,
      height: '1px',
      backgroundColor: '#e2e8f0'
    },
    socialGroup: {
      display: 'flex',
      gap: '0.75rem',
      marginBottom: '1.5rem'
    },
    socialBtn: {
      flex: 1,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem',
      padding: '0.625rem',
      border: '1px solid #e2e8f0',
      borderRadius: '8px',
      backgroundColor: '#fff',
      cursor: 'pointer',
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#334155',
      transition: 'background-color 0.2s'
    },
    footerLink: {
      fontSize: '0.875rem',
      color: '#64748b',
      textDecoration: 'none',
      fontWeight: '500'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.header}>
          <h2 style={styles.title}>Sign in</h2>
          <p style={styles.subtitle}>Enter your details to access your account</p>
        </div>

        {error && (
          <div style={{ backgroundColor: '#fef2f2', color: '#dc2626', padding: '0.75rem', borderRadius: '8px', fontSize: '0.875rem', marginBottom: '1.25rem', border: '1px solid #fee2e2' }}>
            {error}
          </div>
        )}

        <div style={styles.socialGroup}>
          <button style={styles.socialBtn} onClick={() => handleSocialLogin('google')}>
            <FcGoogle size={20} /> Google
          </button>
          <button style={styles.socialBtn} onClick={() => handleSocialLogin('facebook')}>
            <FaFacebook size={20} color="#1877F2" /> Facebook
          </button>
        </div>

        <div style={styles.dividerContainer}>
          <div style={styles.dividerLine}></div>
          <span style={{ margin: '0 10px' }}>or continue with email</span>
          <div style={styles.dividerLine}></div>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email address</label>
            <input
              type="email"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={styles.input}
              required
            />
          </div>

          <div style={styles.inputGroup}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <label style={styles.label}>Password</label>
              <Link to="/forgot-password" style={{ ...styles.footerLink, color: '#2563eb', fontSize: '0.75rem' }}>
                Forgot?
              </Link>
            </div>
            <div style={{ position: 'relative' }}>
              <input
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={{ ...styles.input, paddingRight: '45px' }}
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8' }}
              >
                {showPassword ? <LuEyeOff size={18} /> : <LuEye size={18} />}
              </button>
            </div>
          </div>

          <button type="submit" disabled={loading} style={styles.button}>
            {loading ? 'Authenticating...' : 'Sign in'}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem', color: '#64748b' }}>
          New here? <Link to="/signup" style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '600' }}>Create an account</Link>
        </p>

        <button 
          onClick={() => navigate(-1)} 
          style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: '#94a3b8', fontSize: '0.875rem', cursor: 'pointer', margin: '1rem auto 0' }}
        >
          <LuChevronLeft size={16}/> Go back
        </button>
      </div>
    </div>
  );
};

export default Login;