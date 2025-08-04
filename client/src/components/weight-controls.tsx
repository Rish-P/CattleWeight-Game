import { Button } from "@/components/ui/button";
import { Minus, Plus } from "lucide-react";

interface WeightControlsProps {
  currentWeight: number;
  onWeightChange: (weight: number) => void;
  increment?: number;
}

export default function WeightControls({ 
  currentWeight, 
  onWeightChange, 
  increment = 10 
}: WeightControlsProps) {
  const handleIncrement = () => {
    onWeightChange(currentWeight + increment);
  };

  const handleDecrement = () => {
    onWeightChange(Math.max(0, currentWeight - increment));
  };

  return (
    <div className="flex items-center justify-center space-x-6">
      <Button
        onClick={handleDecrement}
        className="w-12 h-12 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg hover:shadow-xl active:scale-95"
        size="icon"
      >
        <Minus className="h-5 w-5" />
      </Button>
      
      <div className="text-center">
        <div className="text-sm text-slate-600 mb-1">Your Assessment</div>
        <div className="text-4xl font-bold text-primary">
          {currentWeight.toLocaleString()}{" "}
          <span className="text-xl text-slate-500">lbs</span>
        </div>
      </div>
      
      <Button
        onClick={handleIncrement}
        className="w-12 h-12 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors shadow-lg hover:shadow-xl active:scale-95"
        size="icon"
      >
        <Plus className="h-5 w-5" />
      </Button>
    </div>
  );
}
