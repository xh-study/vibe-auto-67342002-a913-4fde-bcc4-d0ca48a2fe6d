"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Leaf, Zap, Users, ArrowRight, Star, Shield, Globe } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-green-100">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-sm border-b border-green-200 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-green-600" />
              <span className="text-xl font-bold text-green-800">EcoGrow</span>
            </div>
            <div className="hidden md:flex items-center space-x-8">
              <Link href="#features" className="text-green-700 hover:text-green-900 transition-colors">
                Features
              </Link>
              <Link href="#about" className="text-green-700 hover:text-green-900 transition-colors">
                About
              </Link>
              <Link href="#pricing" className="text-green-700 hover:text-green-900 transition-colors">
                Pricing
              </Link>
              <Button variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white">
                Sign In
              </Button>
              <Button className="bg-green-600 hover:bg-green-700 text-white">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-24 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-green-900 mb-6">
              Grow Your Business
              <span className="block text-green-600">The Sustainable Way</span>
            </h1>
            <p className="text-xl text-green-700 mb-8 max-w-3xl mx-auto">
              Join thousands of eco-conscious businesses making a positive impact while scaling their operations with our green technology platform.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button size="lg" variant="outline" className="border-green-600 text-green-600 hover:bg-green-600 hover:text-white px-8 py-3 text-lg">
                Watch Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-green-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">10K+</div>
              <div className="text-green-200">Active Users</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">500K</div>
              <div className="text-green-200">Trees Planted</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">95%</div>
              <div className="text-green-200">Customer Satisfaction</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-green-200">Countries</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-xl text-green-700 max-w-2xl mx-auto">
              Powerful features designed to help your business grow while protecting our planet.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Zap className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-green-900">Lightning Fast</CardTitle>
                <CardDescription className="text-green-700">
                  Get your business online in minutes with our intuitive setup process.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-green-900">Secure & Reliable</CardTitle>
                <CardDescription className="text-green-700">
                  Enterprise-grade security with 99.9% uptime guarantee for your peace of mind.
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="border-green-200 hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-green-600" />
                </div>
                <CardTitle className="text-green-900">Global Reach</CardTitle>
                <CardDescription className="text-green-700">
                  Connect with customers worldwide through our international platform.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-6">
                Built for a Sustainable Future
              </h2>
              <p className="text-lg text-green-700 mb-6">
                At EcoGrow, we believe that business success and environmental responsibility go hand in hand. Our platform is designed to help you grow while making a positive impact on the planet.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-green-700">Carbon-neutral hosting for all your services</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-green-700">1% of revenue goes to environmental causes</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="h-6 w-6 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-green-700">Paperless operations and digital-first approach</span>
                </li>
              </ul>
            </div>
            <div className="bg-green-200 rounded-2xl aspect-video flex items-center justify-center">
              <div className="text-center">
                <Leaf className="h-24 w-24 text-green-600 mx-auto mb-4" />
                <p className="text-green-800 font-semibold">Sustainable Growth Platform</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-green-700 max-w-2xl mx-auto">
              Choose the plan that fits your needs. All plans include our core sustainability features.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-900">Starter</CardTitle>
                <CardDescription className="text-green-700">Perfect for individuals</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-900 mb-4">$9<span className="text-lg text-green-700">/month</span></div>
                <ul className="space-y-2 text-green-700 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Up to 5 projects
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Basic analytics
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Email support
                  </li>
                </ul>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="border-green-600 border-2 relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-green-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Most Popular
                </span>
              </div>
              <CardHeader>
                <CardTitle className="text-green-900">Professional</CardTitle>
                <CardDescription className="text-green-700">Best for small teams</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-900 mb-4">$29<span className="text-lg text-green-700">/month</span></div>
                <ul className="space-y-2 text-green-700 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Unlimited projects
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Advanced analytics
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Priority support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Team collaboration
                  </li>
                </ul>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Get Started
                </Button>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-green-900">Enterprise</CardTitle>
                <CardDescription className="text-green-700">For large organizations</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-4xl font-bold text-green-900 mb-4">$99<span className="text-lg text-green-700">/month</span></div>
                <ul className="space-y-2 text-green-700 mb-6">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Everything in Professional
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Custom integrations
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    Dedicated support
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                    SLA guarantee
                  </li>
                </ul>
                <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
                  Contact Sales
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-green-900 mb-4">
              Loved by Businesses Worldwide
            </h2>
            <p className="text-xl text-green-700 max-w-2xl mx-auto">
              See what our customers have to say about their experience with EcoGrow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-green-200">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-green-700 mb-4">
                  "EcoGrow has transformed how we approach sustainable business practices. The platform is intuitive and the impact metrics are incredible."
                </p>
                <div className="font-semibold text-green-900">Sarah Johnson</div>
                <div className="text-sm text-green-600">CEO, GreenTech Solutions</div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-green-700 mb-4">
                  "The best investment we've made for our business. Not only are we growing faster, but we're also making a real difference for the environment."
                </p>
                <div className="font-semibold text-green-900">Michael Chen</div>
                <div className="text-sm text-green-600">Founder, EcoStartups</div>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-green-700 mb-4">
                  "Customer support is outstanding, and the platform's commitment to sustainability aligns perfectly with our company values."
                </p>
                <div className="font-semibold text-green-900">Emma Rodriguez</div>
                <div className="text-sm text-green-600">Marketing Director, EarthFirst Co.</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-green-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Grow Your Business Sustainably?
          </h2>
          <p className="text-xl text-green-100 mb-8 max-w-2xl mx-auto">
            Join thousands of businesses that are making a positive impact while achieving their growth goals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-green-600 hover:bg-green-50 px-8 py-3 text-lg">
              Start Your Free Trial
            </Button>
            <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-green-600 px-8 py-3 text-lg">
              Schedule a Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Leaf className="h-8 w-8 text-green-400" />
                <span className="text-xl font-bold">EcoGrow</span>
              </div>
              <p className="text-green-300">
                Building a sustainable future, one business at a time.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-green-300">
                <li><Link href="#" className="hover:text-white transition-colors">Features</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Pricing</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Security</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-green-300">
                <li><Link href="#" className="hover:text-white transition-colors">About</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Blog</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Careers</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Support</h3>
              <ul className="space-y-2 text-green-300">
                <li><Link href="#" className="hover:text-white transition-colors">Help Center</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Contact</Link></li>
                <li><Link href="#" className="hover:text-white transition-colors">Status</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-green-800 mt-8 pt-8 text-center text-green-300">
            <p>&copy; 2024 EcoGrow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}