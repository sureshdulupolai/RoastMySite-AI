// frontend/src/pages/RegisterAdmin/index.jsx

import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api/authApi';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { User, Mail, Lock, UserPlus, Key } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export function RegisterAdmin() {
  const { register, loginWithGoogle } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [secretKey, setSecretKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  // Sync ref with state to prevent stale closures inside async Google SSO callbacks
  const secretKeyRef = useRef(secretKey);
  useEffect(() => {
    secretKeyRef.current = secretKey;
  }, [secretKey]);

  useEffect(() => {
    let active = true;
    const initGoogle = async () => {
      try {
        const config = await authApi.getAuthConfig();
        if (config && config.googleClientId && window.google && active) {
          window.google.accounts.id.initialize({
            client_id: config.googleClientId,
            callback: async (response) => {
              const currentKey = secretKeyRef.current;
              if (!currentKey.trim()) {
                setError('System Access Key is required before Google SSO registration.');
                showToast('Please enter the System Access Key first.', 'error');
                return;
              }

              setLoading(true);
              try {
                // Register as Admin via Google SSO using the secret key
                await loginWithGoogle(response.credential, "admin", currentKey);
                navigate('/dashboard');
              } catch (err) {
                setError(err.message || 'Google admin registration failed.');
              } finally {
                setLoading(false);
              }
            }
          });
          
          window.google.accounts.id.renderButton(
            document.getElementById("google-admin-signup-btn"),
            { 
              theme: "filled_blue", 
              size: "large", 
              width: 382,
              shape: "pill",
              text: "signup_with"
            }
          );
        }
      } catch (err) {
        console.error("Failed to initialize Google Sign-In:", err);
      }
    };
    
    const timer = setTimeout(() => {
      initGoogle();
    }, 300);
    
    return () => {
      active = false;
      clearTimeout(timer);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    if (!secretKey.trim()) {
      setError('System Access Key is required for configuration.');
      return;
    }

    setLoading(true);
    try {
      // Register with role "admin" and the provided secret key
      await register(name, email, password, "admin", secretKey);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'System configuration failed. Check your access key.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Glow ambient lights */}
      <div className="absolute top-1/3 right-1/3 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-violet-500/10 to-transparent blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md flex flex-col gap-6 z-10">
        <GlassCard hover={false} glow={true} className="p-8 border-[#1e293b] shadow-2xl">
          <div className="flex flex-col items-center mb-6">
            <h1 className="text-2xl font-black font-sans text-white tracking-tight leading-none mb-1 text-center">
              Create an Account
            </h1>
            <p className="text-xs font-sans text-slate-400 text-center leading-relaxed">
              Start roasting and tracking website performance trends
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              id="reg-admin-name"
              type="text"
              placeholder="e.g. Alex Developer"
              label="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              icon={<User className="w-4 h-4 text-slate-500" />}
              required
              error={error && " "}
            />

            <Input
              id="reg-admin-email"
              type="email"
              placeholder="e.g. admin@roastmysite.ai"
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4 text-slate-500" />}
              required
              error={error && " "}
            />

            <Input
              id="reg-admin-password"
              type="password"
              placeholder="••••••••"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4 text-slate-500" />}
              required
              error={error && " "}
            />

            {/* Secret System Access Key field */}
            <Input
              id="reg-admin-secret"
              type="password"
              placeholder="System Access Key"
              label="System Access Key"
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              icon={<Key className="w-4 h-4 text-slate-500" />}
              required
              error={error}
            />

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-2 h-11"
            >
              <UserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </Button>
          </form>

          {/* Social login partition */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-[#1e293b]"></div>
            <span className="flex-shrink mx-4 text-[10px] font-sans text-slate-500 font-bold uppercase tracking-wider">Or</span>
            <div className="flex-grow border-t border-[#1e293b]"></div>
          </div>

          {/* Google Sign-in Trigger Container */}
          <div className="w-full flex justify-center mt-2 overflow-hidden rounded-xl">
            <div id="google-admin-signup-btn" className="w-full min-w-full"></div>
          </div>

          {/* Login switch */}
          <p className="text-xs font-sans text-slate-400 text-center mt-6">
            Already have an account?{' '}
            <Link to="/login" className="text-[#8b5cf6] hover:underline font-semibold">
              Sign In instead
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}

export default RegisterAdmin;
