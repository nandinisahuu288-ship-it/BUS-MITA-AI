import { useState } from "react";
import {
  ArrowRight,
  Bus,
  Clock,
  Lock,
  Mail,
  MapPin,
  ShieldCheck,
  Smartphone,
  Sparkles,
  UserCheck,
} from "lucide-react";

const FEATURED_ROUTES = [
  { code: "10K", path: "RTC Complex → RK Beach", color: "bg-emerald-600" },
  { code: "900K", path: "RTC Complex → Bheemili", color: "bg-blue-600" },
  { code: "400N", path: "RTC Complex → Gajuwaka", color: "bg-indigo-600" },
  { code: "28A", path: "MVP Colony → Simhachalam", color: "bg-amber-600" },
];

export default function Login({ onLogin }) {
  const [role, setRole] = useState("passenger"); // "passenger" | "operator"
  const [authMethod, setAuthMethod] = useState("mobile"); // "mobile" | "email"

  // Empty defaults so users can enter their own details
  const [phone, setPhone] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [otp, setOtp] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (authMethod === "mobile" && !otpSent) {
      setOtpSent(true);
      return;
    }
    onLogin({
      name: role === "operator" ? "Depot Manager" : "Vizag Commuter",
      email: authMethod === "email" ? email : `+91 ${phone}`,
      role,
    });
  };

  const handleQuickDemo = (selectedRole) => {
    onLogin({
      name: selectedRole === "operator" ? "Depot Manager" : "Vizag Commuter",
      email: selectedRole === "operator" ? "manager@gmail.com" : "rider@gmail.com",
      role: selectedRole,
    });
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] text-slate-900 font-sans flex flex-col">
      {/* Top Minimal Brand Bar */}
      <header className="bg-white border-b border-slate-200 px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-sm">
            <Bus className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-base font-bold leading-none text-slate-900">BUS MITRA AI</h1>
            <p className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
              <MapPin className="w-3 h-3 text-emerald-600" /> Visakhapatnam Smart Transit
            </p>
          </div>
        </div>
      </header>

      {/* Main Split-Screen Layout */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-5 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* LEFT: Travel Brand & Trust Showcase */}
        <section className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold">
            <Sparkles className="w-3.5 h-3.5" /> Real-Time GPS &amp; AI Crowd Tracking
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-tight">
            Smarter, safer bus travel across{" "}
            <span className="text-emerald-600">Visakhapatnam</span>.
          </h2>

          <p className="text-sm text-slate-600 max-w-xl leading-relaxed">
            Check live satellite bus locations, see how crowded your bus is before you step out,
            estimate fares, and access 24/7 emergency safety support inside the app.
          </p>

          {/* Featured Vizag Route Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl">
            {FEATURED_ROUTES.map((r) => (
              <div
                key={r.code}
                className="bg-white border border-slate-200 rounded-xl p-3 flex items-center gap-3 shadow-sm"
              >
                <span
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-bold text-white flex items-center gap-1 shrink-0 ${r.color}`}
                >
                  <Bus className="w-3.5 h-3.5" /> {r.code}
                </span>
                <span className="text-xs font-semibold text-slate-700 truncate">{r.path}</span>
              </div>
            ))}
          </div>

          {/* Trust Pillars */}
          <div className="flex flex-wrap gap-5 pt-2 text-xs text-slate-600">
            <div className="flex items-center gap-1.5 font-medium">
              <ShieldCheck className="w-4 h-4 text-emerald-600" /> Women Safety &amp; SOS
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <Clock className="w-4 h-4 text-blue-600" /> Live Arrival Estimates
            </div>
            <div className="flex items-center gap-1.5 font-medium">
              <UserCheck className="w-4 h-4 text-amber-600" /> Crowd-Aware Seating
            </div>
          </div>
        </section>

        {/* RIGHT: Clean Sign-In Card */}
        <section className="lg:col-span-5">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-7 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Welcome back</h3>
              <p className="text-xs text-slate-500 mt-1">
                Sign in to track live buses or manage depot routes.
              </p>
            </div>

            {/* Role Toggle */}
            <div className="bg-[#F8F9FA] border border-slate-200 rounded-xl p-1 grid grid-cols-2 gap-1 text-xs">
              <button
                type="button"
                onClick={() => setRole("passenger")}
                className={`py-2 rounded-lg font-semibold transition ${
                  role === "passenger"
                    ? "bg-white text-emerald-700 shadow-sm border border-slate-200"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Passenger
              </button>
              <button
                type="button"
                onClick={() => setRole("operator")}
                className={`py-2 rounded-lg font-semibold transition ${
                  role === "operator"
                    ? "bg-white text-blue-700 shadow-sm border border-slate-200"
                    : "text-slate-500 hover:text-slate-800"
                }`}
              >
                Depot Manager
              </button>
            </div>

            {/* Auth Method Switch */}
            <div className="flex border-b border-slate-200 text-xs font-semibold">
              <button
                type="button"
                onClick={() => {
                  setAuthMethod("mobile");
                  setOtpSent(false);
                }}
                className={`flex-1 pb-2.5 flex items-center justify-center gap-1.5 border-b-2 transition ${
                  authMethod === "mobile"
                    ? "border-emerald-600 text-emerald-700"
                    : "border-transparent text-slate-400 hover:text-slate-700"
                }`}
              >
                <Smartphone className="w-3.5 h-3.5" /> Mobile OTP
              </button>
              <button
                type="button"
                onClick={() => setAuthMethod("email")}
                className={`flex-1 pb-2.5 flex items-center justify-center gap-1.5 border-b-2 transition ${
                  authMethod === "email"
                    ? "border-emerald-600 text-emerald-700"
                    : "border-transparent text-slate-400 hover:text-slate-700"
                }`}
              >
                <Mail className="w-3.5 h-3.5" /> Gmail Login
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {authMethod === "mobile" ? (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Mobile Number</label>
                    <div className="relative">
                      <span className="absolute left-3 top-2.5 text-xs font-bold text-slate-500">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        minLength={10}
                        maxLength={10}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter 10-digit mobile number"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-200 pl-11 pr-3 py-2.5 text-sm focus:outline-none focus:bg-white focus:border-emerald-600"
                      />
                    </div>
                  </div>

                  {otpSent && (
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-slate-700">
                        Enter OTP (Demo: 1234)
                      </label>
                      <input
                        type="text"
                        required
                        maxLength={6}
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                        placeholder="Enter OTP"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-200 px-3.5 py-2.5 text-sm tracking-widest font-bold focus:outline-none focus:bg-white focus:border-emerald-600"
                      />
                    </div>
                  )}
                </>
              ) : (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Gmail Address</label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="yourname@gmail.com"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-200 pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:bg-white focus:border-emerald-600"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700">Password</label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                      <input
                        type="password"
                        required
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Enter your password"
                        className="w-full rounded-xl bg-[#F8F9FA] border border-slate-200 pl-9 pr-3 py-2.5 text-sm focus:outline-none focus:bg-white focus:border-emerald-600"
                      />
                    </div>
                  </div>
                </>
              )}

              <button
                type="submit"
                className={`w-full py-2.5 rounded-xl text-white text-sm font-bold flex items-center justify-center gap-2 shadow-sm transition ${
                  role === "operator"
                    ? "bg-blue-600 hover:bg-blue-700"
                    : "bg-emerald-600 hover:bg-emerald-700"
                }`}
              >
                {authMethod === "mobile" && !otpSent ? "Send OTP" : "Continue to App"}
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Quick One-Click Demo Access */}
            <div className="pt-3 border-t border-slate-100 space-y-2">
              <p className="text-[11px] text-slate-400 text-center font-medium">
                Quick Demo Access
              </p>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => handleQuickDemo("passenger")}
                  className="py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Live Map Demo
                </button>
                <button
                  type="button"
                  onClick={() => handleQuickDemo("operator")}
                  className="py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  Analytics Demo
                </button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}