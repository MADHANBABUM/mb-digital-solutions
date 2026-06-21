import Image from "next/image";

export default function AIDashboard() {
  return (
    <div className="relative">
      <Image
        src="/images/hero-ai.png"
        alt="MB Digital Solutions AI Dashboard"
        width={1200}
        height={900}
        priority
        className="w-full rounded-3xl"
      />
    </div>
  );
}
