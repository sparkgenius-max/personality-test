'use client';
import { useEffect } from 'react'

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Brain, Star, Users, TrendingUp } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

import { sdk } from '@farcaster/miniapp-sdk'
export default function HomePage() {
  const { t, isLoading } = useLanguage();
  
  useEffect(() => {
    const initializeFarcaster = async () => {
      try {
        await new Promise(resolve => setTimeout(resolve, 100))
        
        if (document.readyState !== 'complete') {
          await new Promise(resolve => {
            if (document.readyState === 'complete') {
              resolve(void 0)
            } else {
              window.addEventListener('load', () => resolve(void 0), { once: true })
            }
          })
        }
        
        await sdk.actions.ready()
        console.log('Farcaster SDK initialized successfully - app fully loaded')
      } catch (error) {
        console.error('Failed to initialize Farcaster SDK:', error)
        setTimeout(async () => {
          try {
            await sdk.actions.ready()
            console.log('Farcaster SDK initialized on retry')
          } catch (retryError) {
            console.error('Farcaster SDK retry failed:', retryError)
          }
        }, 1000)
      }
    }

    initializeFarcaster()
  }, [])
  const router = useRouter();

  const handleStartTest = (): void => {
    // Clear any existing quiz data
    if (typeof window !== 'undefined') {
      localStorage.removeItem('quizAnswers');
      localStorage.removeItem('personalityResult');
    }
    router.push('/identity');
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
      <div className="container mx-auto px-4 py-12">
        {/* Language Switcher */}
        <div className="flex justify-end mb-6">
          <LanguageSwitcher />
        </div>
        
        {/* Hero Section */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-6">
            <div className="bg-blue-600 p-4 rounded-full">
              <Brain className="w-12 h-12 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-4">
            {t.home.title}
            <span className="block text-blue-600">{t.home.subtitle}</span>
          </h1>
          
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            {t.home.description}
          </p>
          
          <Button 
            onClick={handleStartTest}
            size="lg" 
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 text-lg rounded-lg shadow-lg hover:shadow-xl transition-all duration-200"
          >
            {t.home.startTest}
          </Button>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          <Card className="border-blue-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">{t.home.features.comprehensive.title}</CardTitle>
              <CardDescription className="text-gray-600">
                {t.home.features.comprehensive.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                {t.home.features.comprehensive.details}
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">{t.home.features.visual.title}</CardTitle>
              <CardDescription className="text-gray-600">
                {t.home.features.visual.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                {t.home.features.visual.details}
              </p>
            </CardContent>
          </Card>

          <Card className="border-blue-100 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <CardTitle className="text-xl text-gray-900">{t.home.features.growth.title}</CardTitle>
              <CardDescription className="text-gray-600">
                {t.home.features.growth.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                {t.home.features.growth.details}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* What You'll Discover Section */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-8">{t.home.discover.title}</h2>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {t.home.discover.items.map((item: string) => (
              <Badge key={item} variant="secondary" className="bg-blue-100 text-blue-800 px-4 py-2">
                {item}
              </Badge>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center bg-white rounded-2xl p-8 border border-blue-100 shadow-sm">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            {t.home.cta.title}
          </h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            {t.home.cta.description}
          </p>
          <Button 
            onClick={handleStartTest}
            size="lg"
            className="bg-blue-600 hover:bg-blue-700 text-white"
          >
            {t.home.beginAssessment}
          </Button>
        </div>

        {/* Footer */}
        <div className="text-center mt-12 text-gray-500 text-sm">
          <p>{t.home.footer}</p>
        </div>
      </div>
    </div>
  );
}