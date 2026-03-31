import { useState } from "react";
import { User, Eye, EyeOff, Activity } from "lucide-react";

export function LoginCard() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div
      className="relative w-full max-w-[440px] mx-4"
      style={{ zIndex: 1 }}
    >
      <div
        className="bg-white/90 backdrop-blur-xl rounded-2xl overflow-hidden"
        style={{
          boxShadow:
            "0 20px 60px rgba(70, 85, 100, 0.1), 0 8px 24px rgba(0, 0, 0, 0.06)",
        }}
      >
        {/* Top accent bar */}
        <div
          className="h-1.5 w-full"
          style={{
            background: "linear-gradient(90deg, #465564, #008241, #2DB39E, #4EC6E0)",
          }}
        />

        <div className="px-10 pt-10 pb-10">
          {/* Logo / Title */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <Activity className="w-6 h-6" style={{ color: "#008241" }} />
              <h1
                className="tracking-wider"
                style={{ letterSpacing: "0.08em", color: "#465564" }}
              >
                PROJETO FILAS
              </h1>
            </div>
            <p className="tracking-wide" style={{ fontSize: "0.7rem", letterSpacing: "0.06em", color: "#8a95a2" }}>
              PLATAFORMA DE SIMULAÇÃO PARA PLANEJAMENTO
              <br />
              DE LEITOS HOSPITALARES
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Username */}
            <div>
              <label className="block mb-1.5" style={{ fontSize: "0.82rem", color: "#465564" }}>
                Usuário
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "#8a95a2" }} />
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Digite seu usuário"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2DB39E]/40 focus:border-[#2DB39E] transition-all"
                  style={{ backgroundColor: "#f3f5f7", borderColor: "#dcdcdc", color: "#333333" }}
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block mb-1.5" style={{ fontSize: "0.82rem", color: "#465564" }}>
                Senha
              </label>
              <div className="relative">
                <div className="absolute left-3.5 top-1/2 -translate-y-1/2">
                  <svg
                    className="w-4 h-4"
                    style={{ color: "#8a95a2" }}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                    <path d="M7 11V7a5 5 0 0110 0v4" />
                  </svg>
                </div>
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Digite sua senha"
                  className="w-full pl-10 pr-11 py-3 border rounded-lg placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#2DB39E]/40 focus:border-[#2DB39E] transition-all"
                  style={{ backgroundColor: "#f3f5f7", borderColor: "#dcdcdc", color: "#333333" }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 hover:opacity-80 transition-colors"
                  style={{ color: "#8a95a2" }}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
            </div>

            {/* Register link */}
            <div className="text-right">
              <a
                href="#"
                className="hover:opacity-80 transition-colors"
                style={{ fontSize: "0.8rem", color: "#2DB39E" }}
              >
                Não tem conta? <span className="underline">Registre-se</span>
              </a>
            </div>

            {/* Login button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-lg text-white tracking-wider transition-all hover:shadow-lg active:scale-[0.98]"
              style={{
                background: "linear-gradient(135deg, #008241, #0AB14B)",
                letterSpacing: "0.12em",
                boxShadow: "0 4px 14px rgba(0, 130, 65, 0.3)",
              }}
            >
              LOGIN
            </button>
          </form>
        </div>
      </div>

      {/* Subtle bottom text */}
      <p
        className="text-center mt-5"
        style={{ fontSize: "0.68rem", letterSpacing: "0.04em", color: "#8a95a2" }}
      >
        Simulador de Cenários para Filas e Ocupação Hospitalar
      </p>
    </div>
  );
}