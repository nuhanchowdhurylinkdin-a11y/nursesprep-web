"use client";

import Button from "@/components/ui/Button";
import { CircleQuestionMark, MailCheck } from "lucide-react";
import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import React, { useState, Suspense } from "react";
import toast from "react-hot-toast";
import { useResendOtpMutation, useVerifyOtpMutation } from "@/redux/features/api/auth/authApi";
import { useAppDispatch } from "@/redux/store/hooks";
import { setAuth } from "@/redux/features/slice/authSlice";
import { setCookie } from "@/utils/cookie";

function VerifyOTPContent() {
  const [otp, setOtp] = useState<string[]>(Array(6).fill(""));
  const inputRefs = React.useRef<(HTMLInputElement | null)[]>([]);
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const dispatch = useAppDispatch();

  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useResendOtpMutation();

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

    try {
      const res = await verifyOtp({ email, otp: code }).unwrap();
      
      if (res.success) {
        toast.success("Account verified successfully!");
        
        const { access_token, refresh_token, ...user } = res.data;
        
        // Store tokens in cookies
        setCookie("accessToken", access_token);
        setCookie("refreshToken", refresh_token);
        
        // Store user in localStorage for persistence
        localStorage.setItem("user", JSON.stringify(user));

        dispatch(
          setAuth({
            accessToken: access_token,
            user,
          }),
        );

        setTimeout(() => router.push("/user"), 1000);
      }
    } catch (err: any) {
      toast.error(err?.data?.message || "Invalid code. Please try again.");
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
    inputRefs.current[5]?.focus();
  };

  const resendCode = async () => {
    if (!email) {
      toast.error("Email address is missing.");
      return;
    }
    try {
      await resendOtp({ email }).unwrap();
      toast.success("New verification code sent to your email!");
    } catch (err: any) {
      toast.error(err?.data?.message || "Failed to resend code.");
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
          <Button
            size="sm"
            onClick={() => router.push("/login")}
            className="bg-primary py-4! my-2 text-white font-bold"
          >
            Back to Login
          </Button>
        </div>
      </div>
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl p-6 md:p-16 mt-10 shadow md:min-w-lg mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-3xl">
              <MailCheck
                className="w-8 h-8 fill-primary text-white"
                strokeWidth={1}
              />
            </div>
          </div>

          <h2 className="text-xl md:text-3xl font-bold text-center mb-3">
            Confirm your identity
          </h2>
          <p className="text-center text-muted-foreground mb-10">
            We&apos;ve sent a 6-digit verification code to <strong>{email}</strong>
            Please enter it below to activate your account.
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
            disabled={isVerifying}
          >
            {isVerifying ? "Verifying..." : "Verify & Continue"}
          </Button>

          <div className="text-center text-sm">
            Didn&apos;t receive the email?{" "}
            <button
              onClick={resendCode}
              disabled={isResending}
              className="text-primary font-medium hover:underline disabled:opacity-50"
            >
              {isResending ? "Resending..." : "Resend Code"}
            </button>
            <p className="text-xs text-muted-foreground mt-1">
              The code will expire in 10 minutes
            </p>
          </div>

          <div className="w-full flex flex-wrap gap-2 items-center mt-2 text-sm justify-between">
            <div className="flex gap-2 items-center justify-between space-y-1">
              <div className="flex items-center gap-1">
                <CircleQuestionMark className="w-5 h-5 text-primary" />
                <p>Need help?</p>
              </div>
              <div className="cursor-pointer hover:underline">Contact Support</div>
            </div>
            <p className="mx-auto md:mx-0">NursePrep Pro © 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function VerifyOTP() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <VerifyOTPContent />
    </Suspense>
  );
}