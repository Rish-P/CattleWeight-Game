import { useQuery } from "@tanstack/react-query";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

export default function WeightDistributionChart() {
  const { data: distribution = {}, isLoading } = useQuery<Record<string, number>>({
    queryKey: ["/api/dashboard/weight-distribution"],
  });

  if (isLoading) {
    return (
      <div className="h-64 flex items-center justify-center">
        <div className="text-slate-500">Loading chart...</div>
      </div>
    );
  }

  const chartData = Object.entries(distribution).map(([range, count]) => ({
    range,
    count,
  }));

  return (
    <div className="h-64">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis 
            dataKey="range" 
            fontSize={12}
            tick={{ fill: '#64748b' }}
          />
          <YAxis 
            fontSize={12}
            tick={{ fill: '#64748b' }}
            allowDecimals={false}
          />
          <Tooltip 
            contentStyle={{
              backgroundColor: 'white',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'
            }}
          />
          <Bar 
            dataKey="count" 
            fill="hsl(207, 90%, 54%)"
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
