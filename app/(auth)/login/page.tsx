"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import Input from "@/components/ui/Input";
import {
  Check,
  Eye,
  EyeOff,
  Lock,
  Mail,
  Shield,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { setCookie } from "@/utils/cookie";
import { useGoogleLoginMutation, useLoginMutation } from "@/redux/features/api/auth/authApi";
import { useAppDispatch } from "@/redux/store/hooks";
import { setAuth } from "@/redux/features/slice/authSlice";
import { requestNotificationPermission } from "@/hooks/useNotifications";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";

const loginSchema = z.object({
  email: z
    .string()
    .min(1, "Email is required")
    .email("Please enter a valid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export type LoginForm = z.infer<typeof loginSchema>;

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const [login, { isLoading: isLoginLoading }] = useLoginMutation();
  const [googleLogin, { isLoading: isGoogleLoginLoading }] = useGoogleLoginMutation();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginForm>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
    },
  });

  const onSubmit = async (data: LoginForm) => {
    setIsLoading(true);

    try {
      const res = await login(data).unwrap();
      console.log("login form ", data)
      const { access_token, refresh_token, ...user } = res.data;
      
      // Store tokens in cookies
      setCookie("accessToken", access_token);
      setCookie("refreshToken", refresh_token);

      dispatch(
        setAuth({
          accessToken: access_token,
        }),
      );

      await requestNotificationPermission(access_token)

      // Success case
      toast.success("Welcome back! Redirecting to dashboard...");

      setIsLoading(false);
      const rawCallbackUrl =
        typeof window !== "undefined"
          ? new URLSearchParams(window.location.search).get("callbackUrl")
          : null;
      const safeCallbackUrl =
        rawCallbackUrl && rawCallbackUrl.startsWith("/") && !rawCallbackUrl.startsWith("//")
          ? rawCallbackUrl
          : null;

      const role = (user as any)?.role as string | undefined;
      const defaultDashboard = role === "super_admin" ? "/admin" : "/user";

      setTimeout(() => {
        // Use full navigation so edge middleware consistently receives cookies.
        if (typeof window !== "undefined") {
          window.location.assign(safeCallbackUrl || defaultDashboard);
          return;
        }
        router.push(safeCallbackUrl || defaultDashboard);
      }, 1200);

      reset();
    } catch (error) {
      toast.error("Invalid email or password. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = () => {
    (async () => {
      if (isLoading || isLoginLoading || isGoogleLoginLoading) return;

      toast.loading("Connecting to Google...", { id: "google" });
      setIsLoading(true);

      try {
        const result = await signInWithPopup(auth, googleProvider);
        const idToken = await result.user.getIdToken();

        const res = await googleLogin({ idToken }).unwrap();
        const { access_token, refresh_token, ...user } = res.data;

        setCookie("accessToken", access_token);
        setCookie("refreshToken", refresh_token);

        dispatch(setAuth({ accessToken: access_token }));

        await requestNotificationPermission(access_token);

        const rawCallbackUrl =
          typeof window !== "undefined"
            ? new URLSearchParams(window.location.search).get("callbackUrl")
            : null;
        const safeCallbackUrl =
          rawCallbackUrl && rawCallbackUrl.startsWith("/") && !rawCallbackUrl.startsWith("//")
            ? rawCallbackUrl
            : null;

        const role = (user as any)?.role as string | undefined;
        const defaultDashboard = role === "super_admin" ? "/admin" : "/user";

        toast.success("Logged in with Google successfully!", { id: "google" });

        // Use full navigation so edge middleware consistently receives cookies.
        if (typeof window !== "undefined") {
          window.location.assign(safeCallbackUrl || defaultDashboard);
          return;
        }
        router.push(safeCallbackUrl || defaultDashboard);
      } catch (error: any) {
        const message =
          error?.data?.message ||
          error?.message ||
          "Google login failed. Please try again.";
        toast.error(message, { id: "google" });
      } finally {
        setIsLoading(false);
      }
    })();
  };

  const handleAppleLogin = () => {
    toast.loading("Connecting to Apple...", { id: "apple" });
    setIsLoading(false);
    setTimeout(() => {
      toast.success("Logged in with Apple successfully!", { id: "apple" });
      setTimeout(() => router.push("/user"), 800);
    }, 1200);
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Blue Section */}
      <div className="lg:w-5/12 bg-linear-to-b from-[#172B5E] via-[#172B5E] to-[#3150a3] text-white p-10 lg:p-16 flex-col hidden lg:flex">
        <div className="flex items-center gap-3">
          <Image src="/images/logo-white.png" alt="Logo" width={200} height={200} />
        </div>

        <div className="flex-1 flex flex-col mt-6">
          <h1 className="md:text-5xl font-bold leading-tight tracking-tighter mb-10">
            Empowering the next
            <br />
            generation of nurses.
          </h1>

          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="mt-1">
                <Check className="w-5 h-5 bg-white rounded-full p-0.5 text-black mx-auto" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Adaptive Learning</h3>
                <p className="text-blue-100">
                  Personalized study paths that adjust to your progress and weak
                  areas.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1">
                <Check className="w-5 h-5 bg-white rounded-full p-0.5 text-black mx-auto" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Comprehensive Question Bank
                </h3>
                <p className="text-blue-100">
                  Over 5,000+ NCLEX-style questions with detailed rationales.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="mt-1">
                <Check className="w-5 h-5 bg-white rounded-full p-0.5 text-black mx-auto" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Real-time Performance Analytics
                </h3>
                <p className="text-blue-100">
                  Visual insights into your exam readiness and content mastery.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-blue-200 text-sm  flex items-center gap-2 mt-auto pt-12">
          <ShieldCheck className="w-8 h-8 fill-gray-500 rounded-full p-0.5 text-primary border-none " />{" "}
          <span>Trusted by 50,000+ nursing students worldwide</span>
        </div>
      </div>

      {/* Right Login Form */}
      <div className="lg:w-7/12 bg-white p-8 lg:p-16 flex items-center justify-center">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h2 className="text-4xl font-bold text-gray-900">Welcome Back</h2>
            <p className="text-muted-foreground mt-2">
              Enter your details to access your dashboard
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={handleGoogleLogin}
              type="button"
              disabled={isLoading || isLoginLoading || isGoogleLoginLoading}
              className="flex items-center justify-center gap-3 border border-gray-300 hover:border-gray-400 py-3.5 rounded-2xl font-medium transition-all active:scale-[0.985]"
            >
              <Image
                src="/icons/socials/google.svg"
                alt="Google"
                width={20}
                height={20}
                className="h-5"
              />
              Google
            </button>

            {/* <button
              onClick={handleAppleLogin}
              className="flex items-center justify-center gap-3 border border-gray-300 hover:border-gray-400 py-3.5 rounded-2xl font-medium transition-all active:scale-[0.985]"
            >
              <Image
                src="/icons/socials/apple.svg"
                alt="Google"
                width={20}
                height={20}
                className="h-5"
              />
              Apple
            </button> */}
          </div>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm ">
              <span className="bg-white px-4 text-primary">Or email login</span>
            </div>
          </div>

          {/* Login Form */}
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6 relative"
          >
            <div>
              <Input
                label="Email Address"
                type="email"
                placeholder="nurse@prep-pro.com"
                icon={<Mail className="w-5 h-5" />}
                error={errors.email?.message}
                {...register("email")}
              />
            </div>
            <Link
              href="/forgot-password"
              className="absolute right-0 text-sm  text-primary hover:underline flex justify-end my-0"
            >
              Forgot password?
            </Link>
            <div>
              <Input
                label="Password"
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                icon={<Lock className="w-5 h-5" />}
                rightIcon={
                  showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )
                }
                onRightIconClick={() => setShowPassword(!showPassword)}
                error={errors.password?.message}
                {...register("password")}
              />
            </div>

            <Button disabled={isLoading} className="w-full bg-[#0A2558]!">
              {isLoading ? "Logging in..." : "Login to Dashboard"}
            </Button>
          </form>

          <div className="text-center mt-8">
            <p className="text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/signup"
                className="text-primary font-medium hover:underline"
              >
                Get started for free
              </Link>
            </p>
          </div>

          <div className="flex items-center justify-center gap-2 mt-10 text-xs text-muted-foreground">
            <span>Secure, HIPAA-compliant encryption</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
