import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useState } from "react";
import apiClient from "../api/axios";
import LoginPhoto from "@/assets/LoginPhoto.jpeg";
import DarkBackground from "@/assets/image.png";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Briefcase, UserSearch } from "lucide-react";

export function AuthPage() {
  const [role, setRole] = useState("job seeker");
  const [registerInput, setRegisterInput] = useState({ name: "", email: "", password: "", role: "job seeker" });
  const [loginInput, setLoginInput] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await apiClient.post("/user/login", loginInput);
      toast.success(response.data.message);
      navigate("/");
      window.location.reload();
    } catch (err) {
      toast.error(err.response?.data?.message || err.message);
    }
  };

  const handleRegister = async () => {
    try {
      const response = await apiClient.post("/user/register", registerInput);
      toast.success(response.data.message);
      navigate("/");
      window.location.reload();
    } catch (error) {
      toast.error(error.response?.data?.message || error.message);
    }
  };

  const handleRoleChange = (r) => {
    setRole(r);
    setRegisterInput((prev) => ({ ...prev, role: r }));
  };

  const handleInputChange = (e, formType) => {
    const { name, value } = e.target;
    if (formType === "login") {
      setLoginInput((prev) => ({ ...prev, [name]: value }));
    } else {
      setRegisterInput((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center overflow-hidden bg-[#08080c] bg-cover bg-center"
      style={{ backgroundImage: `url(${DarkBackground})` }}
    >
      
      <div className="absolute inset-0 bg-[#08080c]/85" />

      
      <div className="pointer-events-none absolute -left-40 -top-40 h-[550px] w-[550px] rounded-full bg-violet-500/10 blur-[130px]" />
      
      <div className="pointer-events-none absolute -bottom-40 -right-40 h-[450px] w-[450px] rounded-full bg-violet-400/8 blur-[110px]" />

      
      <div className="relative z-10 flex w-full max-w-3xl overflow-hidden rounded-2xl border border-white/9 shadow-[0_32px_80px_rgba(0,0,0,0.8)]">

        
        <div className="relative hidden w-[45%] flex-col overflow-hidden md:flex">
          <img src={LoginPhoto} alt="Auth visual" className="absolute inset-0 h-full w-full object-cover" />
          
          <div className="absolute inset-0 bg-gradient-to-t from-[#08080c] via-[#08080c]/50 to-transparent" />

          
          <div className="relative mt-auto p-8">
            <div className="mb-1 flex items-center gap-0 leading-none select-none">
              <span className="text-[1.6rem] font-black tracking-tight text-violet-400 [font-family:'Syne',sans-serif]">Skill</span>
              <span className="mx-[3px] mb-[3px] h-[6px] w-[6px] shrink-0 self-end rounded-full bg-violet-400 shadow-[0_0_10px_#a78bfa]" />
              <span className="text-[1.6rem] font-black tracking-tight text-[#f1f0f5] [font-family:'Syne',sans-serif]">Flow</span>
            </div>
            <p className="mt-2 text-[0.78rem] font-normal leading-relaxed text-white/35 [font-family:'Syne',sans-serif]">
              Where talent meets opportunity.
            </p>
          </div>
        </div>

        
        <div className="flex w-full flex-col justify-center bg-[#121218] p-8 md:w-[55%] md:p-10">

          <div className="mb-6 flex items-center gap-0 leading-none select-none md:hidden">
            <span className="text-[1.2rem] font-black tracking-tight text-violet-400 [font-family:'Syne',sans-serif]">Skill</span>
            <span className="mx-[3px] mb-[2px] h-[5px] w-[5px] shrink-0 self-end rounded-full bg-violet-400 shadow-[0_0_8px_#a78bfa]" />
            <span className="text-[1.2rem] font-black tracking-tight text-[#f1f0f5] [font-family:'Syne',sans-serif]">Flow</span>
          </div>

          <Tabs defaultValue="login" className="w-full">

            
            <TabsList className="mb-7 grid w-full grid-cols-2 rounded-xl border border-white/9 bg-white/4 p-1">
              <TabsTrigger
                value="login"
                className="rounded-lg text-[0.8rem] font-semibold text-white/35 transition-all [font-family:'Syne',sans-serif] data-[state=active]:bg-violet-400 data-[state=active]:text-[#0d0d10] data-[state=active]:shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_2px_12px_rgba(167,139,250,0.25)]"
              >
                Sign In
              </TabsTrigger>
              <TabsTrigger
                value="register"
                className="rounded-lg text-[0.8rem] font-semibold text-white/35 transition-all [font-family:'Syne',sans-serif] data-[state=active]:bg-violet-400 data-[state=active]:text-[#0d0d10] data-[state=active]:shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_2px_12px_rgba(167,139,250,0.25)]"
              >
                Register
              </TabsTrigger>
            </TabsList>

            {/* Login */}
            <TabsContent value="login" className="mt-0 flex min-h-[420px] flex-col justify-between">
              <div className="mb-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-violet-400/50 [font-family:'Syne',sans-serif]">
                Welcome back
              </div>
              <h2 className="mb-6 text-[1.35rem] font-black leading-tight tracking-tight text-white/90 [font-family:'Syne',sans-serif]">
                Sign in to your account
              </h2>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white/35 [font-family:'Syne',sans-serif]">
                    Email
                  </Label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={loginInput.email}
                    onChange={(e) => handleInputChange(e, "login")}
                    className="rounded-lg border-white/8 bg-white/4 text-[0.85rem] text-white/80 placeholder:text-white/20 focus:border-violet-400/50 focus-visible:ring-0 focus-visible:ring-offset-0 [font-family:'Syne',sans-serif]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white/35 [font-family:'Syne',sans-serif]">
                    Password
                  </Label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={loginInput.password}
                    onChange={(e) => handleInputChange(e, "login")}
                    className="rounded-lg border-white/8 bg-white/4 text-[0.85rem] text-white/80 placeholder:text-white/20 focus:border-violet-400/50 focus-visible:ring-0 focus-visible:ring-offset-0 [font-family:'Syne',sans-serif]"
                  />
                </div>
              </div>

              <button
                onClick={handleLogin}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-violet-400 py-3 text-[0.8rem] font-semibold text-[#0d0d10] shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_2px_16px_rgba(167,139,250,0.25)] transition-all hover:-translate-y-px hover:bg-violet-300 hover:shadow-[0_0_0_1px_rgba(167,139,250,0.6),0_4px_24px_rgba(167,139,250,0.35)] active:translate-y-0 [font-family:'Syne',sans-serif]"
              >
                Sign In
                <ArrowRight size={14} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </TabsContent>

            {/* ── REGISTER ── */}
            <TabsContent value="register" className="mt-0 flex min-h-[420px] flex-col justify-between">
              <div className="mb-1 text-[0.6rem] font-bold uppercase tracking-[0.12em] text-violet-400/50 [font-family:'Syne',sans-serif]">
                Get started
              </div>
              <h2 className="mb-6 text-[1.35rem] font-black leading-tight tracking-tight text-white/90 [font-family:'Syne',sans-serif]">
                Create your account
              </h2>

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white/35 [font-family:'Syne',sans-serif]">
                    Full Name
                  </Label>
                  <Input
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={registerInput.name}
                    onChange={(e) => handleInputChange(e, "register")}
                    className="rounded-lg border-white/8 bg-white/4 text-[0.85rem] text-white/80 placeholder:text-white/20 focus:border-violet-400/50 focus-visible:ring-0 focus-visible:ring-offset-0 [font-family:'Syne',sans-serif]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white/35 [font-family:'Syne',sans-serif]">
                    Email
                  </Label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    value={registerInput.email}
                    onChange={(e) => handleInputChange(e, "register")}
                    className="rounded-lg border-white/8 bg-white/4 text-[0.85rem] text-white/80 placeholder:text-white/20 focus:border-violet-400/50 focus-visible:ring-0 focus-visible:ring-offset-0 [font-family:'Syne',sans-serif]"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white/35 [font-family:'Syne',sans-serif]">
                    Password
                  </Label>
                  <Input
                    type="password"
                    name="password"
                    placeholder="••••••••"
                    value={registerInput.password}
                    onChange={(e) => handleInputChange(e, "register")}
                    className="rounded-lg border-white/8 bg-white/4 text-[0.85rem] text-white/80 placeholder:text-white/20 focus:border-violet-400/50 focus-visible:ring-0 focus-visible:ring-offset-0 [font-family:'Syne',sans-serif]"
                  />
                </div>

                
                <div className="space-y-1.5">
                  <Label className="text-[0.65rem] font-semibold uppercase tracking-[0.08em] text-white/35 [font-family:'Syne',sans-serif]">
                    I am a
                  </Label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => handleRoleChange("job seeker")}
                      className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-[0.78rem] font-semibold transition-all [font-family:'Syne',sans-serif] ${
                        role === "job seeker"
                          ? "border-violet-400/40 bg-violet-400/10 text-violet-300 shadow-[0_0_16px_rgba(167,139,250,0.1)]"
                          : "border-white/8 bg-transparent text-white/35 hover:border-white/15 hover:text-white/60"
                      }`}
                    >
                      <UserSearch size={13} />
                      Job Seeker
                    </button>
                    <button
                      onClick={() => handleRoleChange("recruiter")}
                      className={`flex items-center justify-center gap-2 rounded-lg border py-2.5 text-[0.78rem] font-semibold transition-all [font-family:'Syne',sans-serif] ${
                        role === "recruiter"
                          ? "border-violet-400/40 bg-violet-400/10 text-violet-300 shadow-[0_0_16px_rgba(167,139,250,0.1)]"
                          : "border-white/8 bg-transparent text-white/35 hover:border-white/15 hover:text-white/60"
                      }`}
                    >
                      <Briefcase size={13} />
                      Recruiter
                    </button>
                  </div>
                </div>
              </div>

              <button
                onClick={handleRegister}
                className="group flex w-full items-center justify-center gap-2 rounded-lg bg-violet-400 py-3 text-[0.8rem] font-semibold text-[#0d0d10] shadow-[0_0_0_1px_rgba(167,139,250,0.4),0_2px_16px_rgba(167,139,250,0.25)] transition-all hover:-translate-y-px hover:bg-violet-300 hover:shadow-[0_0_0_1px_rgba(167,139,250,0.6),0_4px_24px_rgba(167,139,250,0.35)] active:translate-y-0 [font-family:'Syne',sans-serif]"
              >
                Create Account
                <ArrowRight size={14} strokeWidth={2.5} className="transition-transform group-hover:translate-x-0.5" />
              </button>
            </TabsContent>

          </Tabs>

          
          <p className="mt-6 text-center text-[0.6rem] font-medium uppercase tracking-[0.08em] text-white/20 [font-family:'Syne',sans-serif]">
            SkillFlow © {new Date().getFullYear()}
          </p>
        </div>
      </div>
    </div>
  );
}