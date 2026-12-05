import { AuthCard } from "@/components/auth/AuthCard";

export const metadata = {
  title: "Sign In | Orbit Spatial OS",
  description: "Authenticate to your autonomous spatial operating system and knowledge graph.",
};

export default function LoginPage() {
  return <AuthCard initialMode="login" />;
}
