import React, { useState } from 'react';
import { X, Users, Building, ArrowRight, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type UserType = 'student' | 'organization';
type StudentType = 'ongoing' | 'interested' | 'passout';
type FormMode = 'initial' | 'login' | 'signup' | 'forgot';

export function OnboardingModal({ isOpen, onClose }: OnboardingModalProps) {
  const [userType, setUserType] = useState<UserType>('student');
  const [studentType, setStudentType] = useState<StudentType>('ongoing');
  const [formMode, setFormMode] = useState<FormMode>('initial');
  const [showPassword, setShowPassword] = useState(false);
  const [skills, setSkills] = useState<string[]>([]);
  const [currentSkill, setCurrentSkill] = useState('');

  const handleSkillAdd = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && currentSkill.trim()) {
      e.preventDefault();
      if (!skills.includes(currentSkill.trim())) {
        setSkills([...skills, currentSkill.trim()]);
      }
      setCurrentSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setSkills(skills.filter(skill => skill !== skillToRemove));
  };

  if (!isOpen) return null;

  return (
    <div className="modal-overlay flex items-center justify-center p-4">
      <div className="modal-content relative max-h-[90vh] overflow-y-auto">
        <Button
          onClick={onClose}
          variant="ghost"
          className="absolute right-4 top-4 p-2 hover:bg-muted rounded-full"
        >
          <X className="h-4 w-4" />
        </Button>

        {/* User Type Toggle */}
        {formMode === 'initial' && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-text-primary mb-2">Join XShare</h2>
            <p className="text-text-muted mb-6">Choose your account type to get started</p>
            
            <div className="flex rounded-xl bg-muted p-1">
              <button
                onClick={() => setUserType('student')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                  userType === 'student' 
                    ? 'bg-surface shadow-soft text-primary' 
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                <Users className="h-4 w-4" />
                <span>Student</span>
              </button>
              <button
                onClick={() => setUserType('organization')}
                className={`flex-1 flex items-center justify-center space-x-2 py-3 px-4 rounded-lg transition-all ${
                  userType === 'organization' 
                    ? 'bg-surface shadow-soft text-primary' 
                    : 'text-text-muted hover:text-text-primary'
                }`}
              >
                <Building className="h-4 w-4" />
                <span>Organization</span>
              </button>
            </div>
          </div>
        )}

        {/* Initial Login Form */}
        {formMode === 'initial' && (
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">
              {userType === 'student' ? 'Student Information' : 'Organization Information'}
            </h3>
            
            {userType === 'student' ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Enter your full name" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="your@email.com" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input id="phone" type="tel" placeholder="Your phone number" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input id="address" placeholder="Your address" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="college">College Name</Label>
                  <Input id="college" placeholder="Your college/university" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="course">Course Name</Label>
                  <Input id="course" placeholder="Your course/degree" className="form-input" />
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2">
                  <Label htmlFor="org-name">Organization Name</Label>
                  <Input id="org-name" placeholder="Enter organization name" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="org-email">Email</Label>
                  <Input id="org-email" type="email" placeholder="org@email.com" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="org-phone">Phone</Label>
                  <Input id="org-phone" type="tel" placeholder="Organization phone" className="form-input" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="designation">Designation / Role</Label>
                  <Input id="designation" placeholder="Your role in the organization" className="form-input" />
                </div>
              </div>
            )}

            <div className="flex flex-col space-y-3 pt-4">
              <Button onClick={() => setFormMode('login')} className="btn-hero">
                Login
              </Button>
              <Button onClick={() => setFormMode('signup')} variant="outline" className="btn-outline-teal">
                Create an Account
              </Button>
              <Button onClick={() => setFormMode('forgot')} variant="ghost" className="text-sm text-text-muted">
                Forgot Password?
              </Button>
            </div>
          </div>
        )}

        {/* Login Form */}
        {formMode === 'login' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Button onClick={() => setFormMode('initial')} variant="ghost" className="p-1">
                ←
              </Button>
              <h3 className="text-lg font-semibold">Login to XShare</h3>
            </div>
            
            <div>
              <Label htmlFor="login-email">Email</Label>
              <Input id="login-email" type="email" placeholder="your@email.com" className="form-input" />
            </div>
            <div>
              <Label htmlFor="login-password">Password</Label>
              <div className="relative">
                <Input 
                  id="login-password" 
                  type={showPassword ? 'text' : 'password'} 
                  placeholder="Enter your password" 
                  className="form-input pr-10" 
                />
                <Button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  variant="ghost"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 p-1"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </Button>
              </div>
            </div>
            
            <Button className="btn-hero w-full">
              Login
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            
            <div className="text-center">
              <Button onClick={() => setFormMode('signup')} variant="ghost" className="text-sm">
                Don't have an account? Create one
              </Button>
            </div>
          </div>
        )}

        {/* Signup Form */}
        {formMode === 'signup' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Button onClick={() => setFormMode('initial')} variant="ghost" className="p-1">
                ←
              </Button>
              <h3 className="text-lg font-semibold">Create Account</h3>
            </div>

            {userType === 'student' && (
              <div className="mb-4">
                <Label>Student Type</Label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mt-2">
                  {[
                    { id: 'ongoing', label: 'Ongoing Student' },
                    { id: 'interested', label: 'Interested Student' },
                    { id: 'passout', label: 'Pass-out Student' }
                  ].map((type) => (
                    <button
                      key={type.id}
                      onClick={() => setStudentType(type.id as StudentType)}
                      className={`p-3 text-sm border rounded-lg transition-all ${
                        studentType === type.id
                          ? 'bg-primary text-white border-primary'
                          : 'border-border hover:border-primary'
                      }`}
                    >
                      {type.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {userType === 'student' && studentType === 'ongoing' && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="signup-name">Full Name</Label>
                  <Input id="signup-name" placeholder="Enter your full name" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="signup-email">Email</Label>
                  <Input id="signup-email" type="email" placeholder="your@email.com" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="signup-phone">Phone</Label>
                  <Input id="signup-phone" type="tel" placeholder="Your phone number" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="signup-address">Address</Label>
                  <Input id="signup-address" placeholder="Your address" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="signup-college">College Name</Label>
                  <Input id="signup-college" placeholder="Your college/university" className="form-input" />
                </div>
                <div>
                  <Label htmlFor="signup-course">Course Name</Label>
                  <Input id="signup-course" placeholder="Your course/degree" className="form-input" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="skills">Skills (Press Enter to add)</Label>
                  <Input
                    id="skills"
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    onKeyDown={handleSkillAdd}
                    placeholder="Type a skill and press Enter"
                    className="form-input"
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {skills.map((skill) => (
                      <Badge
                        key={skill}
                        variant="secondary"
                        className="cursor-pointer"
                        onClick={() => removeSkill(skill)}
                      >
                        {skill} ×
                      </Badge>
                    ))}
                  </div>
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="ambition">Career Ambition</Label>
                  <Textarea id="ambition" placeholder="Describe your career goals and ambitions" className="form-input" />
                </div>
                <div className="sm:col-span-2">
                  <Label htmlFor="linkedin">LinkedIn Profile (Optional)</Label>
                  <Input id="linkedin" placeholder="https://linkedin.com/in/yourprofile" className="form-input" />
                </div>
              </div>
            )}

            <Button className="btn-hero w-full">
              Create Account
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        )}

        {/* Forgot Password */}
        {formMode === 'forgot' && (
          <div className="space-y-4">
            <div className="flex items-center space-x-2 mb-4">
              <Button onClick={() => setFormMode('initial')} variant="ghost" className="p-1">
                ←
              </Button>
              <h3 className="text-lg font-semibold">Reset Password</h3>
            </div>
            
            <p className="text-text-muted">Enter your email and we'll send you a reset link</p>
            
            <div>
              <Label htmlFor="reset-email">Email</Label>
              <Input id="reset-email" type="email" placeholder="your@email.com" className="form-input" />
            </div>
            
            <Button className="btn-hero w-full">
              Send Reset Link
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}