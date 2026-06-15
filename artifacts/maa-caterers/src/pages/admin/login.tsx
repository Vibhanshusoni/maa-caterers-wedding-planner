import React, { useState } from 'react';
import { useLocation } from 'wouter';
import { useAdminLogin } from '@workspace/api-client-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Lock } from 'lucide-react';
import logoUrl from '@assets/logo_1781533335362.jpeg';

export default function AdminLogin() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const login = useAdminLogin();
  
  const [formData, setFormData] = useState({ username: '', password: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await login.mutateAsync({ data: formData });
      setLocation('/admin/dashboard');
    } catch (error) {
      toast({ title: "Login Failed", description: "Invalid credentials.", variant: "destructive" });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4 relative">
      <div className="absolute inset-0 bg-primary/5 pattern-dots" />
      
      <div className="w-full max-w-md bg-card border border-primary/20 rounded-2xl p-8 relative z-10 shadow-2xl">
        <div className="flex flex-col items-center mb-8">
          <div className="w-20 h-20 rounded-full border-2 border-primary/50 overflow-hidden mb-4">
            <img src={logoUrl} alt="Maa Caterers Logo" className="w-full h-full object-cover" />
          </div>
          <h1 className="text-2xl font-serif font-bold gold-gradient-text uppercase tracking-widest text-center">Admin Portal</h1>
          <p className="text-muted-foreground text-sm mt-2 flex items-center gap-2">
            <Lock className="w-4 h-4" /> Secure Access
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label>Username</Label>
            <Input 
              value={formData.username}
              onChange={e => setFormData({ ...formData, username: e.target.value })}
              className="bg-background border-border/50 focus:border-primary/50"
              required
            />
          </div>
          <div className="space-y-2">
            <Label>Password</Label>
            <Input 
              type="password"
              value={formData.password}
              onChange={e => setFormData({ ...formData, password: e.target.value })}
              className="bg-background border-border/50 focus:border-primary/50"
              required
            />
          </div>
          
          <Button 
            type="submit" 
            className="w-full gold-shimmer text-primary-foreground tracking-widest uppercase font-bold"
            disabled={login.isPending}
          >
            {login.isPending ? <Loader2 className="w-5 h-5 animate-spin" /> : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}
