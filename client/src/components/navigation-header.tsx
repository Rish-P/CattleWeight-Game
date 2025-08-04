import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { BarChart3, Gamepad2 } from "lucide-react";

export default function NavigationHeader() {
  const [location, setLocation] = useLocation();

  return (
    <header className="bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🐄</div>
            <h1 className="text-2xl font-bold text-slate-800">Cattle Weight Assessment</h1>
          </div>
          <nav className="flex space-x-6">
            <Button
              variant="ghost"
              onClick={() => setLocation("/")}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                location === "/" 
                  ? "text-primary border-primary" 
                  : "text-slate-500 border-transparent hover:text-slate-700"
              }`}
            >
              <Gamepad2 className="mr-2 h-4 w-4" />
              Assessment Game
            </Button>
            <Button
              variant="ghost"
              onClick={() => setLocation("/dashboard")}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                location === "/dashboard" 
                  ? "text-primary border-primary" 
                  : "text-slate-500 border-transparent hover:text-slate-700"
              }`}
            >
              <BarChart3 className="mr-2 h-4 w-4" />
              Dashboard
            </Button>
          </nav>
        </div>
      </div>
    </header>
  );
}
