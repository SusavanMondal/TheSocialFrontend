import React, { useState } from 'react';
import { Mail, Lock, User, Eye, EyeOff, Sparkles, Users, MessageCircle } from 'lucide-react';

// Reusable Input Component
const Input = ({ icon: Icon, type = "text", placeholder, value, onChange, showPassword, onTogglePassword }) => {
  return (
    <div className="relative">
      <div className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
        <Icon size={20} />
      </div>
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        className="w-full bg-gray-800/50 border border-gray-700 rounded-xl pl-12 pr-12 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all duration-200"
        aria-label={placeholder}
      />
      {onTogglePassword && (
        <button
          type="button"
          onClick={onTogglePassword}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-300 transition-colors"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
      )}
    </div>
  );
};

// Reusable Button Component
const Button = ({ children, onClick, variant = "primary" }) => {
  const baseStyles = "w-full py-3.5 rounded-xl font-semibold transition-all duration-200 focus:outline-none focus:ring-4";
  const variants = {
    primary: "bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 text-white focus:ring-rose-500/30 shadow-lg shadow-rose-500/30",
    secondary: "bg-gray-800/50 hover:bg-gray-800 text-white border border-gray-700 focus:ring-gray-700/30"
  };
  
  return (
    <button
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]}`}
    >
      {children}
    </button>
  );
};

// Main Authentication Component
const TheSocialAuth = () => {
  // State management
  const [isSignUp, setIsSignUp] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: ''
  });

  // Toggle between Sign In and Sign Up
  const toggleMode = () => {
    setIsSignUp(!isSignUp);
    setShowPassword(false);
    setFormData({ email: '', username: '', password: '' });
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(isSignUp ? 'Sign Up' : 'Sign In', formData);
    alert(`${isSignUp ? 'Account created' : 'Signed in'} successfully!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-900 via-neutral-900 to-zinc-900 flex items-center justify-center p-4">
      {/* Main Authentication Card */}
      <div className="w-full max-w-6xl bg-gray-900/50 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-800 overflow-hidden">
        <div className="flex flex-col md:flex-row min-h-[600px]">
          
          {/* LEFT SIDE - Form Section */}
          <div className="w-full md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
            {/* Logo and Header */}
            <div className="mb-8">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-xl flex items-center justify-center">
                  <Sparkles className="text-white" size={24} />
                </div>
                <h1 className="text-3xl font-bold text-white">TheSocial</h1>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">
                {isSignUp ? 'Create your account' : 'Welcome back'}
              </h2>
              <p className="text-gray-400">
                {isSignUp ? 'Join our community today' : 'Sign in to continue'}
              </p>
            </div>

            {/* Form Section */}
            <div className="space-y-4">
              {/* Email Input */}
              <Input
                icon={Mail}
                type="email"
                placeholder="Email address"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />

              {/* Username Input - Only for Sign Up */}
              {isSignUp && (
                <div className="animate-fade-in">
                  <Input
                    icon={User}
                    type="text"
                    placeholder="Username"
                    value={formData.username}
                    onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                  />
                </div>
              )}

              {/* Password Input */}
              <Input
                icon={Lock}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                showPassword={showPassword}
                onTogglePassword={() => setShowPassword(!showPassword)}
              />

              {/* Forgot Password - Only for Sign In */}
              {!isSignUp && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-sm text-rose-400 hover:text-rose-300 transition-colors"
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {/* Submit Button */}
              <Button variant="primary" onClick={handleSubmit}>
                {isSignUp ? 'Create Account' : 'Sign In'}
              </Button>

              {/* Divider */}
              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-700"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-gray-900/50 text-gray-400">or continue with</span>
                </div>
              </div>

              {/* Social Login Buttons */}
              <div className="grid grid-cols-2 gap-4">
                <Button variant="secondary">
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                    </svg>
                    Google
                  </span>
                </Button>
                <Button variant="secondary">
                  <span className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 2C6.477 2 2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.879V14.89h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.989C18.343 21.129 22 16.99 22 12c0-5.523-4.477-10-10-10z"/>
                    </svg>
                    Facebook
                  </span>
                </Button>
              </div>
            </div>

            {/* Toggle Mode Link */}
            <div className="mt-6 text-center">
              <p className="text-gray-400">
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                  onClick={toggleMode}
                  className="text-rose-400 hover:text-rose-300 font-semibold transition-colors"
                >
                  {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
              </p>
            </div>
          </div>

          {/* RIGHT SIDE - Image/Marketing Panel (Hidden on mobile, shown on tablet+) */}
          <div className="hidden md:flex md:w-1/2 bg-gradient-to-br from-rose-600 via-pink-600 to-orange-600 p-12 flex-col justify-center items-center text-white relative overflow-hidden rounded-r-3xl">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>
            
            {/* Content Container */}
            <div className="relative z-10 text-center max-w-md">
              {/* Icon */}
              <div className="mb-6 flex justify-center">
                {isSignUp ? (
                  <div key="signup-icon" className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center animate-fade-in animate-slide-in">
                    <Users size={40} />
                  </div>
                ) : (
                  <div key="signin-icon" className="w-20 h-20 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center animate-fade-in animate-slide-in">
                    <MessageCircle size={40} />
                  </div>
                )}
              </div>

              {/* Title and Description - Animate on toggle */}
              <h3 key={isSignUp ? 'signup-title' : 'signin-title'} className="text-4xl font-bold mb-4 animate-fade-in animate-slide-in">
                {isSignUp ? 'Join TheSocial' : 'Welcome Back'}
              </h3>
              <p key={isSignUp ? 'signup-desc' : 'signin-desc'} className="text-xl text-rose-100 mb-8 animate-fade-in animate-slide-in">
                {isSignUp 
                  ? 'Connect, share, and grow your social world.' 
                  : 'Your friends and conversations are waiting.'}
              </p>

              {/* Feature List */}
              <div key={isSignUp ? 'signup-features' : 'signin-features'} className="space-y-4 text-left">
                {isSignUp ? (
                  <>
                    <div className="flex items-start gap-3 animate-fade-in animate-slide-in">
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-rose-50">Connect with friends and make new ones</p>
                    </div>
                    <div className="flex items-start gap-3 animate-fade-in animate-slide-in" style={{animationDelay: '0.1s'}}>
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-rose-50">Share your moments and stories</p>
                    </div>
                    <div className="flex items-start gap-3 animate-fade-in animate-slide-in" style={{animationDelay: '0.2s'}}>
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-rose-50">Join communities that match your interests</p>
                    </div>
                  </>
                ) : (
                  <>
                    <div className="flex items-start gap-3 animate-fade-in animate-slide-in">
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-rose-50">Continue your conversations</p>
                    </div>
                    <div className="flex items-start gap-3 animate-fade-in animate-slide-in" style={{animationDelay: '0.1s'}}>
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-rose-50">Catch up on what you've missed</p>
                    </div>
                    <div className="flex items-start gap-3 animate-fade-in animate-slide-in" style={{animationDelay: '0.2s'}}>
                      <div className="w-6 h-6 bg-white/20 rounded-lg flex items-center justify-center shrink-0 mt-0.5">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <p className="text-rose-50">Stay connected with your network</p>
                    </div>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Custom CSS for animations */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in {
          from { transform: translateX(12px); }
          to { transform: translateX(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.36s ease-out forwards;
        }
        .animate-slide-in {
          animation: slide-in 0.36s cubic-bezier(.2,.9,.2,1) forwards;
        }
      `}</style>
    </div>
  );
};

export default TheSocialAuth;