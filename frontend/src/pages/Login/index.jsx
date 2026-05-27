import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { GooglePickerModal } from '../../components/common/GooglePickerModal';
import { Mail, Lock, LogIn, Info } from 'lucide-react';

export function Login() {
  const { login, loginWithGoogle } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [pickerOpen, setPickerOpen] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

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

  const handleGoogleSelect = async (account) => {
    setLoading(true);
    try {
      await loginWithGoogle(account);
      navigate(from, { replace: true });
    } catch (err) {
      setError('Google linking failed.');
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
          <Button
            onClick={() => setPickerOpen(true)}
            variant="glass"
            className="w-full h-11 flex items-center justify-center gap-2.5 text-slate-200 hover:text-white border-[#1e293b] hover:bg-white/10"
          >
            <svg className="w-4 h-4 mr-0.5" viewBox="0 0 24 24" fill="none">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                fill="#EA4335"
              />
            </svg>
            <span>Continue with Google</span>
          </Button>

          {/* Register switch */}
          <p className="text-xs font-sans text-slate-400 text-center mt-6">
            Don't have an account?{' '}
            <Link to="/register" className="text-[#8b5cf6] hover:underline font-semibold">
              Create one now
            </Link>
          </p>
        </GlassCard>

        {/* Credentials cheat sheet */}
        <div className="rounded-2xl border border-[#1e293b]/70 bg-[#0f172a]/30 backdrop-blur-xl p-4 flex gap-3 text-xs leading-relaxed font-sans text-slate-400 border-dashed">
          <Info className="w-5 h-5 text-[#06b6d4] flex-shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <h5 className="font-bold text-slate-300">Mock Accounts Quick Login</h5>
            <p>
              • User account: <span className="font-mono text-white select-all">user@roastmysite.ai</span> / <span className="font-mono text-white select-all">password123</span>
            </p>
            <p>
              • Admin account: <span className="font-mono text-white select-all">admin@roastmysite.ai</span> / <span className="font-mono text-white select-all">admin123</span>
            </p>
            <p className="text-[10px] text-slate-500 mt-1">
              * Or choose "Continue with Google" for full instant OAuth picker simulation.
            </p>
          </div>
        </div>
      </div>

      {/* Mock Google accounts selection popup */}
      <GooglePickerModal
        isOpen={pickerOpen}
        onClose={() => setPickerOpen(false)}
        onSelectAccount={handleGoogleSelect}
      />
    </div>
  );
}

export default Login;
