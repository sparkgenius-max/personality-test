'use client';

import { Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, ResponsiveContainer } from 'recharts';
import type { PersonalityScores } from '@/types/personality';

interface PersonalityChartProps {
  scores: PersonalityScores;
}

export function PersonalityChart({ scores }: PersonalityChartProps) {
  const data = [
    {
      dimension: 'Openness',
      score: Math.round(scores.openness * 20), // Convert to 0-100 scale for better visualization
      fullMark: 100,
    },
    {
      dimension: 'Conscientiousness',
      score: Math.round(scores.conscientiousness * 20),
      fullMark: 100,
    },
    {
      dimension: 'Extraversion',
      score: Math.round(scores.extraversion * 20),
      fullMark: 100,
    },
    {
      dimension: 'Agreeableness',
      score: Math.round(scores.agreeableness * 20),
      fullMark: 100,
    },
    {
      dimension: 'Neuroticism',
      score: Math.round(scores.neuroticism * 20),
      fullMark: 100,
    },
  ];

  return (
    <div className="w-full h-96 bg-white rounded-lg border border-blue-100 p-6">
      <h3 className="text-xl font-bold text-center mb-6 text-gray-900">
        Your Personality Profile
      </h3>
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data}>
          <PolarGrid gridType="polygon" className="stroke-blue-200" />
          <PolarAngleAxis 
            dataKey="dimension" 
            className="text-sm font-medium"
            tick={{ fill: '#374151', fontSize: 12 }}
          />
          <PolarRadiusAxis
            angle={0}
            domain={[0, 100]}
            tick={{ fill: '#6b7280', fontSize: 10 }}
            tickCount={6}
          />
          <Radar
            name="Personality Score"
            dataKey="score"
            stroke="#3b82f6"
            fill="#3b82f6"
            fillOpacity={0.3}
            strokeWidth={2}
            dot={{ fill: '#1d4ed8', strokeWidth: 2, r: 4 }}
          />
        </RadarChart>
      </ResponsiveContainer>
      <div className="text-center mt-4 text-sm text-gray-600">
        Scores range from 0-100, with higher values indicating stronger traits
      </div>
    </div>
  );
}