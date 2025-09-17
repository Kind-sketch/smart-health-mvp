import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Activity, Shield, Users, BarChart3, Droplets, FileText } from "lucide-react"
import Link from "next/link"

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-16 space-y-16">
        {/* Header */}
        <div className="text-center space-y-4">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Activity className="h-8 w-8 text-primary" />
            <h1 className="text-4xl font-bold text-foreground">Smart Health MVP</h1>
          </div>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A comprehensive surveillance and early warning system for community health monitoring and water quality
            management.
          </p>
          <div className="flex items-center justify-center gap-4 mt-8">
            <Button asChild>
              <Link href="/">
                <Activity className="h-4 w-4 mr-2" />
                View Dashboard
              </Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/auth/login">Sign In</Link>
            </Button>
          </div>
        </div>

        {/* Features */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card>
            <CardHeader>
              <FileText className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Health Reports</CardTitle>
              <CardDescription>
                Comprehensive health reporting system for tracking community health trends and incidents.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time health incident reporting</li>
                <li>• Severity classification and tracking</li>
                <li>• Geographic mapping of health events</li>
                <li>• Automated alert generation</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Droplets className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Water Quality Monitoring</CardTitle>
              <CardDescription>
                Advanced water source monitoring with quality testing and contamination alerts.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Water source registration and tracking</li>
                <li>• Quality testing and analysis</li>
                <li>• Contamination detection and alerts</li>
                <li>• Historical quality trend analysis</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Data Analytics</CardTitle>
              <CardDescription>
                Powerful analytics and visualization tools for health surveillance insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Interactive charts and dashboards</li>
                <li>• Trend analysis and forecasting</li>
                <li>• Custom reporting capabilities</li>
                <li>• Export and sharing features</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Shield className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Role-Based Access</CardTitle>
              <CardDescription>
                Secure authentication system with role-based permissions and data protection.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Admin, health worker, and user roles</li>
                <li>• Secure data access controls</li>
                <li>• Audit trails and logging</li>
                <li>• GDPR compliant data handling</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Community Engagement</CardTitle>
              <CardDescription>Tools for community participation in health monitoring and reporting.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Public health reporting interface</li>
                <li>• Community alert notifications</li>
                <li>• Educational resources and guides</li>
                <li>• Feedback and communication tools</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Activity className="h-8 w-8 text-primary mb-2" />
              <CardTitle>Real-Time Monitoring</CardTitle>
              <CardDescription>
                Live monitoring and alert system for immediate response to health emergencies.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Real-time data processing</li>
                <li>• Automated alert generation</li>
                <li>• Emergency response coordination</li>
                <li>• Mobile-responsive interface</li>
              </ul>
            </CardContent>
          </Card>
        </div>

        {/* Technology Stack */}
        <div className="text-center space-y-8">
          <h2 className="text-3xl font-bold text-foreground">Built with Modern Technology</h2>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 max-w-4xl mx-auto">
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Frontend</h3>
              <p className="text-sm text-muted-foreground">Next.js 14, React, Tailwind CSS, shadcn/ui</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Backend</h3>
              <p className="text-sm text-muted-foreground">Next.js API Routes, Supabase</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Database</h3>
              <p className="text-sm text-muted-foreground">PostgreSQL with Row Level Security</p>
            </div>
            <div className="p-4 border rounded-lg">
              <h3 className="font-semibold mb-2">Deployment</h3>
              <p className="text-sm text-muted-foreground">Vercel, Edge Functions</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center space-y-4 bg-muted/50 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-foreground">Ready to Get Started?</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Explore the dashboard in demo mode or sign in with your account to access the full system.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Button asChild>
              <Link href="/">Try Demo Dashboard</Link>
            </Button>
            <Button variant="outline" asChild>
              <Link href="/demo">Choose Demo Role</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
