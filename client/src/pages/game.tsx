import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Progress } from "@/components/ui/progress";
import CattleCard from "@/components/cattle-card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { CattleWithAssessment } from "@shared/schema";

export default function Game() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { toast } = useToast();

  const { data: cattle = [], isLoading } = useQuery<CattleWithAssessment[]>({
    queryKey: ["/api/cattle/with-assessments"],
  });

  const createAssessmentMutation = useMutation({
    mutationFn: async ({ cattleId, userWeight }: { cattleId: string; userWeight: number }) => {
      const response = await apiRequest("POST", "/api/assessments", {
        cattleId,
        userWeight,
      });
      return response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cattle/with-assessments"] });
      toast({
        title: "Assessment Saved",
        description: "Your weight assessment has been recorded successfully.",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to save assessment. Please try again.",
        variant: "destructive",
      });
    },
  });

  const currentCattle = cattle[currentIndex];
  const progressPercentage = cattle.length > 0 ? ((currentIndex + 1) / cattle.length) * 100 : 0;

  const handleNext = () => {
    if (currentIndex < cattle.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const handleSaveAssessment = (userWeight: number) => {
    if (currentCattle) {
      createAssessmentMutation.mutate({
        cattleId: currentCattle.id,
        userWeight,
      });
    }
  };

  const handleSkip = () => {
    handleNext();
  };

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-lg text-slate-600">Loading cattle data...</div>
        </div>
      </div>
    );
  }

  if (cattle.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg p-8 text-center">
          <div className="text-lg text-slate-600">No cattle data available.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Progress Indicator */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-slate-600">Progress</span>
          <span className="text-sm font-medium text-slate-600">
            {currentIndex + 1} of {cattle.length}
          </span>
        </div>
        <Progress value={progressPercentage} className="h-2" />
      </div>

      {/* Cattle Card */}
      {currentCattle && (
        <CattleCard
          cattle={currentCattle}
          onSave={handleSaveAssessment}
          onSkip={handleSkip}
          isSaving={createAssessmentMutation.isPending}
        />
      )}

      {/* Navigation */}
      <div className="flex justify-between items-center mt-6 pt-6 border-t border-slate-200">
        <Button
          variant="ghost"
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="flex items-center px-4 py-2 text-slate-600 hover:text-slate-800 disabled:opacity-50"
        >
          <ChevronLeft className="mr-2 h-4 w-4" />
          Previous
        </Button>
        <div className="text-sm text-slate-500">
          Card {currentIndex + 1} of {cattle.length}
        </div>
        <Button
          variant="ghost"
          onClick={handleNext}
          disabled={currentIndex === cattle.length - 1}
          className="flex items-center px-4 py-2 text-slate-600 hover:text-slate-800 disabled:opacity-50"
        >
          Next
          <ChevronRight className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
