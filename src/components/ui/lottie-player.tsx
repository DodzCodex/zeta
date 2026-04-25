"use client";

interface LottiePlayerProps {
  className?: string;
}

export function LottiePlayer({ className }: LottiePlayerProps) {
  return (
    <iframe
      src="https://lottiefiles.com/embed/2c18b423-e552-45c7-9c66-3882df1ce9ee?background=transparent"
      className={className}
      style={{ width: "100%", height: "100%", border: "none" }}
      allowFullScreen
      title="Lottie Animation"
    />
  );
}