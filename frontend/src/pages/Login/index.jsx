import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { authApi } from '../../services/api/authApi';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { Mail, Lock, LogIn } from 'lucide-react';

export function Login() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  useEffect(() => {
    let active = true;
    const initGoogle = async () => {
      try {
        const config = await authApi.getAuthConfig();
        if (config && config.googleClientId && window.google && active) {
          window.google.accounts.id.initialize({
            client_id: config.googleClientId,
            callback: async (response) => {
              setLoading(true);
              try {
                // Real Google SSO JWT ID Token is sent to backend
                await loginWithGoogle(response.credential);
                navigate(from, { replace: true });
              } catch (err) {
                setError(err.message || 'Google authentication failed.');
              } finally {
                setLoading(false);
              }
            }
          });
          
          window.google.accounts.id.renderButton(
            document.getElementById("google-signin-btn"),
            { 
              theme: "filled_blue", 
              size: "large", 
              width: 382,
              shape: "pill",
              text: "continue_with"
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
    setLoading(true);
    try {
      await login(email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(err.message || 'Login failed. Please check credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-[#020617] flex items-center justify-center p-6 font-sans relative overflow-hidden">
      {/* Glow background decorations */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-violet-500/10 to-transparent blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-80 h-80 rounded-full bg-gradient-to-tr from-cyan-500/5 to-transparent blur-3xl pointer-events-none"></div>

      <div className="w-full max-w-md flex flex-col gap-6 z-10">
        <GlassCard hover={false} glow={true} className="p-8 border-[#1e293b] shadow-2xl">
          <div className="flex flex-col items-center mb-6">
            <h1 className="text-2xl font-black font-sans text-white tracking-tight leading-none mb-1 text-center">
              Welcome Back
            </h1>
            <p className="text-xs font-sans text-slate-400 text-center leading-relaxed">
              Login to roast and evaluate website designs in seconds
            </p>
          </div>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input
              id="login-email"
              type="email"
              placeholder="e.g. user@roastmysite.ai"
              label="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              icon={<Mail className="w-4 h-4 text-slate-500" />}
              required
              error={error && " "}
            />

            <Input
              id="login-password"
              type="password"
              placeholder="••••••••"
              label="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              icon={<Lock className="w-4 h-4 text-slate-500" />}
              required
              error={error}
            />

            <Button
              type="submit"
              variant="primary"
              loading={loading}
              className="w-full mt-2 h-11"
            >
              <LogIn className="w-4 h-4" />
              <span>Sign In</span>
            </Button>
          </form>

          {/* Social login partition */}
          <div className="relative flex py-4 items-center">
            <div className="flex-grow border-t border-[#1e293b]"></div>
            <span className="flex-shrink mx-4 text-[10px] font-sans text-slate-500 font-bold uppercase tracking-wider">Or</span>
            <div className="flex-grow border-t border-[#1e293b]"></div>
          </div>

          {/* Google Sign-in Trigger */}
          <div className="w-full flex justify-center mt-2 overflow-hidden rounded-xl">
            <div id="google-signin-btn" className="w-full min-w-full"></div>
          </div>

          {/* Register switch */}
          <p className="text-xs font-sans text-slate-400 text-center mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#8b5cf6] hover:underline font-semibold">
              Create one now
            </Link>
          </p>
        </GlassCard>
      </div>
    </div>
  );
}

export default Login;
