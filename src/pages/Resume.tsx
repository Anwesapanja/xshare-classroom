import React, { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { ArrowLeft, FileText, Download, Edit, Star, Sparkles, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useNavigate } from 'react-router-dom';

const Resume = () => {
  const navigate = useNavigate();
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null);

  const resumeTemplates = [
    {
      id: 'modern-tech',
      name: 'Modern Tech',
      category: 'professional',
      description: 'Clean, modern design perfect for tech professionals',
      features: ['ATS Friendly', 'Skills Section', 'Project Showcase'],
      preview: '/api/placeholder/300/400',
      premium: false
    },
    {
      id: 'executive-pro',
      name: 'Executive Pro',
      category: 'professional', 
      description: 'Sophisticated design for senior positions',
      features: ['Leadership Focus', 'Achievement Highlights', 'Professional Summary'],
      preview: '/api/placeholder/300/400',
      premium: true
    },
    {
      id: 'creative-designer',
      name: 'Creative Designer',
      category: 'creative',
      description: 'Eye-catching design for creative professionals',
      features: ['Portfolio Section', 'Color Accents', 'Visual Elements'],
      preview: '/api/placeholder/300/400',
      premium: false
    },
    {
      id: 'minimal-clean',
      name: 'Minimal Clean',
      category: 'professional',
      description: 'Simple, elegant design that focuses on content',
      features: ['Minimalist Layout', 'Easy to Read', 'Space Efficient'],
      preview: '/api/placeholder/300/400',
      premium: false
    },
    {
      id: 'ai-optimized',
      name: 'AI Optimized',
      category: 'ai-powered',
      description: 'AI-powered template that adapts to your field',
      features: ['Smart Formatting', 'Industry Keywords', 'ATS Score'],
      preview: '/api/placeholder/300/400',
      premium: true
    },
    {
      id: 'startup-founder',
      name: 'Startup Founder',
      category: 'creative',
      description: 'Bold design for entrepreneurs and innovators',
      features: ['Impact Metrics', 'Venture Highlights', 'Vision Statement'],
      preview: '/api/placeholder/300/400',
      premium: true
    }
  ];

  const aiFeatures = [
    {
      title: 'Smart Content Suggestions',
      description: 'AI analyzes your profile and suggests relevant content',
      icon: <Sparkles className="h-5 w-5" />
    },
    {
      title: 'Industry-Specific Keywords',
      description: 'Automatically includes keywords for your target industry',
      icon: <Zap className="h-5 w-5" />
    },
    {
      title: 'ATS Optimization',
      description: 'Ensures your resume passes Applicant Tracking Systems',
      icon: <Star className="h-5 w-5" />
    }
  ];

  const getTemplatesByCategory = (category: string) => {
    return resumeTemplates.filter(template => template.category === category);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation onLoginClick={() => {}} />
      
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <Button 
            variant="ghost" 
            onClick={() => navigate('/')}
            className="flex items-center gap-2"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-foreground">Resume Builder</h1>
            <p className="text-text-muted mt-2">Create professional resumes with AI-powered templates</p>
          </div>
        </div>

        {/* AI Features Banner */}
        <div className="bg-gradient-to-r from-brand-share/10 to-accent-coral/10 rounded-lg p-6 mb-8 border border-border">
          <div className="flex items-center gap-3 mb-4">
            <Sparkles className="h-6 w-6 text-brand-share" />
            <h2 className="text-xl font-semibold">Resume.AI Features</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {aiFeatures.map((feature, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-brand-share/20 text-brand-share">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="font-medium text-foreground">{feature.title}</h3>
                  <p className="text-sm text-text-muted">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Template Selection */}
        <Tabs defaultValue="professional" className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="professional">Professional</TabsTrigger>
            <TabsTrigger value="creative">Creative</TabsTrigger>
            <TabsTrigger value="ai-powered">AI-Powered</TabsTrigger>
          </TabsList>

          <TabsContent value="professional">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getTemplatesByCategory('professional').map((template) => (
                <Card 
                  key={template.id} 
                  className={`group cursor-pointer transition-all duration-300 border-border bg-surface hover:shadow-lg ${
                    selectedTemplate === template.id ? 'ring-2 ring-brand-share' : ''
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <CardHeader>
                    <div className="relative">
                      <div className="aspect-[3/4] bg-muted rounded-lg mb-4 flex items-center justify-center">
                        <FileText className="h-16 w-16 text-text-muted" />
                      </div>
                      {template.premium && (
                        <Badge className="absolute top-2 right-2 bg-accent-coral text-white">
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="flex items-center justify-between">
                      {template.name}
                      {selectedTemplate === template.id && (
                        <Star className="h-4 w-4 text-brand-share fill-current" />
                      )}
                    </CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {template.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 btn-hero">
                          <Edit className="h-4 w-4 mr-2" />
                          Use Template
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="creative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getTemplatesByCategory('creative').map((template) => (
                <Card 
                  key={template.id} 
                  className={`group cursor-pointer transition-all duration-300 border-border bg-surface hover:shadow-lg ${
                    selectedTemplate === template.id ? 'ring-2 ring-brand-share' : ''
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <CardHeader>
                    <div className="relative">
                      <div className="aspect-[3/4] bg-muted rounded-lg mb-4 flex items-center justify-center">
                        <FileText className="h-16 w-16 text-text-muted" />
                      </div>
                      {template.premium && (
                        <Badge className="absolute top-2 right-2 bg-accent-coral text-white">
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="flex items-center justify-between">
                      {template.name}
                      {selectedTemplate === template.id && (
                        <Star className="h-4 w-4 text-brand-share fill-current" />
                      )}
                    </CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {template.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 btn-hero">
                          <Edit className="h-4 w-4 mr-2" />
                          Use Template
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="ai-powered">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getTemplatesByCategory('ai-powered').map((template) => (
                <Card 
                  key={template.id} 
                  className={`group cursor-pointer transition-all duration-300 border-border bg-surface hover:shadow-lg ${
                    selectedTemplate === template.id ? 'ring-2 ring-brand-share' : ''
                  }`}
                  onClick={() => setSelectedTemplate(template.id)}
                >
                  <CardHeader>
                    <div className="relative">
                      <div className="aspect-[3/4] bg-muted rounded-lg mb-4 flex items-center justify-center">
                        <div className="relative">
                          <FileText className="h-16 w-16 text-text-muted" />
                          <Sparkles className="h-6 w-6 text-brand-share absolute -top-2 -right-2" />
                        </div>
                      </div>
                      {template.premium && (
                        <Badge className="absolute top-2 right-2 bg-accent-coral text-white">
                          Premium
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="flex items-center justify-between">
                      {template.name}
                      {selectedTemplate === template.id && (
                        <Star className="h-4 w-4 text-brand-share fill-current" />
                      )}
                    </CardTitle>
                    <CardDescription>{template.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-1">
                        {template.features.map((feature, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {feature}
                          </Badge>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <Button size="sm" className="flex-1 btn-hero">
                          <Sparkles className="h-4 w-4 mr-2" />
                          AI Generate
                        </Button>
                        <Button size="sm" variant="outline">
                          <Download className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Resume;