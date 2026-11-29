import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/context/AuthContext";
import QuickstoreLogo from "../assets/images/applogo.png";
import GoogleLogo from "../assets/images/google.svg";
import { toast } from "sonner";
import { Eye, EyeOff } from "lucide-react";

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default function Signup() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const { register, loginWithGoogle } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();

    if (trimmedName.length < 2) {
      toast.error("Name must be at least 2 characters");
      return;
    }
    if (trimmedName.length > 50) {
      toast.error("Name cannot exceed 50 characters");
      return;
    }

    if (!EMAIL_REGEX.test(trimmedEmail)) {
      toast.error("Please enter a valid email address");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }

    try {
      setLoading(true);
      await register(trimmedName, trimmedEmail, formData.password);
      toast.success("Account created successfully!");
      navigate("/");
    } catch (error) {
      const errorMsg =
        typeof error === "string"
          ? error
          : error?.response?.data?.message || error?.message || "Signup failed";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen overflow-hidden bg-zinc-50 pt-2">
      <div className="absolute inset-0 bg-gradient-to-br from-sky-100 via-blue-100 to-pink-100 animate-gradientSlow opacity-100" />
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-blue-500 rounded-full blur-3xl opacity-40 animate-floatSlow" />
      <div className="absolute top-1/3 -right-40 w-[28rem] h-[28rem] bg-pink-300 rounded-full blur-3xl opacity-35 animate-floatReverse" />
      <div className="absolute bottom-[-10rem] left-1/3 w-[30rem] h-[30rem] bg-emerald-200 rounded-full blur-3xl opacity-30 animate-floatSlow" />

      <div className="relative z-10 flex flex-col items-center">
        <img src={QuickstoreLogo} alt="Logo" className="w-36.5 mb-0 brightness-0"/>

        <div className="backdrop-blur-xl bg-white/90 rounded-md shadow-xl duration-300 hover:shadow-2xl">
          <Card className="w-[90vw] sm:w-[350px] border border-gray-300 rounded-md shadow-sm">
            <CardContent className="px-4">
              <h1 className="text-xl font-semibold mb-1.5">Create Account</h1>

              <form onSubmit={handleSubmit} className="flex flex-col gap-2">
                <div>
                  <label className="text-xs font-semibold">Your name</label>
                  <Input
                    type="text"
                    name="name"
                    placeholder="First and last name"
                    value={formData.name}
                    onChange={handleChange}
                    maxLength={50}
                    className="mt-1 border-gray-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold">Email</label>
                  <Input
                    type="email"
                    name="email"
                    placeholder="example@gmail.com"
                    value={formData.email}
                    onChange={handleChange}
                    maxLength={100}
                    className="mt-1 border-gray-400"
                    required
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold">Password</label>
                  <div className="relative mt-1">
                    <Input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      placeholder="At least 6 characters"
                      value={formData.password}
                      onChange={handleChange}
                      className="pr-10 border-gray-400"
                      required
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700 focus:outline-none"
                      aria-label={showPassword ? "Hide password" : "Show password"}
                    >
                      {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">
                    Passwords must be at least 6 characters.
                  </p>
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="bg-yellow-400 hover:bg-yellow-500 text-black font-medium mt-3 disabled:opacity-60"
                >
                  {loading ? "Creating account..." : "Continue"}
                </Button>
              </form>

              <p className="text-xs text-gray-600 mt-4">
                By creating an account, you agree to Quickstore’s{" "}
                <span className="text-blue-700 hover:underline cursor-pointer">
                  Conditions of Use
                </span>{" "}
                and{" "}
                <span className="text-blue-700 hover:underline cursor-pointer">
                  Privacy Notice
                </span>
                .
              </p>

              <div className="h-px bg-gray-300 my-4"></div>

              <p className="text-sm">
                Already have an account?{" "}
                <Link to="/login" className="text-blue-700 hover:underline">
                  Sign in
                </Link>
              </p>

              <div className="flex items-center my-2">
                <div className="grow h-px bg-gray-300"></div>
                <span className="shrink text-sm text-gray-500 px-3">or</span>
                <div className="grow h-px bg-gray-300"></div>
              </div>

              <Button
                variant="outline"
                onClick={loginWithGoogle}
                className="w-full ring-1 ring-gray-300"
              >
                <img src={GoogleLogo} className="w-4 h-4 mr-1" alt="Google" />
                Sign in with Google
              </Button>
            </CardContent>
          </Card>
        </div>

        <footer className="text-xs text-gray-500 mt-6 text-center">
          © {new Date().getFullYear()} Quickstore Shop | Built by Fahmaz Ashraf
        </footer>
      </div>
    </div>
  );
}
