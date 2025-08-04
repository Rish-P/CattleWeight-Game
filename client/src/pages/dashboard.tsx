import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import WeightDistributionChart from "@/components/charts/weight-distribution-chart";
import AverageWeightChart from "@/components/charts/average-weight-chart";
import { ClipboardCheck, Weight, Target, Clock } from "lucide-react";
import type { AssessmentWithCattle } from "@shared/schema";

interface DashboardStats {
  totalAssessed: number;
  averageWeight: number;
  accuracyPercentage: number;
  remainingCards: number;
}

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  const { data: assessments = [], isLoading: assessmentsLoading } = useQuery<AssessmentWithCattle[]>({
    queryKey: ["/api/assessments"],
  });

  const formatDate = (date: string | Date) => {
    const d = new Date(date);
    const today = new Date();
    const yesterday = new Date(today);
    yesterday.setDate(yesterday.getDate() - 1);

    if (d.toDateString() === today.toDateString()) {
      return "Today";
    } else if (d.toDateString() === yesterday.toDateString()) {
      return "Yesterday";
    } else {
      return d.toLocaleDateString();
    }
  };

  const getDifferenceFormatted = (userWeight: number, originalWeight: number) => {
    const difference = userWeight - originalWeight;
    const prefix = difference >= 0 ? "+" : "";
    return `${prefix}${difference} lbs`;
  };

  const getDifferenceColor = (userWeight: number, originalWeight: number) => {
    const difference = Math.abs(userWeight - originalWeight);
    const percentageDifference = (difference / originalWeight) * 100;
    
    if (percentageDifference <= 5) return "bg-emerald-100 text-emerald-800";
    if (percentageDifference <= 10) return "bg-yellow-100 text-yellow-800";
    return "bg-red-100 text-red-800";
  };

  if (statsLoading || assessmentsLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center py-12">
          <div className="text-lg text-slate-600">Loading dashboard...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Dashboard Header */}
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">Assessment Dashboard</h2>
        <p className="text-slate-600">Track your cattle weight assessment progress and accuracy</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Card className="bg-white shadow-lg border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <ClipboardCheck className="text-primary text-xl" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-slate-800">
                  {stats?.totalAssessed || 0}
                </div>
                <div className="text-sm text-slate-600">Cattle Assessed</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Weight className="text-emerald-600 text-xl" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-slate-800">
                  {stats?.averageWeight || 0} lbs
                </div>
                <div className="text-sm text-slate-600">Average Weight</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <Target className="text-purple-600 text-xl" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-slate-800">
                  {stats?.accuracyPercentage || 0}%
                </div>
                <div className="text-sm text-slate-600">Accuracy Rate</div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg border border-slate-200">
          <CardContent className="p-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <Clock className="text-orange-600 text-xl" />
              </div>
              <div className="ml-4">
                <div className="text-2xl font-bold text-slate-800">
                  {stats?.remainingCards || 0}
                </div>
                <div className="text-sm text-slate-600">Remaining</div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
        <Card className="bg-white shadow-lg border border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">
              📊 Weight Distribution Analysis
            </CardTitle>
          </CardHeader>
          <CardContent>
            <WeightDistributionChart />
          </CardContent>
        </Card>

        <Card className="bg-white shadow-lg border border-slate-200">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-800">
              📈 Average Weight Trend
            </CardTitle>
          </CardHeader>
          <CardContent>
            <AverageWeightChart />
          </CardContent>
        </Card>
      </div>

      {/* Recent Assessments Table */}
      <Card className="bg-white shadow-lg border border-slate-200">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-800">
            🕒 Recent Assessments
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Cattle ID
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Breed
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Original Weight
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Your Assessment
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Difference
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">
                    Date
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {assessments.slice(0, 10).map((assessment) => (
                  <tr key={assessment.id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                      {assessment.cattle.id.slice(0, 8)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {assessment.cattle.breed}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {assessment.cattle.originalWeight.toLocaleString()} lbs
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {assessment.userWeight.toLocaleString()} lbs
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Badge
                        className={getDifferenceColor(
                          assessment.userWeight,
                          assessment.cattle.originalWeight
                        )}
                      >
                        {getDifferenceFormatted(
                          assessment.userWeight,
                          assessment.cattle.originalWeight
                        )}
                      </Badge>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                      {formatDate(assessment.createdAt)}
                    </td>
                  </tr>
                ))}
                {assessments.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                      No assessments yet. Start playing the game to see your progress here!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
