"use client";

import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import { useState } from "react";
import { Menu, X, BookOpen, LogOut, User, LayoutDashboard, Shield } from "lucide-react";

export default function Navbar() {
  const { data: session } = useSession();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white/95 backdrop-blur-sm shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2">
              <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2 rounded-xl">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
                Paulo English
              </span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Inicio
            </Link>
            <Link href="/#about" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Sobre
            </Link>
            <Link href="/#pricing" className="text-gray-600 hover:text-blue-600 transition-colors font-medium">
              Planos
            </Link>
            {session ? (
              <div className="flex items-center gap-4">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
                >
                  <LayoutDashboard className="h-4 w-4" />
                  Dashboard
                </Link>
                {session.user.role === "admin" && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors font-medium"
                  >
                    <Shield className="h-4 w-4" />
                    Admin
                  </Link>
                )}
                <div className="flex items-center gap-3 pl-4 border-l border-gray-200">
                  <div className="flex items-center gap-2">
                    <div className="bg-blue-100 p-1.5 rounded-full">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <span className="text-sm font-medium text-gray-700">{session.user.name}</span>
                  </div>
                  <button
                    onClick={() => signOut({ callbackUrl: "/" })}
                    className="flex items-center gap-1 text-gray-500 hover:text-red-500 transition-colors text-sm"
                  >
                    <LogOut className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="text-gray-600 hover:text-blue-600 transition-colors font-medium"
                >
                  Entrar
                </Link>
                <Link
                  href="/register"
                  className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-5 py-2 rounded-full font-medium hover:shadow-lg hover:shadow-blue-500/25 transition-all"
                >
                  Matricule-se
                </Link>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-4 py-3 space-y-2">
            <Link href="/" className="block py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>
              Inicio
            </Link>
            <Link href="/#about" className="block py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>
              Sobre
            </Link>
            <Link href="/#pricing" className="block py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>
              Planos
            </Link>
            {session ? (
              <>
                <Link href="/dashboard" className="block py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>
                  Dashboard
                </Link>
                {session.user.role === "admin" && (
                  <Link href="/admin" className="block py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>
                    Admin
                  </Link>
                )}
                <button
                  onClick={() => signOut({ callbackUrl: "/" })}
                  className="block py-2 text-red-500 font-medium"
                >
                  Sair
                </button>
              </>
            ) : (
              <>
                <Link href="/login" className="block py-2 text-gray-600 font-medium" onClick={() => setIsOpen(false)}>
                  Entrar
                </Link>
                <Link
                  href="/register"
                  className="block py-2 text-blue-600 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  Matricule-se
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
