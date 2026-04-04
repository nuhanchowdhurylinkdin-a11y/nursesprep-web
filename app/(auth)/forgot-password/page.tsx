"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CircleQuestionMark,
  Eye,
  EyeOff,
  Lock,
  Mail,
  MailCheck,
} from "lucide-react";
import Link from "next/link";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  useForgotPasswordMutation,
  useResendOtpMutation,
  useVerifyForgotOtpMutation,
  useResetPasswordMutation,
} from "@/redux/features/api/auth/authApi";

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

const resetSchema = z.object({
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string().min(8, "Password must be at least 8 characters"),
}).refine((data) => data.newPassword === data.confirmPassword, {
  message: "Passwords don't match",
  path: ["confirmPassword"],
});

type ForgotForm = z.infer<typeof forgotSchema>;
type ResetForm = z.infer<typeof resetSchema>;

const VerifyOTP = ({
  email,
  onBack,
  onSuccess,
}: {
  email: string;
  onBack: () => void;
  onSuccess: () => void;
}) => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);
  const [verifyForgotOtp, { isLoading: isVerifying }] = useVerifyForgotOtpMutation();
  const [forgotPassword, { isLoading: isResending }] = useForgotPasswordMutation();

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleVerify = async () => {
    const code = otp.join("");
    if (code.length !== 6) {
      toast.error("Please enter the full 6-digit code");
      return;
    }

    try {
      const res = await verifyForgotOtp({ email, otp: code }).unwrap();
      if (res.success) {
        toast.success("OTP verified successfully!");
        onSuccess();
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Invalid code. Please try again.");
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        inputRefs.current[index - 1]?.focus();
        const newOtp = [...otp];
        newOtp[index - 1] = "";
        setOtp(newOtp);
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const paste = e.clipboardData.getData("text").trim();
    if (!/^\d{6}$/.test(paste)) return;
    const newOtp = paste.split("");
    setOtp(newOtp);
    inputRefs.current[5]?.focus();
  };

  const resendCode = async () => {
    try {
      await forgotPassword({ email }).unwrap();
      toast.success("New verification code sent to your email!");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to resend code.");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-16 mt-10 shadow md:min-w-lg mx-auto">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl">
          <MailCheck className="w-8 h-8 fill-primary text-white" strokeWidth={1} />
        </div>
      </div>

      <h2 className="text-xl md:text-3xl font-bold text-center mb-3">Confirm your identity</h2>
      <p className="text-center text-muted-foreground mb-10">
        We&apos;ve sent a 6-digit verification code to <strong>{email}</strong>. Please enter it below to reset your password.
      </p>

      <div className="flex gap-3 justify-center mb-10">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => { inputRefs.current[index] = el; }}
            type="tel"
            inputMode="numeric"
            maxLength={1}
            value={digit}
            onChange={(e) => handleOtpChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={handlePaste}
            className="md:w-12 w-10 h-12 md:h-14 text-center text-2xl border border-gray-300 rounded-2xl focus:border-primary focus:outline-none"
          />
        ))}
      </div>

      <Button variant="primary" size="lg" className="w-full mb-6" onClick={handleVerify} disabled={isVerifying}>
        {isVerifying ? "Verifying..." : "Verify & Continue"}
      </Button>

      <div className="text-center text-sm">
        Didn&apos;t receive the email?{" "}
        <button onClick={resendCode} disabled={isResending} className="text-primary font-medium hover:underline disabled:opacity-50">
          {isResending ? "Resending..." : "Resend Code"}
        </button>
      </div>
    </div>
  );
};

