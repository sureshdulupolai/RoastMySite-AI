import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { GlassCard } from '../../components/ui/GlassCard';
import { Input } from '../../components/common/Input';
import { Button } from '../../components/common/Button';
import { User, Mail, Lock, UserPlus } from 'lucide-react';

export function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      await register(name, email, password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Registration failed. Try a different email.');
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
              id="reg-name"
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
              id="reg-email"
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
              id="reg-password"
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
              <UserPlus className="w-4 h-4" />
              <span>Create Account</span>
            </Button>
          </form>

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

export default Register;
