import { useEffect, useRef, useState } from 'react';
import { MapPin, Phone, Star, Clock } from 'lucide-react';
import { company } from '@/constants';
import { scrollToId } from '@/lib/scrollTo';
import WhatsAppButton from './WhatsAppButton';

const titleLine1 = ['Clínica', 'veterinária'];

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [parallaxOffset, setParallaxOffset] = useState(0);

  useEffect(() => {
    const timer = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(timer);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const rect = sectionRef.current?.getBoundingClientRect();
        if (rect && rect.bottom > 0) {
          setParallaxOffset(rect.top * -0.15);
        }
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="inicio"
      className="relative overflow-hidden bg-brand-800 pt-20 pb-20 lg:pt-28 lg:pb-28"
    >
      {/* Background image overlay with gentle parallax */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/6235114/pexels-photo-6235114.jpeg?auto=compress&cs=tinysrgb&h=1080&w=1920"
          alt=""
          className="parallax-slow h-full w-full scale-110 object-cover opacity-20"
          style={{ transform: `translateY(${parallaxOffset}px) scale(1.1)` }}
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/95 via-brand-800/90 to-brand-700/85" />
      </div>

      {/* Decorative shapes */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 -top-10 h-72 w-72 rounded-full bg-brand-500/20 blur-3xl animate-float-slow" />
        <div className="absolute right-10 top-20 h-80 w-80 rounded-full bg-accent-500/15 blur-3xl animate-float" />
        <div className="absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-brand-400/10 blur-3xl animate-float-slow" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
        {/* Text */}
        <div className="text-center lg:text-left">
          {/* 24h badge */}
          <div
            className={`mb-6 inline-flex items-center gap-2 rounded-full bg-accent-500/15 px-4 py-2 text-sm font-semibold text-accent-300 ring-1 ring-accent-400/30 backdrop-blur transition-all duration-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'}`}
          >
            <Clock className="h-4 w-4 transition-transform duration-300 hover:rotate-12" />
            <span>Atendimento 24 horas • Todos os dias</span>
          </div>

          <h1 className="text-balance text-4xl font-extrabold leading-[1.1] text-white sm:text-5xl lg:text-5xl xl:text-6xl">
            {titleLine1.map((word, i) => (
              <span key={word} className="word-clip">
                <span
                  className={`word-reveal ${mounted ? 'is-visible' : ''}`}
                  style={{ transitionDelay: `${0.15 + i * 0.09}s` }}
                >
                  {word}{' '}
                </span>
              </span>
            ))}
            <span className="mt-1 block bg-gradient-to-r from-accent-400 to-accent-500 bg-clip-text text-transparent">
              {['24', 'horas'].map((word, i) => (
                <span key={word} className="word-clip">
                  <span
                    className={`word-reveal ${mounted ? 'is-visible' : ''}`}
                    style={{ transitionDelay: `${0.33 + i * 0.09}s` }}
                  >
                    {word}{' '}
                  </span>
                </span>
              ))}
            </span>
            <span
              className={`mt-1 block text-3xl font-bold text-brand-100 transition-opacity duration-700 sm:text-4xl lg:text-4xl xl:text-5xl ${mounted ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: '0.55s' }}
            >
              em Rio Branco, AC
            </span>
          </h1>

          <p
            className={`mx-auto mt-6 max-w-xl text-base leading-relaxed text-brand-100/80 transition-all duration-700 sm:text-lg lg:mx-0 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
            style={{ transitionDelay: '0.7s' }}
          >
            Consultas, cirurgias, exames, vacinas, banho e tosa, pet shop, hotel pet e taxi pet — tudo em um só lugar para o seu pet.
          </p>

          <div
            className={`mt-8 flex flex-col items-center gap-3 transition-all duration-700 sm:flex-row lg:justify-start ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-5 opacity-0'}`}
            style={{ transitionDelay: '0.9s' }}
          >
            <WhatsAppButton
              label="Falar com a PetClin"
              size="lg"
              message="Olá! Encontrei a PetClin pelo site e gostaria de saber mais sobre o atendimento."
            />
            <button
              type="button"
              onClick={() => scrollToId('localizacao')}
              className="pc-btn-light w-full transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/25 sm:w-auto"
            >
              <MapPin className="h-5 w-5" />
              Como chegar
            </button>
          </div>

          {/* Trust indicators */}
          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-4 lg:justify-start">
            <div
              className={`flex items-center gap-2 transition-all duration-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
              style={{ transitionDelay: '1.2s' }}
            >
              <div className="flex gap-0.5">
                {[1, 2, 3, 4, 5].map((n) => (
                  <Star
                    key={n}
                    className={`h-4 w-4 fill-accent-400 text-accent-400 ${mounted ? 'animate-star-pop' : 'opacity-0'}`}
                    style={mounted ? { animationDelay: `${1.2 + n * 0.13}s` } : undefined}
                  />
                ))}
              </div>
              <span
                className={`text-sm font-medium text-white/90 transition-all duration-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'}`}
                style={{ transitionDelay: '2s' }}
              >
                {company.googleRating} no Google
              </span>
            </div>
            <div
              className={`hidden h-5 w-px bg-white/20 transition-opacity duration-500 sm:block ${mounted ? 'opacity-100' : 'opacity-0'}`}
              style={{ transitionDelay: '2.25s' }}
            />
            <span
              className={`inline-flex items-center gap-1.5 text-sm text-white/70 transition-all duration-500 ${mounted ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'}`}
              style={{ transitionDelay: '2.4s' }}
            >
              <Phone className="h-4 w-4" /> {company.phone}
            </span>
          </div>
        </div>

        {/* Image with mask reveal */}
        <div className="relative">
          <div className="relative overflow-hidden rounded-4xl shadow-2xl ring-1 ring-white/10">
            <img
              src="https://images.pexels.com/photos/6235650/pexels-photo-6235650.jpeg?auto=compress&cs=tinysrgb&h=900&w=1200"
              alt="Veterinário examinando um cão com estetoscópio em clínica veterinária"
              className={`img-reveal h-[340px] w-full object-cover sm:h-[440px] lg:h-[520px] ${mounted ? 'is-visible' : ''}`}
              style={{ transitionDelay: mounted ? '0.5s' : '0s' }}
              loading="eager"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-950/50 via-transparent to-transparent" />
          </div>

          {/* Floating rating badge */}
          <div
            className={`absolute -bottom-5 left-1/2 -translate-x-1/2 transition-all duration-700 ${mounted ? 'opacity-100' : 'opacity-0'}`}
          >
            <div
              className={`animate-float transition-transform duration-700 ${mounted ? '' : 'translate-y-4'}`}
            >
              <div className="flex items-center gap-3 rounded-2xl bg-white px-5 py-3.5 shadow-xl">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50">
                  <Star className="h-6 w-6 fill-accent-500 text-accent-500" />
                </div>
                <div className="leading-tight">
                  <p className="text-base font-extrabold text-gray-900">{company.googleRating}</p>
                  <p className="text-xs text-gray-500">no Google</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wave divider */}
      <svg className="absolute bottom-0 left-0 w-full text-white" viewBox="0 0 1440 80" fill="none" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 80V40C240 0 480 0 720 20C960 40 1200 60 1440 30V80H0Z" fill="currentColor" />
      </svg>
    </section>
  );
}
