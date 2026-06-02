"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { CheckCircle, FolderHeart, LayoutDashboard, Search, Smartphone, Tags } from "lucide-react";

export default function LandingPage() {
  const router = useRouter();
  
  // Example features
  const features = [
    {
      title: "Collections",
      description: "Group related links and tools together in dedicated spaces.",
      icon: <FolderHeart className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Smart Organization",
      description: "Drag and drop functionality to arrange your dashboard exactly as you want it.",
      icon: <LayoutDashboard className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Tags & Filters",
      description: "Find exactly what you need with powerful tagging systems.",
      icon: <Tags className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Quick Search",
      description: "Instantly locate resources with our spotlight-like search feature.",
      icon: <Search className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Favorites",
      description: "Keep your most-used tools pinned to the top of your workspace.",
      icon: <CheckCircle className="h-6 w-6 text-indigo-500" />
    },
    {
      title: "Mobile Friendly",
      description: "Access your workspace from any device with our fully responsive design.",
      icon: <Smartphone className="h-6 w-6 text-indigo-500" />
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      
      {/* Header */}
      <header className="absolute inset-x-0 top-0 z-50">
        <nav className="flex items-center justify-between p-6 lg:px-8" aria-label="Global">
          <div className="flex lg:flex-1 items-center gap-3">
            <img src="/workspacehub-icon.svg" alt="WorkspaceHub Logo" className="h-8 w-8" />
            <span className="font-bold text-xl tracking-tight text-slate-900">WorkspaceHub</span>
          </div>
          <div className="flex flex-1 justify-end">
            <Link href="/auth" className="text-sm font-semibold leading-6 text-indigo-600 hover:text-indigo-500 transition-colors">
              Log in <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </nav>
      </header>

      <main>
        {/* Hero Section */}
        <div className="relative isolate pt-14">
          <div className="py-24 sm:py-32 lg:pb-40">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
              <div className="mx-auto max-w-2xl text-center">
                <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-6xl">
                  Organize Everything in One Workspace
                </h1>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Manage links, tools, resources, collections, and bookmarks from a single, beautiful dashboard. Built for modern teams and individuals.
                </p>
                <div className="mt-10 flex items-center justify-center gap-x-6">
                  <Link
                    href="/auth"
                    className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
                  >
                    Get Started
                  </Link>
                  <Link href="#features" className="text-sm font-semibold leading-6 text-slate-900 hover:text-indigo-600 transition-colors">
                    View Features <span aria-hidden="true">↓</span>
                  </Link>
                </div>
              </div>
              
              {/* Dashboard Screenshot Placeholder */}
              <div className="mt-16 flow-root sm:mt-24">
                <div className="-m-2 rounded-xl bg-slate-900/5 p-2 ring-1 ring-inset ring-slate-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
                  <div className="rounded-md bg-white shadow-2xl ring-1 ring-slate-900/10 overflow-hidden aspect-video flex items-center justify-center border border-slate-100">
                     <div className="text-center">
                       <LayoutDashboard className="mx-auto h-12 w-12 text-slate-300 mb-4" />
                       <p className="text-slate-400 font-medium">Dashboard Interface Preview</p>
                     </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Section */}
        <div id="features" className="mx-auto max-w-7xl px-6 lg:px-8 py-24 sm:py-32">
          <div className="mx-auto max-w-2xl lg:text-center">
            <h2 className="text-base font-semibold leading-7 text-indigo-600">Faster Workflows</h2>
            <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Everything you need to stay organized
            </p>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              WorkspaceHub provides a clean, intuitive interface to keep your digital life in order, saving you time and reducing friction.
            </p>
          </div>
          <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              {features.map((feature) => (
                <div key={feature.title} className="flex flex-col bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
                  <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-slate-900">
                    <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-indigo-50">
                      {feature.icon}
                    </div>
                    {feature.title}
                  </dt>
                  <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-slate-600">
                    <p className="flex-auto">{feature.description}</p>
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-indigo-100">
          <div className="px-6 py-24 sm:px-6 sm:py-32 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <h2 className="text-3xl font-bold tracking-tight text-indigo-900 sm:text-4xl">
                Start Organizing Today.
              </h2>
              <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-indigo-700">
                Deploy locally and create your own resource workspace in minutes. Join thousands of users who have streamlined their digital workflow.
              </p>
              <div className="mt-10 flex items-center justify-center gap-x-6">
                <Link
                  href="/auth"
                  className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 transition-all"
                >
                  Launch WorkspaceHub
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>
      
      {/* Footer */}
      <footer className="bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-6 py-12 flex items-center justify-between lg:px-8">
          <div className="flex justify-center gap-x-6">
             <div className="flex items-center gap-2">
                <img src="/workspacehub-icon.svg" className="h-5 w-5 grayscale opacity-50" />
                <span className="text-sm text-slate-500 font-medium">WorkspaceHub</span>
             </div>
          </div>
          <p className="mt-8 text-center text-xs leading-5 text-slate-500 md:order-1 md:mt-0">
            &copy; {new Date().getFullYear()} WorkspaceHub. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
