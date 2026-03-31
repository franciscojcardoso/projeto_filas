import { AnimatedBackground } from "./components/AnimatedBackground";
import { LoginCard } from "./components/LoginCard";

export default function App() {
  return (
    <div className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <LoginCard />
    </div>
  );
}
