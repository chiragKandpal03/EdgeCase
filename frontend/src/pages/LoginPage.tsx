import { useState, type FormEvent } from 'react';

export function LoginPage() {
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  const isLogin = mode === 'login';

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setMessage('Enter both email and password to continue.');
      return;
    }
    setMessage(
      isLogin
        ? 'Login UI ready — authentication API integration comes in a later week.'
        : 'Sign up UI ready — account creation API connects in a later week.',
    );
  };

  return (
    <section className="mx-auto flex max-w-md flex-col px-4 py-12 sm:px-6 sm:py-16">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-lg sm:p-8">
        <h1 className="text-2xl font-bold text-white">
          {isLogin ? 'Welcome Back' : 'Create Account'}
        </h1>
        <p className="mt-1 text-sm text-slate-400">
          {isLogin
            ? 'Sign in to track your DSA progress.'
            : 'Start practicing with hints and mock interviews.'}
        </p>

        <div className="mt-6 grid grid-cols-2 rounded-lg border border-slate-800 bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setMessage('');
            }}
            className={`rounded-md py-2 text-sm font-medium transition-colors ${
              isLogin ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Login
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('signup');
              setMessage('');
            }}
            className={`rounded-md py-2 text-sm font-medium transition-colors ${
              !isLogin ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
          {!isLogin && (
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-slate-300">
                Full Name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Your name"
                className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
              />
            </div>
          )}

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-300">
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="student@example.com"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-slate-300">
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="mt-1.5 w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-indigo-500 focus:outline-none"
            />
          </div>

          {isLogin && (
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() =>
                  setMessage('Password reset flow will be wired after backend auth setup.')
                }
                className="text-xs text-indigo-400 hover:text-indigo-300"
              >
                Forgot password?
              </button>
            </div>
          )}

          <button
            type="submit"
            className="mt-1 w-full rounded-lg bg-indigo-600 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-indigo-500"
          >
            Continue
          </button>

          {message && (
            <p className="rounded-lg border border-slate-800 bg-slate-950 px-3 py-2 text-center text-xs text-slate-300">
              {message}
            </p>
          )}
        </form>

        <p className="mt-6 text-center text-xs text-slate-400">
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <button
            type="button"
            onClick={() => {
              setMode(isLogin ? 'signup' : 'login');
              setMessage('');
            }}
            className="font-medium text-indigo-400 hover:text-indigo-300"
          >
            {isLogin ? 'Sign up' : 'Login'}
          </button>
        </p>
      </div>
    </section>
  );
}