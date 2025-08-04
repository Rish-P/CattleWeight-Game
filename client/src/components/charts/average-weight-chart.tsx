import { useQuery } from "@tanstack/react-query";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import type { AssessmentWithCattle } from "@shared/schema";

export default function AverageWeightChart() {
  const { data: assessments = [], isLoading } = useQuery<AssessmentWithCattle[]>({
    queryKey: ["/api/assessments"],
  });

  if (isLoading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="text-slate-500">Loading chart...</div>
      </div>
    );
  }

  // Group assessments by date and calculate running average
  const dateGroups: Record<string, number[]> = {};
  
  assessments.forEach(assessment => {
    const date = new Date(assessment.createdAt).toLocaleDateString();
    if (!dateGroups[date]) {
      dateGroups[date] = [];
    }
    dateGroups[date].push(assessment.userWeight);
  });

  const chartData = Object.entries(dateGroups)
    .sort(([a], [b]) => new Date(a).getTime() - new Date(b).getTime())
    .map(([date, weights]) => ({
      date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      averageWeight: Math.round(weights.reduce((sum, weight) => sum + weight, 0) / weights.length),
    }));

  if (chartData.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="text-slate-500">No assessment data available</div>
      </div>
    );
  }

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="date"
            fontSize={12}
            tick={{ fill: '#64748b' }}
          />
          <YAxis 
            fontSize={12}
            tick={{ fill: '#64748b' }}
            domain={['dataMin - 50', 'dataMax + 50']}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
            formatter={(value: number) => [`${value} lbs`, 'Average Weight']}
          />
          <Line 
            type="monotone" 
            dataKey="averageWeight" 
            stroke="hsl(159, 69%, 38%)"
            strokeWidth={3}
            dot={{ fill: 'hsl(159, 69%, 38%)', strokeWidth: 2, r: 4 }}
            activeDot={{ r: 6, stroke: 'hsl(159, 69%, 38%)', strokeWidth: 2 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
