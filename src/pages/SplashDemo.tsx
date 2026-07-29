
import { SplashCursor } from "@/components/ui/splash-cursor";

export default function SplashDemo() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
      <SplashCursor />
      
      <div className="text-center z-10 relative">
        <h1 className="text-6xl font-bold text-white mb-6">
          Fluid Animation Demo
        </h1>
        <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
          Move your mouse around to create beautiful fluid animations. Click to create splashes of color.
        </p>
        <div className="space-y-4 text-gray-400">
          <p>🖱️ Move mouse to create fluid trails</p>
          <p>🖱️ Click to create color splashes</p>
          <p>📱 Touch and drag on mobile devices</p>
        </div>
      </div>
    </div>
  );
}
