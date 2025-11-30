import React, { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { useAuth, UserRole } from '../contexts/AuthContext';
import { Scale } from 'lucide-react';
import { motion } from 'motion/react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  mode: 'signin' | 'signup';
  canClose?: boolean;
}

export function AuthModal({ isOpen, onClose, mode: initialMode, canClose = true }: AuthModalProps) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup' | 'forgot'>(initialMode);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('citizen');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (mode === 'signin') {
        await signIn(email, password, role);
        onClose();
      } else if (mode === 'signup') {
        await signUp(name, email, password, role);
        onClose();
      } else if (mode === 'forgot') {
        // Handle forgot password
        alert('Password reset link sent to ' + email);
        setMode('signin');
      }
    } catch (error) {
      console.error('Authentication error:', error);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden border-4 border-orange-500"
      >
        {/* Tricolor Header */}
        <div className="h-3 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
        
        <div className="p-8">
          {/* Logo and Title */}
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <Scale className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-2xl mb-1">Samvidhaan Gyan</h1>
            <p className="text-sm text-gray-600">Constitutional Learning Platform</p>
          </div>

          {/* Form Title */}
          <div className="text-center mb-6">
            <h2 className="text-xl mb-2">
              {mode === 'signin' ? 'Welcome Back' : mode === 'signup' ? 'Create Account' : 'Reset Password'}
            </h2>
            <p className="text-sm text-gray-600">
              {mode === 'signin' 
                ? 'Sign in to continue your learning journey' 
                : mode === 'signup'
                ? 'Join us to start learning about the Constitution'
                : 'Enter your email to receive reset instructions'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === 'signup' && (
              <div>
                <Label htmlFor="name" className="text-gray-700">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  className="border-2 border-gray-200 focus:border-orange-500"
                />
              </div>
            )}
            <div>
              <Label htmlFor="email" className="text-gray-700">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="border-2 border-gray-200 focus:border-orange-500"
              />
            </div>
            {mode !== 'forgot' && (
              <div>
                <Label htmlFor="password" className="text-gray-700">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="border-2 border-gray-200 focus:border-orange-500"
                />
              </div>
            )}
            {mode !== 'forgot' && (
              <div>
                <Label htmlFor="role" className="text-gray-700">Select Your Role</Label>
                <Select value={role} onValueChange={(value) => setRole(value as UserRole)}>
                  <SelectTrigger className="border-2 border-gray-200 focus:border-orange-500">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="citizen">Citizen</SelectItem>
                    <SelectItem value="educator">Educator</SelectItem>
                    <SelectItem value="admin">Administrator</SelectItem>
                    <SelectItem value="legal-expert">Legal Expert</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
            <Button 
              type="submit" 
              className="w-full bg-gradient-to-r from-orange-500 to-green-500 hover:from-orange-600 hover:to-green-600 text-white" 
              disabled={loading}
            >
              {loading ? 'Loading...' : mode === 'signin' ? 'Sign In' : mode === 'signup' ? 'Sign Up' : 'Send Reset Link'}
            </Button>
          </form>

          {/* Footer Links */}
          <div className="mt-6 space-y-3">
            {mode === 'signin' && (
              <>
                <button
                  type="button"
                  onClick={() => setMode('forgot')}
                  className="text-sm text-orange-600 hover:text-orange-700 block text-center w-full"
                >
                  Forgot Password?
                </button>
                <div className="text-center text-sm text-gray-600">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={() => setMode('signup')}
                    className="text-orange-600 hover:text-orange-700"
                  >
                    Sign Up
                  </button>
                </div>
              </>
            )}
            {mode === 'signup' && (
              <div className="text-center text-sm text-gray-600">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="text-orange-600 hover:text-orange-700"
                >
                  Sign In
                </button>
              </div>
            )}
            {mode === 'forgot' && (
              <div className="text-center text-sm text-gray-600">
                Remember your password?{' '}
                <button
                  type="button"
                  onClick={() => setMode('signin')}
                  className="text-orange-600 hover:text-orange-700"
                >
                  Sign In
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Tricolor Footer */}
        <div className="h-3 bg-gradient-to-r from-orange-500 via-white to-green-500"></div>
      </motion.div>
    </div>
  );
}
