import { useRef, useState } from "react";

export default function OtpInput({ onSubmit }) {
  const [otp, setOtp] = useState(Array(6).fill(""));
  const [submitting, setSubmitting] = useState(false);
  const inputsRef = useRef([]);

  const submitOtp = async (code) => {
    if (submitting) return;

    setSubmitting(true);
    await onSubmit(code);
    setSubmitting(false);
  };

  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputsRef.current[index + 1].focus();
    }

    const joined = newOtp.join("");
    if (joined.length === 6) {
      submitOtp(joined);
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  const handlePaste = (e) => {
    const pasted = e.clipboardData.getData("text").slice(0, 6);
    if (!/^\d{6}$/.test(pasted)) return;

    const newOtp = pasted.split("");
    setOtp(newOtp);

    newOtp.forEach((digit, i) => {
      inputsRef.current[i].value = digit;
    });

    inputsRef.current[5].focus();
    submitOtp(pasted);
  };

  return (
    <div className="flex gap-2" onPaste={handlePaste}>
      {otp.map((digit, index) => (
        <input
          key={index}
          ref={(el) => (inputsRef.current[index] = el)}
          type="text"
          inputMode="numeric"
          maxLength={1}
          value={digit}
          disabled={submitting}
          onChange={(e) => handleChange(e.target.value, index)}
          onKeyDown={(e) => handleKeyDown(e, index)}
          className={`w-[48px] h-[52px] text-center text-[18px] font-semibold
            border rounded-xl bg-white
            focus:outline-none
            ${submitting
              ? "border-[#1877f2] opacity-60"
              : "border-[#dbdbdb] focus:border-[#1877f2]"}`}
        />
      ))}
    </div>
  );
}
