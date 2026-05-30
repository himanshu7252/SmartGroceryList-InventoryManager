import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      await register(formData);
      navigate('/dashboard');
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-shell">
      <section className="auth-card">
        <p className="eyebrow">Create your account</p>
        <h1>Register</h1>
        <p className="muted-text">Use one account to manage grocery stock, quantity updates, and alerts.</p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <label>
            Full Name
            <input name="name" type="text" value={formData.name} onChange={handleChange} placeholder="Your name" />
          </label>
          <label>
            Email
            <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="you@example.com" />
          </label>
          <label>
            Password
            <input name="password" type="password" value={formData.password} onChange={handleChange} placeholder="Minimum 6 characters" />
          </label>

          {error ? <p className="error-text">{error}</p> : null}

          <button type="submit" className="button button-primary" disabled={loading}>
            {loading ? 'Creating account...' : 'Register'}
          </button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </section>
    </main>
  );
};

export default RegisterPage;