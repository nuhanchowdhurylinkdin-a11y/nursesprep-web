"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import {
  ArrowLeft,
  CircleQuestionMark,
  FileQuestion,
  Mail,
  MailCheck,
} from "lucide-react";
import Link from "next/link";

import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import Image from "next/image";
import BottomFooter from "@/components/pricing/BottomFooter";

const forgotSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
});

type ForgotForm = z.infer<typeof forgotSchema>;

const VerifyOTP = ({ email }: { email: string; onBack: () => void }) => {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const [isLoading, setIsLoading] = useState(false);
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move forward ONLY if value entered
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

    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1500));
      toast.success("Account verified successfully!");
      setTimeout(() => (window.location.href = "/dashboard"), 1000);
    } catch (err) {
      toast.error("Invalid code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (otp[index]) {
        // If current box has value → just clear it
        const newOtp = [...otp];
        newOtp[index] = "";
        setOtp(newOtp);
      } else if (index > 0) {
        // If empty → go to previous box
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

    // focus last input
    inputRefs.current[5]?.focus();
  };

  const resendCode = () => {
    toast.success("New verification code sent to your email!");
  };

  return (
    <div className="bg-white rounded-3xl p-6 md:p-16 mt-10 shadow md:min-w-lg mx-auto">
      <div className="flex justify-center mb-6">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl">
          <MailCheck
            className="w-8 h-8 fill-primary text-white"
            strokeWidth={1}
          />
        </div>
      </div>

      <h2 className="text-xl md:text-3xl font-bold text-center mb-3 ">
        Confirm your identity
      </h2>
      <p className="text-center text-muted-foreground mb-10">
        We&apos;ve sent a 6-digit verification code to <strong>{email}</strong>{" "}
        Please enter it below to activate your account.
        <br />
      </p>

      <div className="flex gap-3 justify-center mb-10">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => {
              inputRefs.current[index] = el;
            }}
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

      <Button
        variant="primary"
        size="lg"
        className="w-full mb-6"
        onClick={handleVerify}
        disabled={isLoading}
      >
        {isLoading ? "Verifying..." : "Verify & Continue"}
      </Button>

      <div className="text-center text-sm">
        Didn&apos;t receive the email?{" "}
        <button
          onClick={resendCode}
          className="text-primary font-medium hover:underline"
        >
          Resend Code
        </button>
        <p className="text-xs text-muted-foreground mt-1">
          The code will expire in 10 minutes
        </p>
      </div>

      <div className="w-full flex flex-wrap gap-2 items-center  mt-2 text-sm justify-between">
        <div className="flex gap-2 items-center justify-between space-y-1">
          <div className="flex items-center gap-1">
            <CircleQuestionMark className="w-5 h-5 text-primary" />
            <p>Need help?</p>
          </div>
          <div>Contact Support</div>
        </div>

        <p className="mx-auto md:mx-0">NursePrep Pro © 2024</p>
      </div>
    </div>
  );
};

const ForgotPasswordPage = () => {
  const [step, setStep] = useState<"forgot" | "verify">("forgot");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotForm>({
    resolver: zodResolver(forgotSchema),
  });

  const onForgotSubmit = async (data: ForgotForm) => {
    setIsLoading(true);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));
      setEmail(data.email);
      setStep("verify");
      toast.success("Reset link sent! Please check your email.");
    } catch (err) {
      toast.error("Failed to send reset link.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex  items-center justify-center p-6">
      <div className="flex justify-between fixed top-0  items-center mb-10">
        <div className="flex items-center justify-between px-6  w-screen gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-primary rounded-xl flex items-center justify-center">
              <Image src="/images/logo.svg" alt="Logo" width={28} height={28} />
            </div>
            <span className="font-bold pl-1 xl:text-2xl tracking-tight flex text-foreground">
              NursePrep <span className="hidden xl:block md:ml-1"> Pro</span>
            </span>
          </div>
          {step == "forgot" ? (
            <div className="flex gap-3 items-center">
              <p className="text-[#4C669A]">Already have an account?</p>
              <Link href="/login">
                <Button
                  variant="ghost"
                  size="sm"
                  className="bg-primary/30 py-2! my-2 text-primary font-bold"
                >
                  Sign In
                </Button>
              </Link>
            </div>
          ) : (
            <Link href="/signup">
              <Button
                size="sm"
                className="bg-primary py-4! my-2 text-white font-bold"
              >
                Back to Login
              </Button>
            </Link>
          )}
        </div>
      </div>
      <div className="w-full max-w-md">
        {step === "forgot" ? (
          <div className="bg-white rounded-3xl p-10 shadow">
            <div className="text-center mb-8">
              <div className="mx-auto w-14 h-14 bg-blue-100 rounded-full flex items-center justify-center mb-4 text-2xl">
                <Image
                  src="/icons/auth/lock_reset.svg"
                  alt="Lock"
                  width={32}
                  height={32}
                />
              </div>
              <h2 className="text-3xl font-bold">Forgot Password?</h2>
              <p className="text-muted-foreground mt-3">
                No worries! Enter the email address associated with your
                account, and we&aspos;ll send you a link to reset your password.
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

              <Button
                variant="primary"
                size="lg"
                className="w-full"
                disabled={isLoading}
              >
                {isLoading ? "Sending..." : "Send Reset Link"}
              </Button>
            </form>

            <div className="text-center mt-8">
              <Link
                href="/login"
                className="text-primary flex items-center justify-center gap-2 hover:underline"
              >
                <ArrowLeft className="w-5 h-5" /> Back to Login
              </Link>
            </div>
          </div>
        ) : (
          <VerifyOTP email={email} onBack={() => setStep("forgot")} />
        )}
      </div>
      <div
        className="fixed -bottom-6 md:bottom-0 h-12 right-0 left-0 w-full 
       flex justify-center "
      >
        {step == "forgot" ? (
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            {/* Center: Copyright */}
            <div className="text-center md:text-left">
              © 2024 NursePrep Pro. All rights reserved.
              <span className="hidden md:inline">
                {" "}
                Professional Medical SaaS Solutions.
              </span>
            </div>
          </div>
        ) : (
          <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex justify-center gap-6 items-end md:text-left  min-w-lg ">
              <Link href="/privacy">Privacy Policy</Link>
              <Link href="/terms-and-service">Terms of Service</Link>
              <Link href="/help">Help Center</Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
