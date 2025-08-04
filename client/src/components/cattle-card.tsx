import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import WeightControls from "@/components/weight-controls";
import { Save, Forward } from "lucide-react";
import type { CattleWithAssessment } from "@shared/schema";

interface CattleCardProps {
  cattle: CattleWithAssessment;
  onSave: (userWeight: number) => void;
  onSkip: () => void;
  isSaving: boolean;
}

export default function CattleCard({ cattle, onSave, onSkip, isSaving }: CattleCardProps) {
  const [userWeight, setUserWeight] = useState(cattle.userWeight || cattle.originalWeight);

  useEffect(() => {
    setUserWeight(cattle.userWeight || cattle.originalWeight);
  }, [cattle.id, cattle.userWeight, cattle.originalWeight]);

  const handleSave = () => {
    onSave(userWeight);
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg overflow-hidden">
      {/* Image Section */}
      <div className="relative h-80 bg-slate-100">
        <img
          src={cattle.imageUrl}
          alt={`${cattle.breed} ${cattle.sex.toLowerCase()}`}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 left-4">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-slate-700">
            {cattle.breed}
          </Badge>
        </div>
        <div className="absolute top-4 right-4">
          <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-slate-700">
            ID: {cattle.id.slice(0, 8)}
          </Badge>
        </div>
        {cattle.assessed && (
          <div className="absolute bottom-4 right-4">
            <Badge className="bg-green-500 text-white">
              ✓ Assessed
            </Badge>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        {/* Cattle Information */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <div className="text-xl mb-2">♀♂</div>
            <div className="text-sm text-slate-600">Sex</div>
            <div className="font-semibold text-slate-800">{cattle.sex}</div>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <div className="text-xl mb-2">📅</div>
            <div className="text-sm text-slate-600">Age</div>
            <div className="font-semibold text-slate-800">{cattle.age} years</div>
          </div>
          <div className="text-center p-4 bg-slate-50 rounded-lg">
            <div className="text-xl mb-2">🧬</div>
            <div className="text-sm text-slate-600">Breed</div>
            <div className="font-semibold text-slate-800">{cattle.breed}</div>
          </div>
        </div>

        {/* Weight Assessment Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-6">
          <h3 className="text-lg font-semibold text-slate-800 mb-4 text-center">
            ⚖️ Assess This Cattle's Weight
          </h3>
          
          {/* Original Weight Display */}
          <div className="text-center mb-4">
            <div className="text-sm text-slate-600 mb-1">Original Weight</div>
            <div className="text-2xl font-bold text-slate-400">
              {cattle.originalWeight.toLocaleString()} lbs
            </div>
          </div>

          {/* Weight Controls */}
          <WeightControls
            currentWeight={userWeight}
            onWeightChange={setUserWeight}
          />

          <div className="text-center mt-4">
            <div className="text-xs text-slate-500">Adjust in 10 lb increments</div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex space-x-4">
          <Button
            onClick={handleSave}
            disabled={isSaving}
            className="flex-1 bg-primary text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <Save className="mr-2 h-4 w-4" />
            {isSaving ? "Saving..." : "Save Assessment"}
          </Button>
          <Button
            onClick={onSkip}
            variant="secondary"
            className="px-6 py-3 bg-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-300 transition-colors"
          >
            <Forward className="mr-2 h-4 w-4" />
            Skip
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
