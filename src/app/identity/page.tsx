'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { User, ArrowRight } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import type { UserIdentity } from '@/types/personality';

export default function IdentityPage() {
  const router = useRouter();
  const { t, isLoading } = useLanguage();
  
  const [identity, setIdentity] = useState<UserIdentity>({
    name: '',
    age: 18,
    gender: ''
  });
  const [errors, setErrors] = useState<Partial<UserIdentity>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<UserIdentity> = {};
    
    if (!identity.name.trim()) {
      newErrors.name = t.identity.validation.nameRequired;
    }
    
    if (identity.age < 13 || identity.age > 120) {
      newErrors.age = t.identity.validation.ageInvalid;
    }
    
    if (!identity.gender) {
      newErrors.gender = t.identity.validation.genderRequired;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    
    if (validateForm()) {
      // Save identity data to localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('userIdentity', JSON.stringify(identity));
        // Clear any previous quiz data when starting fresh
        localStorage.removeItem('quizAnswers');
        localStorage.removeItem('personalityResult');
      }
      router.push('/quiz');
    }
  };

  const handleInputChange = (field: keyof UserIdentity, value: string | number): void => {
    setIdentity(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }));
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-100">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Language Switcher */}
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>
        
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-blue-600 p-3 rounded-full">
              <User className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            {t.identity.title}
          </h1>
          <p className="text-gray-600 text-lg">
            {t.identity.subtitle}
          </p>
        </div>

        <Card className="border-blue-100 shadow-lg">
          <CardHeader>
            <CardTitle className="text-xl text-gray-900">
              {t.identity.form.title}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="space-y-2">
                <Label htmlFor="name" className="text-base font-medium text-gray-900">
                  {t.identity.form.name} {t.common.required}
                </Label>
                <Input
                  id="name"
                  type="text"
                  value={identity.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder={t.identity.form.placeholders.name}
                  className={`text-base ${errors.name ? 'border-red-500' : 'border-blue-200'} focus:border-blue-500`}
                />
                {errors.name && (
                  <p className="text-sm text-red-600">{errors.name}</p>
                )}
              </div>

              {/* Age Field */}
              <div className="space-y-2">
                <Label htmlFor="age" className="text-base font-medium text-gray-900">
                  {t.identity.form.age} {t.common.required}
                </Label>
                <Input
                  id="age"
                  type="number"
                  min="13"
                  max="120"
                  value={identity.age}
                  onChange={(e) => handleInputChange('age', parseInt(e.target.value) || 18)}
                  placeholder={t.identity.form.placeholders.age}
                  className={`text-base ${errors.age ? 'border-red-500' : 'border-blue-200'} focus:border-blue-500`}
                />
                {errors.age && (
                  <p className="text-sm text-red-600">{errors.age}</p>
                )}
              </div>

              {/* Gender Field */}
              <div className="space-y-2">
                <Label className="text-base font-medium text-gray-900">
                  {t.identity.form.gender} {t.common.required}
                </Label>
                <Select 
                  value={identity.gender} 
                  onValueChange={(value) => handleInputChange('gender', value)}
                >
                  <SelectTrigger className={`text-base ${errors.gender ? 'border-red-500' : 'border-blue-200'} focus:border-blue-500`}>
                    <SelectValue placeholder={t.identity.form.placeholders.gender} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">{t.identity.form.genderOptions.male}</SelectItem>
                    <SelectItem value="female">{t.identity.form.genderOptions.female}</SelectItem>
                    <SelectItem value="non-binary">{t.identity.form.genderOptions.nonBinary}</SelectItem>
                    <SelectItem value="prefer-not-to-say">{t.identity.form.genderOptions.preferNotToSay}</SelectItem>
                  </SelectContent>
                </Select>
                {errors.gender && (
                  <p className="text-sm text-red-600">{errors.gender}</p>
                )}
              </div>

              {/* Privacy Notice */}
              <div className="bg-blue-50 p-4 rounded-lg">
                <h3 className="font-medium text-blue-900 mb-2">{t.identity.form.privacy.title}</h3>
                <p className="text-sm text-blue-800">
                  {t.identity.form.privacy.content}
                </p>
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                size="lg"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white text-base"
              >
                {t.identity.form.submit}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>

              {/* Back to Home */}
              <Button
                type="button"
                variant="ghost"
                size="lg"
                className="w-full hover:bg-blue-50"
                onClick={() => router.push('/')}
              >
                {t.identity.form.backToHome}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Required Fields Notice */}
        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            {t.common.required} {t.identity.form.requiredFields}
          </p>
        </div>
      </div>
    </div>
  );
}