import React, { useState } from 'react';
import { Search, Menu, User, Settings, Home, LogOut, Bell, Sparkles, GripVertical } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
interface NavigationProps {
  onSideBarButtonClick?: () => void;
  onLoginClick: () => void;
}
export function Navigation({
  onSideBarButtonClick,
  onLoginClick
}: NavigationProps) {
  const [searchOpen, setSearchOpen] = useState(false);
  return <nav className="sticky top-0 z-40 w-full border-b border-border bg-surface/80 backdrop-blur-md flex flex-row">
      <div className="flex justify-center items-center px-8">
      {onSideBarButtonClick ? <div className="block lg:hidden">
          <Button onClick={onSideBarButtonClick}>
            <GripVertical size={48} />
          </Button>
        </div> : <></>}
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <div className="xshare-logo text-2xl font-bold cursor-pointer">
              <span className="logo-x">X</span>
              <span className="logo-share">Share</span>
            </div>
          </div>

          {/* Search Bar - Desktop */}
          <div className="hidden md:flex flex-1 max-w-2xl mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted h-4 w-4" />
              <Input type="text" placeholder="Search opportunities, colleges, students..." className="pl-10 pr-12 py-2 w-full bg-muted/50 border-border rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent" />
              <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-brand-x hover:text-brand-share" title="AI Search">
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center space-x-4">
            {/* Search Icon - Mobile */}
            <Button variant="ghost" size="sm" className="md:hidden" onClick={() => setSearchOpen(!searchOpen)}>
              <Search className="h-5 w-5" />
            </Button>

            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 h-3 w-3 bg-accent-coral rounded-full"></span>
            </Button>

            {/* Login Button */}
            <Button onClick={onLoginClick} className="btn-hero hidden sm:inline-flex">
              Login
            </Button>

            {/* Menu Dropdown */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="sm" className="p-2">
                  <Menu className="h-5 w-5" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-surface border border-border shadow-modal">
                 <DropdownMenuItem className="flex items-center space-x-2">
                   <User className="h-4 w-4" />
                   <span>My Profile</span>
                   
                 </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center space-x-2">
                  <Bell className="h-4 w-4" />
                  <span>Notifications</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="flex items-center space-x-2">
                  <Settings className="h-4 w-4" />
                  <span>Settings</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center space-x-2">
                  <Home className="h-4 w-4" />
                  <span>Home</span>
                </DropdownMenuItem>
                <DropdownMenuItem className="sm:hidden flex items-center space-x-2" onClick={onLoginClick}>
                  <User className="h-4 w-4" />
                  <span>Login</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem className="flex items-center space-x-2 text-destructive">
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        {/* Mobile Search Bar */}
        {searchOpen && <div className="md:hidden pb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-muted h-4 w-4" />
              <Input type="text" placeholder="Search opportunities, colleges, students..." className="pl-10 pr-12 py-2 w-full bg-muted/50 border-border rounded-xl" autoFocus />
              <Button variant="ghost" size="sm" className="absolute right-2 top-1/2 transform -translate-y-1/2 text-brand-x hover:text-brand-share" title="AI Search">
                <Sparkles className="h-4 w-4" />
              </Button>
            </div>
          </div>}
      </div>
    </nav>;
}