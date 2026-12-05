import { AuthCard } from "@/components/auth/AuthCard";

export const metadata = {
  title: "Initialize Account | Orbit Spatial OS",
  description: "Provision your personal autonomous spatial operating system and knowledge universe.",
};

export default function SignupPage() {
  return <AuthCard initialMode="signup" />;
}
