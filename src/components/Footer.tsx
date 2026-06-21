import { BookOpen, Mail, Phone, MapPin, Globe, Video } from "lucide-react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-xl">
                <BookOpen className="h-6 w-6 text-white" />
              </div>
              <span className="text-xl font-bold text-white">Paulo English</span>
            </div>
            <p className="text-gray-400 leading-relaxed max-w-md">
              Aprenda ingles de forma pratica e eficiente com aulas em video organizadas
              por nivel e categoria. Do basico ao avancado, no seu ritmo.
            </p>
            <div className="flex gap-3 mt-6">
              <a href="#" className="bg-gray-800 p-2.5 rounded-full hover:bg-blue-600 transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2.5 rounded-full hover:bg-red-600 transition-colors">
                <Video className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Links Rapidos</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="hover:text-white transition-colors">Inicio</Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">Sobre</Link>
              </li>
              <li>
                <Link href="/#pricing" className="hover:text-white transition-colors">Planos</Link>
              </li>
              <li>
                <Link href="/login" className="hover:text-white transition-colors">Entrar</Link>
              </li>
              <li>
                <Link href="/register" className="hover:text-white transition-colors">Matricule-se</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-blue-400" />
                <span>contato@pauloenglish.com</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-blue-400" />
                <span>(11) 99999-9999</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-blue-400" />
                <span>Brasil</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Paulo English. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
}
