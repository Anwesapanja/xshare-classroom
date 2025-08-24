import React, { useState } from 'react';
import { 
  BookOpen, 
  LayoutDashboard, 
  Heart, 
  Users, 
  UserPlus, 
  Share2, 
  GraduationCap, 
  Award, 
  Brain, 
  FileText,
  MapPin,
  DollarSign,
  Phone,
  Building,
  Calendar,
  TrendingUp,
  Briefcase,
  UserCheck,
  ChevronDown,
  ChevronRight,
  Sparkles
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { useNavigate } from 'react-router-dom';

const Sidebar = () => {
  const navigate = useNavigate();
  const [studentOpen, setStudentOpen] = useState(false);
  const [organizationOpen, setOrganizationOpen] = useState(false);
  const [alumniOpen, setAlumniOpen] = useState(false);

  return (
    <div className="w-64 bg-surface border-r border-border h-screen fixed lg:sticky top-16 overflow-y-auto lg:block z-50 lg:z-0">
      <div className="p-4 space-y-2">
        {/* Main Sections */}
        <div className="mb-6">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-left hover:bg-muted/50"
            onClick={() => navigate('/courses')}
          >
            <BookOpen className="h-4 w-4 mr-3 text-brand-share" />
            Courses
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-left hover:bg-muted/50"
          >
            <LayoutDashboard className="h-4 w-4 mr-3 text-brand-share" />
            Dashboard
          </Button>
          <Button 
            variant="ghost" 
            className="w-full justify-start text-left hover:bg-muted/50"
          >
            <Heart className="h-4 w-4 mr-3 text-accent-coral" />
            Wishlist
          </Button>
        </div>

        {/* Student Section */}
        <Collapsible open={studentOpen} onOpenChange={setStudentOpen}>
          <CollapsibleTrigger asChild>
            <Button 
              variant="ghost" 
              className="w-full justify-between text-left hover:bg-muted/50"
            >
              <div className="flex items-center">
                <GraduationCap className="h-4 w-4 mr-3 text-brand-share" />
                Student Section
              </div>
              {studentOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="ml-4 space-y-1">
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <UserPlus className="h-3 w-3 mr-2 text-brand-x" />
              Join With Us
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Share2 className="h-3 w-3 mr-2 text-brand-x" />
              Share Experience
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <GraduationCap className="h-3 w-3 mr-2 text-brand-x" />
              Education
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Award className="h-3 w-3 mr-2 text-brand-x" />
              Certificate
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Brain className="h-3 w-3 mr-2 text-brand-x" />
              Quiz
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
              onClick={() => navigate('/resume')}
            >
              <FileText className="h-3 w-3 mr-2 text-brand-x" />
              Resume Preparation
            </Button>
            
            {/* Daily Updates Subsection */}
            <div className="mt-3 pt-2 border-t border-border/50">
              <div className="text-xs font-medium text-text-muted mb-2 flex items-center">
                <TrendingUp className="h-3 w-3 mr-1" />
                Daily Updates
              </div>
              <div className="space-y-1 text-xs">
                <div className="flex items-center py-1 px-2 rounded text-muted-foreground hover:bg-muted/30">
                  <Briefcase className="h-3 w-3 mr-2 text-accent-coral" />
                  Internship Opportunities
                </div>
                <div className="flex items-center py-1 px-2 rounded text-muted-foreground hover:bg-muted/30">
                  <Users className="h-3 w-3 mr-2 text-accent-coral" />
                  Referral Drives
                </div>
                <div className="flex items-center py-1 px-2 rounded text-muted-foreground hover:bg-muted/30">
                  <Building className="h-3 w-3 mr-2 text-accent-coral" />
                  Company Hiring
                </div>
                <div className="flex items-center py-1 px-2 rounded text-muted-foreground hover:bg-muted/30">
                  <Calendar className="h-3 w-3 mr-2 text-accent-coral" />
                  On-Campus Drives
                </div>
              </div>
            </div>
          </CollapsibleContent>
        </Collapsible>

        {/* Organization Section */}
        <Collapsible open={organizationOpen} onOpenChange={setOrganizationOpen}>
          <CollapsibleTrigger asChild>
            <Button 
              variant="ghost" 
              className="w-full justify-between text-left hover:bg-muted/50"
            >
              <div className="flex items-center">
                <Building className="h-4 w-4 mr-3 text-brand-share" />
                Organization
              </div>
              {organizationOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="ml-4 space-y-1">
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Building className="h-3 w-3 mr-2 text-brand-x" />
              Organization Name
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <MapPin className="h-3 w-3 mr-2 text-brand-x" />
              Location
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <DollarSign className="h-3 w-3 mr-2 text-brand-x" />
              Fees Structure
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <BookOpen className="h-3 w-3 mr-2 text-brand-x" />
              Available Courses
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Phone className="h-3 w-3 mr-2 text-brand-x" />
              Contact Details
            </Button>
          </CollapsibleContent>
        </Collapsible>

        {/* Alumni Section */}
        <Collapsible open={alumniOpen} onOpenChange={setAlumniOpen}>
          <CollapsibleTrigger asChild>
            <Button 
              variant="ghost" 
              className="w-full justify-between text-left hover:bg-muted/50"
            >
              <div className="flex items-center">
                <UserCheck className="h-4 w-4 mr-3 text-brand-share" />
                Alumni Section
              </div>
              {alumniOpen ? (
                <ChevronDown className="h-4 w-4" />
              ) : (
                <ChevronRight className="h-4 w-4" />
              )}
            </Button>
          </CollapsibleTrigger>
          <CollapsibleContent className="ml-4 space-y-1">
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <FileText className="h-3 w-3 mr-2 text-brand-x" />
              Upload Resume
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Users className="h-3 w-3 mr-2 text-brand-x" />
              LinkedIn Profile
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <DollarSign className="h-3 w-3 mr-2 text-brand-x" />
              Hourly Fee Structure
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Share2 className="h-3 w-3 mr-2 text-brand-x" />
              Share Experience
            </Button>
            <Button 
              variant="ghost" 
              size="sm"
              className="w-full justify-start text-left hover:bg-muted/50"
            >
              <Calendar className="h-3 w-3 mr-2 text-brand-x" />
              Schedule Sessions
            </Button>
          </CollapsibleContent>
        </Collapsible>
      </div>
    </div>
  );
};

export default Sidebar;
