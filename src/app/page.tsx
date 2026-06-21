import Link from "next/link";
import Footer from "@/components/Footer";
import {
  BookOpen,
  Play,
  Users,
  Award,
  Star,
  Check,
  ArrowRight,
  Globe,
  Headphones,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Clock,
  Video,
} from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-indigo-700 to-purple-800 animate-gradient">
        <div className="absolute inset-0">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-400/20 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-400/20 rounded-full blur-3xl animate-float-delayed" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-400/10 rounded-full blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-36">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-white space-y-8">
              <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full text-sm border border-white/20">
                <Sparkles className="h-4 w-4 text-yellow-300" />
                <span>Plataforma #1 de Ingles Online no Brasil</span>
              </div>

              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Domine o{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-orange-300">
                  Ingles
                </span>{" "}
                de Forma Pratica e Divertida
              </h1>

              <p className="text-lg md:text-xl text-blue-100 leading-relaxed max-w-lg">
                Aulas em video organizadas por nivel e tema. Aprenda no seu
                ritmo com um professor brasileiro que entende suas dificuldades.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="/register"
                  className="inline-flex items-center justify-center gap-2 bg-white text-blue-700 px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-white/25 transition-all hover:scale-105"
                >
                  Comece Agora Gratis
                  <ArrowRight className="h-5 w-5" />
                </Link>
                <Link
                  href="/#about"
                  className="inline-flex items-center justify-center gap-2 glass text-white px-8 py-4 rounded-full font-semibold hover:bg-white/20 transition-all"
                >
                  <Play className="h-5 w-5" />
                  Saiba Mais
                </Link>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <p className="text-3xl font-bold">500+</p>
                  <p className="text-blue-200 text-sm">Alunos</p>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div className="text-center">
                  <p className="text-3xl font-bold">100+</p>
                  <p className="text-blue-200 text-sm">Video Aulas</p>
                </div>
                <div className="w-px h-12 bg-white/20" />
                <div className="text-center">
                  <p className="text-3xl font-bold">4.9</p>
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3 w-3 fill-yellow-300 text-yellow-300" />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="relative">
                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20 shadow-2xl">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 bg-white/10 rounded-2xl p-4">
                      <div className="bg-green-400/20 p-3 rounded-xl">
                        <Globe className="h-8 w-8 text-green-300" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Gramatica</p>
                        <p className="text-blue-200 text-sm">24 aulas disponiveis</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-2xl p-4">
                      <div className="bg-orange-400/20 p-3 rounded-xl">
                        <MessageCircle className="h-8 w-8 text-orange-300" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Conversacao</p>
                        <p className="text-blue-200 text-sm">18 aulas disponiveis</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-2xl p-4">
                      <div className="bg-purple-400/20 p-3 rounded-xl">
                        <Headphones className="h-8 w-8 text-purple-300" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Listening</p>
                        <p className="text-blue-200 text-sm">15 aulas disponiveis</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-white/10 rounded-2xl p-4">
                      <div className="bg-blue-400/20 p-3 rounded-xl">
                        <BookOpen className="h-8 w-8 text-blue-300" />
                      </div>
                      <div>
                        <p className="text-white font-semibold">Vocabulario</p>
                        <p className="text-blue-200 text-sm">20 aulas disponiveis</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,64C960,75,1056,85,1152,80C1248,75,1344,53,1392,42.7L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section id="about" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-blue-100 text-blue-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Por que nos escolher
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Tudo que voce precisa para{" "}
              <span className="text-blue-600">aprender ingles</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Nossa plataforma foi projetada para brasileiros que querem aprender ingles
              de verdade, com metodo eficiente e acessivel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Video,
                title: "Aulas em Video",
                desc: "Videos de alta qualidade organizados por nivel e categoria para facilitar seu aprendizado.",
                color: "blue",
              },
              {
                icon: TrendingUp,
                title: "Progresso Visivel",
                desc: "Acompanhe sua evolucao com nosso sistema de progresso e marque as aulas concluidas.",
                color: "green",
              },
              {
                icon: Clock,
                title: "No Seu Ritmo",
                desc: "Estude quando e onde quiser. Acesse as aulas 24 horas por dia, 7 dias por semana.",
                color: "purple",
              },
              {
                icon: Users,
                title: "Suporte do Professor",
                desc: "Tire suas duvidas diretamente com o professor. Atendimento personalizado para cada aluno.",
                color: "orange",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="group p-8 rounded-2xl bg-gray-50 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-300 border border-transparent hover:border-gray-100"
              >
                <div
                  className={`inline-flex p-4 rounded-2xl mb-6 ${
                    feature.color === "blue"
                      ? "bg-blue-100 text-blue-600"
                      : feature.color === "green"
                      ? "bg-green-100 text-green-600"
                      : feature.color === "purple"
                      ? "bg-purple-100 text-purple-600"
                      : "bg-orange-100 text-orange-600"
                  }`}
                >
                  <feature.icon className="h-7 w-7" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-500 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Preview */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-indigo-100 text-indigo-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Categorias de Aulas
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Aprenda por <span className="text-indigo-600">categorias</span>
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Escolha o que voce quer aprender e encontre rapidamente as aulas certas para voce.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { name: "Gramatica", icon: BookOpen, count: 24, color: "from-blue-500 to-blue-600", desc: "Regras e estruturas do ingles" },
              { name: "Conversacao", icon: MessageCircle, count: 18, color: "from-green-500 to-emerald-600", desc: "Pratique dialogos do dia a dia" },
              { name: "Vocabulario", icon: Globe, count: 20, color: "from-purple-500 to-purple-600", desc: "Expanda seu repertorio de palavras" },
              { name: "Pronuncia", icon: Headphones, count: 15, color: "from-orange-500 to-orange-600", desc: "Melhore sua fala e entonacao" },
              { name: "Business English", icon: Award, count: 12, color: "from-red-500 to-rose-600", desc: "Ingles para o mundo corporativo" },
              { name: "Expressoes Idiomaticas", icon: Sparkles, count: 10, color: "from-teal-500 to-teal-600", desc: "Fale como um nativo" },
            ].map((cat, i) => (
              <div
                key={i}
                className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
              >
                <div className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${cat.color}`} />
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${cat.color} text-white shrink-0`}>
                    <cat.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-lg">{cat.name}</h3>
                    <p className="text-gray-500 text-sm mt-1">{cat.desc}</p>
                    <p className="text-sm text-blue-600 font-semibold mt-3">{cat.count} aulas</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Levels Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-green-100 text-green-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Niveis de Aprendizado
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Do <span className="text-green-600">basico</span> ao{" "}
              <span className="text-blue-600">avancado</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                level: "Basico",
                tag: "A1-A2",
                desc: "Para quem esta comecando do zero ou tem pouco conhecimento. Aprenda o alfabeto, cumprimentos, frases essenciais e gramatica basica.",
                color: "green",
                topics: ["Alfabeto e Numeros", "Cumprimentos", "Presente Simples", "Vocabulario Basico"],
              },
              {
                level: "Intermediario",
                tag: "B1-B2",
                desc: "Para quem ja consegue se comunicar. Aprimore sua gramatica, expanda vocabulario e pratique conversacao mais avancada.",
                color: "yellow",
                topics: ["Tempos Verbais", "Phrasal Verbs", "Redacao", "Conversacao"],
              },
              {
                level: "Avancado",
                tag: "C1-C2",
                desc: "Para quem quer fluencia. Domine expressoes idiomaticas, ingles formal, debates e textos complexos.",
                color: "red",
                topics: ["Idioms & Slang", "Business English", "Debates", "Textos Academicos"],
              },
            ].map((item, i) => (
              <div
                key={i}
                className={`rounded-2xl p-8 border-2 ${
                  item.color === "green"
                    ? "border-green-200 bg-green-50/50"
                    : item.color === "yellow"
                    ? "border-yellow-200 bg-yellow-50/50"
                    : "border-red-200 bg-red-50/50"
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <span
                    className={`text-sm font-bold px-3 py-1 rounded-full ${
                      item.color === "green"
                        ? "bg-green-100 text-green-700"
                        : item.color === "yellow"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {item.tag}
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.level}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{item.desc}</p>
                <ul className="space-y-2">
                  {item.topics.map((topic, j) => (
                    <li key={j} className="flex items-center gap-2 text-gray-700">
                      <Check className="h-4 w-4 text-blue-500 shrink-0" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-yellow-100 text-yellow-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Depoimentos
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              O que nossos <span className="text-yellow-600">alunos dizem</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Maria Silva",
                text: "Incrivel! Consegui minha certificacao em 6 meses. As aulas sao muito bem organizadas e o professor explica de um jeito que a gente realmente entende.",
                rating: 5,
              },
              {
                name: "Joao Santos",
                text: "Melhor investimento que fiz. As aulas de conversacao mudaram minha confianca para falar ingles no trabalho. Recomendo demais!",
                rating: 5,
              },
              {
                name: "Ana Oliveira",
                text: "Estudar no meu ritmo fez toda a diferenca. Os videos sao curtos, objetivos e muito didaticos. Ja consigo assistir filmes sem legenda!",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <div
                key={i}
                className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 hover:shadow-lg transition-shadow"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, j) => (
                    <Star key={j} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-600 leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-10 h-10 rounded-full flex items-center justify-center text-white font-bold">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">Aluno(a)</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block bg-purple-100 text-purple-700 px-4 py-1.5 rounded-full text-sm font-semibold mb-4">
              Planos
            </span>
            <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">
              Escolha o plano <span className="text-purple-600">ideal</span> para voce
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Comece gratis e faca upgrade quando quiser. Sem compromisso.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                name: "Gratis",
                price: "R$ 0",
                period: "/mes",
                desc: "Perfeito para experimentar",
                features: [
                  "5 aulas gratuitas",
                  "Acesso ao nivel basico",
                  "1 categoria",
                  "Acompanhamento de progresso",
                ],
                cta: "Comece Gratis",
                popular: false,
                color: "gray",
              },
              {
                name: "Premium",
                price: "R$ 49",
                period: "/mes",
                desc: "Mais popular entre os alunos",
                features: [
                  "Acesso a todas as aulas",
                  "Todos os niveis",
                  "Todas as categorias",
                  "Acompanhamento de progresso",
                  "Suporte por email",
                  "Certificado de conclusao",
                ],
                cta: "Assinar Premium",
                popular: true,
                color: "blue",
              },
              {
                name: "VIP",
                price: "R$ 99",
                period: "/mes",
                desc: "Experiencia completa",
                features: [
                  "Tudo do Premium",
                  "Aulas ao vivo semanais",
                  "Mentoria individual",
                  "Material exclusivo PDF",
                  "Grupo VIP no WhatsApp",
                  "Suporte prioritario 24h",
                ],
                cta: "Assinar VIP",
                popular: false,
                color: "purple",
              },
            ].map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-8 ${
                  plan.popular
                    ? "bg-gradient-to-br from-blue-600 to-indigo-700 text-white shadow-2xl shadow-blue-500/25 scale-105"
                    : "bg-white border-2 border-gray-100"
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <span className="bg-gradient-to-r from-yellow-400 to-orange-400 text-gray-900 px-4 py-1 rounded-full text-sm font-bold">
                      Mais Popular
                    </span>
                  </div>
                )}
                <div className="mb-6">
                  <h3
                    className={`text-xl font-bold mb-1 ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.name}
                  </h3>
                  <p
                    className={`text-sm ${
                      plan.popular ? "text-blue-200" : "text-gray-500"
                    }`}
                  >
                    {plan.desc}
                  </p>
                </div>
                <div className="mb-8">
                  <span
                    className={`text-4xl font-bold ${
                      plan.popular ? "text-white" : "text-gray-900"
                    }`}
                  >
                    {plan.price}
                  </span>
                  <span
                    className={plan.popular ? "text-blue-200" : "text-gray-500"}
                  >
                    {plan.period}
                  </span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, j) => (
                    <li key={j} className="flex items-center gap-2">
                      <Check
                        className={`h-5 w-5 shrink-0 ${
                          plan.popular ? "text-blue-200" : "text-blue-500"
                        }`}
                      />
                      <span
                        className={
                          plan.popular ? "text-blue-100" : "text-gray-600"
                        }
                      >
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`block w-full text-center py-3 rounded-full font-semibold transition-all ${
                    plan.popular
                      ? "bg-white text-blue-700 hover:shadow-lg"
                      : "bg-gray-900 text-white hover:bg-gray-800"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-r from-blue-600 to-indigo-700">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Pronto para comecar sua jornada?
          </h2>
          <p className="text-blue-100 text-lg mb-10 max-w-2xl mx-auto">
            Junte-se a centenas de alunos que ja estao transformando suas vidas
            atraves do ingles. Comece hoje mesmo, e gratis!
          </p>
          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-blue-700 px-10 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-white/25 transition-all hover:scale-105"
          >
            Criar Minha Conta Gratis
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
