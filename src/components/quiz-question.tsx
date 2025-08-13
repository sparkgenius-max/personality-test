'use client';

import type { PersonalityQuestion } from '@/types/personality';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useLanguage } from '@/contexts/LanguageContext';

interface QuizQuestionProps {
  question: PersonalityQuestion;
  value: number | undefined;
  onChange: (value: number) => void;
}

export function QuizQuestion({ question, value, onChange }: QuizQuestionProps) {
  const { t } = useLanguage();
  
  const scaleLabels = [
    { value: 1, label: t.quiz.scale.stronglyDisagree },
    { value: 2, label: t.quiz.scale.disagree },
    { value: 3, label: t.quiz.scale.neutral },
    { value: 4, label: t.quiz.scale.agree },
    { value: 5, label: t.quiz.scale.stronglyAgree }
  ];

  return (
    <div className="space-y-6 p-6 bg-white rounded-lg border border-blue-100 shadow-sm">
      <div className="space-y-2">
        <Label className="text-lg font-medium text-gray-900">
          {question.text}
        </Label>
      </div>
      
      <RadioGroup 
        key={question.id}
        value={value !== undefined ? value.toString() : ""} 
        onValueChange={(val: string) => onChange(parseInt(val))}
        className="space-y-3"
      >
        {scaleLabels.map((item) => (
          <div key={item.value} className="flex items-center space-x-3 p-3 rounded-md hover:bg-blue-50 transition-colors">
            <RadioGroupItem 
              value={item.value.toString()} 
              id={`${question.id}-${item.value}`}
              className="text-blue-600"
            />
            <Label 
              htmlFor={`${question.id}-${item.value}`}
              className="cursor-pointer text-gray-700 font-medium"
            >
              {item.label}
            </Label>
          </div>
        ))}
      </RadioGroup>
    </div>
  );
}