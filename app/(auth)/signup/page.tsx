"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import { Eye, EyeOff, Check } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import Toggle from "@/components/ui/Toggle";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";
import { useGoogleLoginMutation, useSignupMutation } from "@/redux/features/api/auth/authApi";
import { auth, googleProvider } from "@/lib/firebase";
import { signInWithPopup } from "firebase/auth";
import { setCookie } from "@/utils/cookie";
import { useAppDispatch } from "@/redux/store/hooks";
import { setAuth } from "@/redux/features/slice/authSlice";
import { requestNotificationPermission } from "@/hooks/useNotifications";

const signupSchema = z.object({
  fullName: z.string().min(3, "Full name must be at least 3 characters"),
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(8, "Password must be at least 8 characters"),
  track: z.enum(["LPN", "RN"]),
});

type SignupForm = z.infer<typeof signupSchema>;

const SignupPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [programType, setProgramType] = useState("lpn");
  const router = useRouter();
  const dispatch = useAppDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: zodResolver(signupSchema),
    defaultValues: { track: "RN" },
  });

  const [signup] = useSignupMutation();
  const [googleLogin, { isLoading: isGoogleSignupLoading }] = useGoogleLoginMutation();

  const onSubmit = async (data: SignupForm) => {
    setIsLoading(true);
    try {
      await signup({
        fullName: data.fullName,
        email: data.email,
        password: data.password,
        reTypePassword: data.password,
        license_type: data.track,
        platform: "web",
      }).unwrap();

      toast.success(
        "Account created successfully! Redirecting to verification...",
      );

      // Redirect to verify page after successful signup
      setTimeout(() => {
        router.push(`/verify?email=${data.email}`);
      }, 1200);
    } catch (error: any) {
      toast.error(error?.data?.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleSignup = () => {
    (async () => {
      if (isLoading || isGoogleSignupLoading) return;

      toast.loading("Connecting with Google...", { id: "google" });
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

        toast.success("Signed up with Google successfully!", { id: "google" });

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
          "Google signup failed. Please try again.";
        toast.error(message, { id: "google" });
      } finally {
        setIsLoading(false);
      }
    })();
  };

  const handleAppleSignup = () => {
    toast.loading("Connecting with Apple...", { id: "apple" });
    setTimeout(() => {
      toast.success("Signed up with Apple successfully!", { id: "apple" });
      setTimeout(() => {
        router.push("/user");
      }, 800);
    }, 1200);
  };

  console.log("programType", programType);

  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-family-inter">
      {/* Left Dark Section */}
      <div className="lg:w-6/12 bg-[#0A192F] text-white p-10 lg:p-16 flex-col justify-center hidden lg:flex">
        <div className="flex items-center gap-3">
          <Image src="/images/logo-white.png" alt="Logo" width={200} height={200} />
        </div>

        <div className="flex flex-col   my-auto">
          <h1 className="text-5xl  font-bold leading-tight tracking-tighter mb-12">
            Empowering the next
            <br />
            generation of nurses.
          </h1>

          <div className="space-y-8 mb-auto">
            <div className="flex gap-4">
              <div className="mt-1">
                <div className="mt-1">
                  <Check className="w-5 h-5 bg-white rounded-full p-0.5 text-black mx-auto" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">Adaptive Learning</h3>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1">
                <div className="mt-1">
                  <Check className="w-5 h-5 bg-white rounded-full p-0.5 text-black mx-auto" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Comprehensive Question Bank
                </h3>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="mt-1">
                <div className="mt-1">
                  <Check className="w-5 h-5 bg-white rounded-full p-0.5 text-black mx-auto" />
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-lg">
                  Real-time Performance Analytics
                </h3>
              </div>
            </div>
          </div>
        </div>

        <div className="text-blue-200 text-sm  mt-auto pt-12">
          Trusted by 50,000+ nursing students worldwide
        </div>
      </div>

      {/* Right Signup Form */}
      <div className="lg:w-6/12 bg-white p-8  flex items-center justify-center">
        <div className="w-full max-w-xl">
          <div className="mb-10 text-center md:text-left">
            <h2 className="text-2xl  md:text-4xl font-bold">
              Create your account
            </h2>
            <p className="text-muted-foreground mt-1">
              Enter your details to start your journey
            </p>
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-1 gap-4 mb-4">
            <button
              onClick={handleGoogleSignup}
              type="button"
              disabled={isLoading || isGoogleSignupLoading}
              className="flex items-center cursor-pointer justify-center gap-3 border border-gray-300 hover:border-gray-400 py-3 rounded-2xl font-medium transition-all active:scale-[0.985]"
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
              onClick={handleAppleSignup}
              className="flex items-center cursor-pointer justify-center gap-3 border border-gray-300 hover:border-gray-400 py-3.5 rounded-2xl font-medium transition-all active:scale-[0.985]"
            >
              <Image
                src="/icons/socials/apple.svg"
                alt="Google"
                width={20}
                height={20}
                className="h-5"
              />{" "}
              Apple
            </button> */}
          </div>

          <div className="relative my-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-200"></div>
            </div>
            <div className="relative flex justify-center text-sm ">
              <span className="bg-white px-4 text-muted-foreground">
                OR EMAIL SIGN UP
              </span>
            </div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Input
              label="Full Name"
              type="text"
              placeholder="Jane Doe"
              //   icon={<User className="w-5 h-5 text-gray-400 cursor-pointer" />}
              error={errors.fullName?.message}
              {...register("fullName")}
            />

            <Input
              label="Email Address"
              type="email"
              placeholder="jane@example.com"
              //   icon={<Mail className="w-5 h-5 text-gray-400 cursor-pointer" />}
              error={errors.email?.message}
              {...register("email")}
            />

            <Input
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Minimum 8 characters"
              //   icon={<Lock className="w-5 h-5 text-gray-400 cursor-pointer" />}
              rightIcon={
                showPassword ? (
                  <EyeOff className="w-5 h-5 cursor-pointer" />
                ) : (
                  <Eye className="w-5 h-5 cursor-pointer" />
                )
              }
              onRightIconClick={() => setShowPassword(!showPassword)}
              error={errors.password?.message}
              {...register("password")}
            />

            <div>
              <label className="block text-sm  font-medium mb-3">
                I am studying for:
              </label>
              <Toggle
                value={programType}
                onChange={setProgramType}
                options={[
                  { label: "LPN", value: "lpn" },
                  { label: "RN", value: "rn" },
                ]}
                className=""
              />
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full py-5!  bg-black!"
              disabled={isLoading}
            >
              {isLoading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>

          <div className="text-center mt-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-primary font-medium hover:underline"
            >
              Log in
            </Link>
          </div>

          <div className="text-center text-xs text-muted-foreground mt-4">
            Secure, HIPAA-compliant encryption
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignupPage;
