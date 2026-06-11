'use client';

import Link from 'next/link';
import {
  Egg,
  BarChart3,
  Users,
  Receipt,
  Smartphone,
  ShieldCheck,
  Check,
  Menu,
  X,
} from 'lucide-react';
import { useState } from 'react';

const features = [
  {
    icon: Egg,
    title: 'Control de producción',
    desc: 'Registrá los huevos por gallinero y tamaño (S, M, L, XL). El total se calcula solo, día a día.',
  },
  {
    icon: Users,
    title: 'Clientes y cuenta corriente',
    desc: 'Cada cliente con su saldo siempre exacto. Ventas y pagos actualizan la deuda automáticamente.',
  },
  {
    icon: Receipt,
    title: 'Ventas y facturas',
    desc: 'Cargá ventas en segundos y generá la factura para mandar por WhatsApp.',
  },
  {
    icon: BarChart3,
    title: 'Dashboard en vivo',
    desc: 'Producción, ventas, gastos y deudas en una sola pantalla para arrancar el día.',
  },
  {
    icon: Smartphone,
    title: 'Funciona en el celular',
    desc: 'Se instala como app (PWA) en tu teléfono. Sin tiendas, sin complicaciones.',
  },
  {
    icon: ShieldCheck,
    title: 'Tus datos, seguros',
    desc: 'Cada granja tiene su espacio privado y aislado. Backups automáticos todos los días.',
  },
];

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'para siempre',
    highlight: false,
    cta: 'Empezar gratis',
    features: [
      '1 gallinero',
      'Clientes y ventas ilimitadas',
      'Control de producción',
      'App en el celular (PWA)',
      'Soporte por email',
    ],
  },
  {
    name: 'Pro',
    price: '$5.500',
    period: 'por mes',
    highlight: true,
    cta: 'Probar Pro',
    features: [
      'Gallineros ilimitados',
      'Todo lo del plan Free',
      'Reportes avanzados',
      'Facturas ilimitadas',
      'Backups diarios',
      'Soporte prioritario',
    ],
  },
];