const ResetPasswordForm = ({ email }: { email: string }) => {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [resetPassword, { isLoading }] = useResetPasswordMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<ResetForm>({
    resolver: zodResolver(resetSchema),
  });

  const onSubmit = async (data: ResetForm) => {
    try {
      const res = await resetPassword({ 
        email, 
        newPassword: data.newPassword, 
        confirmPassword: data.confirmPassword 
      }).unwrap();
      
      if (res.success) {
        toast.success("Password reset successful! Please login.");
        router.push("/login");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <div className="bg-white rounded-3xl p-10 shadow">
      <div className="text-center mb-8">
        <div className="mx-auto w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-2xl">
          <Lock className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-3xl font-bold">New Password</h2>
        <p className="text-muted-foreground mt-3">
          Create a new password for your account.
        </p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <Input
          label="New Password"
          type={showPassword ? "text" : "password"}
          placeholder="Min. 8 characters"
          icon={<Lock className="w-5 h-5 text-gray-400" />}
          rightIcon={showPassword ? <EyeOff className="w-5 h-5 cursor-pointer" /> : <Eye className="w-5 h-5 cursor-pointer" />}
          onRightIconClick={() => setShowPassword(!showPassword)}
          error={errors.newPassword?.message}
          {...register("newPassword")}
        />

        <Input
          label="Confirm Password"
          type={showConfirmPassword ? "text" : "password"}
          placeholder="Re-type password"
          icon={<Lock className="w-5 h-5 text-gray-400" />}
          rightIcon={showConfirmPassword ? <EyeOff className="w-5 h-5 cursor-pointer" /> : <Eye className="w-5 h-5 cursor-pointer" />}
          onRightIconClick={() => setShowConfirmPassword(!showConfirmPassword)}
          error={errors.confirmPassword?.message}
          {...register("confirmPassword")}
        />

        <Button variant="primary" size="lg" className="w-full" disabled={isLoading}>
          {isLoading ? "Resetting..." : "Reset Password"}
        </Button>
      </form>
    </div>
  );
};

const ForgotPasswordPage = () => {
  const [step, setStep] = useState<"forgot" | "verify" | "reset">("forgot");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [forgotPassword] = useForgotPasswordMutation();

  const { register, handleSubmit, formState: { errors } } = useForm<ForgotForm>({
    resolver: zodResolver(forgotSchema),
  });

  const onForgotSubmit = async (data: ForgotForm) => {
    setIsLoading(true);
    try {
      const res = await forgotPassword({ email: data.email }).unwrap();
      if (res.success) {
        setEmail(data.email);
        setStep("verify");
        toast.success("Reset OTP sent! Please check your email.");
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to send reset link.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="flex justify-between fixed top-0 items-center mb-10">
        <div className="flex items-center justify-between px-6 w-screen gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
            </div>
            <span className="font-bold pl-1 xl:text-2xl tracking-tight flex text-foreground">
              NursePrep <span className="hidden xl:block md:ml-1"> Pro</span>
            </span>
          </div>
          <div className="flex gap-3 items-center">
            <p className="text-[#4C669A] hidden md:block">Already have an account?</p>
            <Link href="/login">
              <Button variant="ghost" size="sm" className="bg-primary/30 py-2! my-2 text-primary font-bold">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md mt-10">
        {step === "forgot" ? (
          <div className="bg-white rounded-3xl p-10 shadow">
            <div className="text-center mb-8">
              <div className="mx-auto w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-2xl">
                <Image src="/icons/auth/lock_reset.svg" alt="Lock" width={32} height={32} />
              </div>
              <h2 className="text-3xl font-bold">Forgot Password?</h2>
              <p className="text-muted-foreground mt-3">
                No worries! Enter the email address associated with your account, and we&apos;ll send you an OTP to reset your password.
              </p>
            </div>

            <form onSubmit={handleSubmit(onForgotSubmit)} className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                placeholder="nurse@hospital.com"
                icon={<Mail className="w-5 h-5 text-gray-400" />}
                error={errors.email?.message}
                {...register("email")}
              />
              <Button variant="primary" size="lg" className="w-full" disabled={isLoading}>
                {isLoading ? "Sending..." : "Send Reset OTP"}
              </Button>
            </form>

            <div className="text-center mt-8">
              <Link href="/login" className="text-primary flex items-center justify-center gap-2 hover:underline">
                <ArrowLeft className="w-5 h-5" /> Back to Login
              </Link>
            </div>
          </div>
        ) : step === "verify" ? (
          <VerifyOTP email={email} onBack={() => setStep("forgot")} onSuccess={() => setStep("reset")} />
        ) : (
          <ResetPasswordForm email={email} />
        )}
      </div>

      <div className="fixed bottom-0 h-12 right-0 left-0 w-full flex justify-center pb-4">
        <p className="text-sm text-muted-foreground">© 2024 NursePrep Pro. All rights reserved.</p>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
