import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, Lock, Eye, EyeOff, ArrowRight, User, Building, UserCheck } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import './SignupPage.css';

const SignupPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'candidate' as 'hr' | 'candidate'
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { signUp, signInWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      toast.error('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      await signUp(formData.email, formData.password, formData.name, formData.role);
      toast.success('Account created successfully!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Failed to create account');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    setLoading(true);
    try {
      await signInWithGoogle();
      toast.success('Successfully signed up with Google!');
      navigate('/dashboard');
    } catch (error: any) {
      toast.error(error.message || 'Failed to sign up with Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signup-page">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="signup-page__container"
      >
        <div className="signup-page__form-wrapper">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="signup-page__header"
          >
            <div className="signup-page__icon">
              <UserCheck />
            </div>
            <h1 className="signup-page__title">Create Account</h1>
            <p className="signup-page__subtitle">Join us to start scheduling interviews</p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            onSubmit={handleSubmit}
            className="signup-page__form"
          >
            <div className="signup-page__field">
              <label htmlFor="name" className="signup-page__label">
                <User className="signup-page__label-icon" />
                Full Name
              </label>
              <div className="signup-page__input-wrapper">
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  className="signup-page__input"
                  placeholder="Enter your full name"
                  required
                />
                <User className="signup-page__input-icon" />
              </div>
            </div>

            <div className="signup-page__field">
              <label htmlFor="email" className="signup-page__label">
                <Mail className="signup-page__label-icon" />
                Email Address
              </label>
              <div className="signup-page__input-wrapper">
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="signup-page__input"
                  placeholder="Enter your email"
                  required
                />
                <Mail className="signup-page__input-icon" />
              </div>
            </div>

            <div className="signup-page__field">
              <label htmlFor="role" className="signup-page__label">
                <UserCheck className="signup-page__label-icon" />
                I am a...
              </label>
              <div className="signup-page__role-selector">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFormData(prev => ({ ...prev, role: 'hr' }))}
                  className={`signup-page__role-option ${
                    formData.role === 'hr' ? 'signup-page__role-option--selected' : ''
                  }`}
                >
                  <Building />
                  <span className="signup-page__role-text">HR Manager</span>
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setFormData(prev => ({ ...prev, role: 'candidate' }))}
                  className={`signup-page__role-option ${
                    formData.role === 'candidate' ? 'signup-page__role-option--selected' : ''
                  }`}
                >
                  <User />
                  <span className="signup-page__role-text">Candidate</span>
                </motion.button>
              </div>
            </div>

            <div className="signup-page__field">
              <label htmlFor="password" className="signup-page__label">
                <Lock className="signup-page__label-icon" />
                Password
              </label>
              <div className="signup-page__input-wrapper">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={formData.password}
                  onChange={handleChange}
                  className="signup-page__input"
                  placeholder="Create a password"
                  required
                />
                <Lock className="signup-page__input-icon" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="signup-page__password-toggle"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            <div className="signup-page__field">
              <label htmlFor="confirmPassword" className="signup-page__label">
                <Lock className="signup-page__label-icon" />
                Confirm Password
              </label>
              <div className="signup-page__input-wrapper">
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showConfirmPassword ? 'text' : 'password'}
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="signup-page__input"
                  placeholder="Confirm your password"
                  required
                />
                <Lock className="signup-page__input-icon" />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="signup-page__password-toggle"
                >
                  {showConfirmPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={loading}
              className="signup-page__submit-btn"
            >
              {loading ? (
                <div className="signup-page__loading-spinner" />
              ) : (
                <>
                  Create Account
                  <ArrowRight />
                </>
              )}
            </motion.button>
          </motion.form>

          <div className="signup-page__divider">
            <div className="signup-page__divider-line">
              <span className="signup-page__divider-label">Or continue with</span>
            </div>
          </div>

          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleGoogleSignIn}
            disabled={loading}
            className="signup-page__google-btn"
          >
            <svg className="signup-page__google-icon" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="#34A853"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="#FBBC05"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="#EA4335"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Sign up with Google
          </motion.button>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="signup-page__footer"
          >
            <p className="signup-page__footer-text">
              Already have an account?{' '}
              <Link
                to="/login"
                className="signup-page__signin-link"
              >
                Sign in
              </Link>
            </p>
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
};

export default SignupPage; 