export default function Landing() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-yellow-50 via-white to-orange-50 text-gray-800">
      {/* NAV */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-yellow-100">
        <nav className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 font-extrabold text-lg">
            <span className="inline-flex items-center justify-center w-9 h-9 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 shadow">
              <Egg className="w-5 h-5 text-white" />
            </span>
            Mi Granja Avícola
          </Link>

          <div className="hidden md:flex items-center gap-7 text-sm font-medium">
            <a href="#features" className="hover:text-orange-600 transition">Funciones</a>
            <a href="#pricing" className="hover:text-orange-600 transition">Precios</a>
            <a href="#faq" className="hover:text-orange-600 transition">Preguntas</a>
            <Link href="/login" className="hover:text-orange-600 transition">Ingresar</Link>
            <Link
              href="/login"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold shadow hover:scale-105 transition"
            >
              Empezar gratis
            </Link>
          </div>

          <button
            className="md:hidden p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menú"
          >
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>

        {menuOpen && (
          <div className="md:hidden border-t border-yellow-100 bg-white px-5 py-4 flex flex-col gap-3 text-sm font-medium">
            <a href="#features" onClick={() => setMenuOpen(false)}>Funciones</a>
            <a href="#pricing" onClick={() => setMenuOpen(false)}>Precios</a>
            <a href="#faq" onClick={() => setMenuOpen(false)}>Preguntas</a>
            <Link href="/login" onClick={() => setMenuOpen(false)}>Ingresar</Link>
            <Link
              href="/login"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-semibold text-center"
            >
              Empezar gratis
            </Link>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="max-w-6xl mx-auto px-5 pt-16 pb-20 text-center">
        <span className="inline-block px-4 py-1.5 rounded-full bg-yellow-100 text-orange-700 text-sm font-semibold mb-6">
          🥚 El sistema para tu granja de huevos
        </span>
        <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-tight">
          Manejá tu granja avícola<br />
          <span className="bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
            sin perder un huevo de vista
          </span>
        </h1>
        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
          Producción, clientes, ventas y deudas en un solo lugar. Desde el celular o la computadora,
          fácil y siempre cuadrado.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/login"
            className="px-8 py-4 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white font-bold text-lg shadow-lg shadow-orange-500/30 hover:scale-105 transition"
          >
            Crear mi granja gratis
          </Link>
          <a
            href="#pricing"
            className="px-8 py-4 rounded-full bg-white border border-gray-200 font-bold text-lg hover:border-orange-300 transition"
          >
            Ver precios
          </a>
        </div>
        <p className="mt-4 text-sm text-gray-500">Sin tarjeta de crédito · Gratis para empezar</p>
      </section>

      {/* FEATURES */}
      <section id="features" className="max-w-6xl mx-auto px-5 py-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-3">
          Todo lo que tu granja necesita
        </h2>
        <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
          Dejá los cuadernos y las planillas. Una sola herramienta, pensada para el día a día del campo.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white rounded-2xl p-6 border border-yellow-100 shadow-sm hover:shadow-md transition"
            >
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-yellow-400 to-orange-500 mb-4">
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="font-bold text-lg mb-1.5">{f.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" className="max-w-5xl mx-auto px-5 py-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-3">
          Precios simples y claros
        </h2>
        <p className="text-center text-gray-600 mb-12">
          Empezá gratis. Pasá a Pro cuando tu granja crezca. Cancelás cuando quieras.
        </p>
        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {plans.map((p) => (
            <div
              key={p.name}
              className={`rounded-3xl p-8 border ${
                p.highlight
                  ? 'border-orange-300 bg-white shadow-xl shadow-orange-500/10 relative'
                  : 'border-gray-200 bg-white'
              }`}
            >
              {p.highlight && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-yellow-500 to-orange-500 text-white text-xs font-bold">
                  MÁS ELEGIDO
                </span>
              )}
              <h3 className="text-xl font-bold">{p.name}</h3>
              <div className="mt-4 flex items-end gap-1">
                <span className="text-4xl font-extrabold">{p.price}</span>
                <span className="text-gray-500 mb-1">/ {p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((feat) => (
                  <li key={feat} className="flex items-start gap-2 text-sm">
                    <Check className="w-5 h-5 text-green-500 shrink-0" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/login"
                className={`mt-8 block text-center py-3 rounded-full font-semibold transition ${
                  p.highlight
                    ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg hover:scale-105'
                    : 'bg-gray-100 hover:bg-gray-200'
                }`}
              >
                {p.cta}
              </Link>
            </div>
          ))}
        </div>
        <p className="text-center text-sm text-gray-500 mt-8">
          Pagos seguros con <strong>MercadoPago</strong> 💳
        </p>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-3xl mx-auto px-5 py-16">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-10">
          Preguntas frecuentes
        </h2>
        <div className="space-y-4">
          {[
            {
              q: '¿Necesito instalar algo?',
              a: 'No. Funciona desde el navegador y se puede "instalar" en el celular como una app, sin pasar por ninguna tienda.',
            },
            {
              q: '¿Puedo empezar gratis?',
              a: 'Sí. El plan Free es gratis para siempre e incluye 1 gallinero con clientes y ventas ilimitadas.',
            },
            {
              q: '¿Cómo pago el plan Pro?',
              a: 'Con MercadoPago, de forma mensual. Podés cancelar cuando quieras desde tu cuenta.',
            },
            {
              q: '¿Mis datos están seguros?',
              a: 'Sí. Cada granja tiene su espacio privado y aislado, con backups automáticos todos los días.',
            },
          ].map((item) => (
            <details
              key={item.q}
              className="bg-white rounded-2xl border border-yellow-100 p-5 group"
            >
              <summary className="font-semibold cursor-pointer list-none flex items-center justify-between">
                {item.q}
                <span className="text-orange-500 text-xl group-open:rotate-45 transition-transform">+</span>
              </summary>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="max-w-5xl mx-auto px-5 py-16">
        <div className="rounded-3xl bg-gradient-to-r from-yellow-500 to-orange-500 px-8 py-14 text-center text-white shadow-xl">
          <h2 className="text-3xl sm:text-4xl font-extrabold mb-3">
            Tu granja, ordenada desde hoy
          </h2>
          <p className="text-white/90 mb-8 max-w-xl mx-auto">
            Sumate gratis y empezá a llevar la producción, los clientes y las ventas como un profesional.
          </p>
          <Link
            href="/login"
            className="inline-block px-8 py-4 rounded-full bg-white text-orange-600 font-bold text-lg shadow hover:scale-105 transition"
          >
            Crear mi granja gratis
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-yellow-100 bg-white">
        <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
          <div className="flex items-center gap-2 font-bold text-gray-700">
            <Egg className="w-5 h-5 text-orange-500" />
            Mi Granja Avícola
          </div>
          <p>© {new Date().getFullYear()} Mi Granja Avícola · Hecho con 🥚 para productores</p>
        </div>
      </footer>
    </div>
  );
}
