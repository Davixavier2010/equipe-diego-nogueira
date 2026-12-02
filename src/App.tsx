import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  Phone,
  Clock,
  Menu,
  X,
  ArrowUpRight,
  Award,
  Users,
  Calendar,
  UserCheck,
  ShoppingBag,
} from 'lucide-react';
import { submitTrialLead, type TrialLead } from './lib/supabase';

const TEAM_DATA = {
  name: 'Equipe Diego Nogueira',
  subtitle: 'Equipe Diego Nogueira — Kickboxing Fighting Team',
  motto: 'Disciplina • Foco • Evolução',
  phoneDisplay: '(12) 99179-9606',
  whatsappUrl:
    'https://wa.me/5512991799606?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20uma%20aula%20experimental%20de%20Kickboxing.',
  catalogUrl: 'https://wa.me/c/5512991799606',
  instagramHandle: '@equipediegonogueira',
  instagramUrl: 'https://www.instagram.com/equipediegonogueira/',
  address: 'Av. Comendador Vicente de Paulo Penido, 594 — Jardim Aquarius, São José dos Campos - SP',
};

const WEEKDAY_SCHEDULE = [
  {
    time: '18h às 19h',
    group: 'Infantil',
    details: 'Coordenação motora, disciplina, respeito e fundamentos do Kickboxing.',
  },
  {
    time: '19h às 20h',
    group: 'Jovens',
    details: 'Técnica intermediária, agilidade, condicionamento físico e autoconfiança.',
  },
  {
    time: '20h às 21h',
    group: 'Adultos',
    details: 'Treino completo de Kickboxing para condicionamento, defesa pessoal e alta performance.',
  },
];

const STORE_ITEMS = [
  {
    name: 'Camiseta Oficial Equipe Diego Nogueira',
    description: 'Modelo camuflado verde e preto com brasão do rinoceronte no peito e estampa nas costas.',
    tag: 'Uniforme Oficial',
  },
  {
    name: 'Equipamentos & Acessórios de Treino',
    description: 'Luvas, bandagens, caneleiras e itens personalizados para seus treinos de Kickboxing.',
    tag: 'Catálogo WhatsApp',
  },
];

export function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState<TrialLead>({
    full_name: '',
    whatsapp: '',
    experience_level: 'iniciante',
    preferred_shift: 'noite',
    goal: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formData.full_name.trim() || !formData.whatsapp.trim()) {
      setSubmitState('error');
      setErrorMessage('Preencha seu nome e WhatsApp para continuar.');
      return;
    }

    setSubmitting(true);
    setSubmitState('idle');
    setErrorMessage('');

    const result = await submitTrialLead(formData);
    setSubmitting(false);

    if (result.ok) {
      setSubmitState('success');
      setFormData({
        full_name: '',
        whatsapp: '',
        experience_level: 'iniciante',
        preferred_shift: 'noite',
        goal: '',
      });
    } else {
      setSubmitState('error');
      setErrorMessage(result.error ?? 'Erro ao enviar. Tente novamente.');
    }
  }

  return (
    <div className="min-h-screen bg-[#090A09] text-[#F4F4F5]">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-[#242920] bg-[#090A09]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a
            href="#inicio"
            className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#EAB308]"
          >
            <img
              src="/images/hero-rhino.jpg"
              alt="Logo Equipe Diego Nogueira"
              className="h-10 w-10 rounded-lg object-cover border border-[#EAB308]/50"
            />
            <span className="font-bold tracking-tight text-white text-lg">
              Equipe Diego Nogueira
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A1A1AA]">
            <a href="#professor" className="hover:text-white transition-colors">
              O Professor
            </a>
            <a href="#horarios" className="hover:text-white transition-colors">
              Horários
            </a>
            <a href="#turma" className="hover:text-white transition-colors">
              A Turma
            </a>
            <a href="#loja" className="hover:text-white transition-colors">
              Loja
            </a>
            <a href="#agendar" className="hover:text-white transition-colors">
              Aula Experimental
            </a>
            <a
              href={TEAM_DATA.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#EAB308] hover:text-white transition-colors"
            >
              <ArrowUpRight className="h-4 w-4" />
              {TEAM_DATA.instagramHandle}
            </a>
          </nav>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden rounded-lg p-2 text-[#A1A1AA] hover:bg-[#121411] hover:text-white"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-t border-[#242920] bg-[#090A09] px-5 py-4 space-y-3"
            >
              <a
                href="#professor"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-medium text-[#F4F4F5]"
              >
                O Professor
              </a>
              <a
                href="#horarios"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-medium text-[#F4F4F5]"
              >
                Horários
              </a>
              <a
                href="#loja"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-medium text-[#F4F4F5]"
              >
                Loja Oficial
              </a>
              <a
                href="#agendar"
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-base font-medium text-[#EAB308]"
              >
                Agendar Aula Experimental
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main>
        {/* Hero Section */}
        <section
          id="inicio"
          className="relative overflow-hidden border-b border-[#242920] bg-[#090A09]"
        >
          {/* Camo & fence background image */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-cover bg-center opacity-55"
            style={{ backgroundImage: "url('/images/hero-bg.jpg')" }}
          />
          {/* Extended low-contrast gradient fading into black */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#090A09]/35 via-[#090A09]/75 to-[#090A09]"
          />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-16 lg:grid-cols-12 lg:items-center lg:py-24">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7 space-y-6"
            >
              <h1 className="text-4xl font-black tracking-[-0.03em] text-white sm:text-6xl leading-[1.05]">
                Kickboxing com disciplina, foco e evolução.
              </h1>
              <p className="max-w-[60ch] text-lg text-[#A1A1AA] leading-relaxed">
                Treinos estruturados por faixa etária — do infantil ao adulto — além de acompanhamento individual com Personal nos finais de semana.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href="#agendar"
                  className="inline-flex items-center justify-center rounded-xl bg-[#4B5832] border border-[#65A30D]/40 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-[#4B5832]/25 hover:bg-[#3B4726] transition-colors"
                >
                  Agendar aula experimental
                </motion.a>
                <motion.a
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  href={TEAM_DATA.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#242920] bg-[#121411] px-6 py-3.5 text-base font-semibold text-white hover:border-[#EAB308]/50 transition-colors"
                >
                  Falar no WhatsApp
                  <ArrowUpRight className="h-4 w-4 text-[#EAB308]" />
                </motion.a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-5"
            >
              <div className="relative overflow-hidden rounded-2xl border border-[#242920] bg-[#121411]">
                <img
                  src="/images/hero-rhino.jpg"
                  alt="Brasão Equipe Diego Nogueira - Kickboxing"
                  className="w-full h-auto object-cover"
                />
                <div className="border-t border-[#242920] bg-[#090A09]/95 px-5 py-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-[#EAB308] tracking-wide">
                    {TEAM_DATA.motto}
                  </span>
                  <span className="rounded-lg bg-[#4B5832]/30 border border-[#65A30D]/30 px-2.5 py-1 text-xs font-semibold text-[#D9F99D]">
                    +60 alunos ativos
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Valores & União Section (Logo após a primeira dobra) */}
        <section id="valores" className="border-b border-[#242920] bg-[#121411]/40">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl border border-[#242920] bg-[#121411] aspect-[16/10]">
                <img
                  src="/images/turma-4.jpg"
                  alt="Turma da Equipe Diego Nogueira reunida no tatame"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Muito além da técnica no tatame
              </h2>
              <p className="text-lg text-[#D4D4D8] leading-relaxed">
                Na <strong className="text-white">Equipe Diego Nogueira</strong>, o Kickboxing vai muito além dos golpes. Ensinamos disciplina, respeito e o valor de <strong className="text-white">ajudar uns aos outros</strong> dentro e fora do tatame.
              </p>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Cada treino fortalece o corpo e o caráter: quem já domina a técnica apoia quem está começando, criando um ambiente acolhedor onde todos evoluem juntos.
              </p>
            </div>
          </div>
        </section>

        {/* Horários & Personal Section */}
        <section id="horarios" className="mx-auto max-w-6xl px-5 py-20 border-b border-[#242920]">
          <div className="mb-10 max-w-2xl space-y-3">
            <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
              Grade de horários
            </h2>
            <p className="text-[#A1A1AA] text-base leading-relaxed">
              Turmas organizadas por faixa etária de segunda a quinta, treino especial às sextas e atendimento exclusivo com Personal nos finais de semana.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Segunda a Quinta */}
            <div className="lg:col-span-7 rounded-2xl border border-[#242920] bg-[#121411] p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-[#242920] pb-4">
                <div>
                  <h3 className="text-xl font-extrabold text-white">Segunda, Terça, Quarta e Quinta</h3>
                  <p className="text-sm text-[#A1A1AA]">Kickboxing por faixa etária</p>
                </div>
                <Clock className="h-5 w-5 text-[#EAB308]" />
              </div>

              <div className="space-y-4">
                {WEEKDAY_SCHEDULE.map((slot) => (
                  <div
                    key={slot.time}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-[#242920] bg-[#090A09] p-4"
                  >
                    <div>
                      <span className="inline-block rounded-md bg-[#4B5832]/30 border border-[#65A30D]/30 px-2.5 py-0.5 text-xs font-bold text-[#D9F99D] mb-1">
                        {slot.time}
                      </span>
                      <h4 className="text-lg font-bold text-white">{slot.group}</h4>
                      <p className="text-sm text-[#A1A1AA]">{slot.details}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sexta + Finais de Semana (Personal) */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="rounded-2xl border border-[#242920] bg-[#121411] p-6 space-y-3">
                <span className="inline-block rounded-md bg-[#242920] px-2.5 py-1 text-xs font-bold text-[#EAB308]">
                  Sexta-feira • 18h30 às 20h
                </span>
                <h3 className="text-xl font-extrabold text-white">Treino Especial &amp; Sparring</h3>
                <p className="text-sm text-[#A1A1AA] leading-relaxed">
                  Sessão focada em condicionamento físico, manopla, movimentação e sparring controlado para consolidar a técnica da semana.
                </p>
              </div>

              <div className="flex-1 rounded-2xl border-2 border-[#EAB308]/50 bg-[#4B5832]/15 p-6 sm:p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-md bg-[#EAB308] px-2.5 py-1 text-xs font-black text-[#090A09]">
                    Sábados e Domingos
                  </span>
                  <UserCheck className="h-5 w-5 text-[#EAB308]" />
                </div>
                <h3 className="text-2xl font-extrabold text-white">
                  Aulas com Personal (Individual)
                </h3>
                <p className="text-sm text-[#E4E4E7] leading-relaxed">
                  Atendimento 100% individualizado com o Professor Diego Nogueira. Ideal para acelerar sua evolução técnica, corrigir postura, preparar para competições ou treinar no seu ritmo com horário agendado.
                </p>
                <a
                  href={TEAM_DATA.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#EAB308] hover:underline"
                >
                  Consultar disponibilidade de Personal
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Nossa Turma & Tatame Gallery */}
        <section id="turma" className="mx-auto max-w-6xl px-5 py-20 border-b border-[#242920]">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-[#242920] bg-[#121411] aspect-[16/10]">
              <img
                src="/images/turma-6.jpg"
                alt="Espaço e recepção do Studio Diego Nogueira"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="lg:col-span-5 space-y-5">
              <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Nosso espaço de treino
              </h2>
              <p className="text-base text-[#D4D4D8] leading-relaxed">
                O <strong className="text-white">Studio Diego Nogueira</strong> oferece um ambiente organizado, acolhedor e preparado para receber crianças, jovens e adultos com conforto e segurança.
              </p>
              <p className="text-sm text-[#A1A1AA] leading-relaxed">
                Localizado no Jardim Aquarius, em São José dos Campos, com fácil acesso e estrutura completa para os treinos de Kickboxing e atendimentos individuais.
              </p>
            </div>
          </div>
        </section>

        {/* Loja Oficial Section */}
        <section id="loja" className="mx-auto max-w-6xl px-5 py-20">
          <div className="rounded-2xl border border-[#242920] bg-[#121411] p-7 sm:p-10 space-y-8">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div className="max-w-2xl space-y-3">
                <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                  Loja Oficial da Equipe
                </h2>
                <p className="text-[#A1A1AA] text-base leading-relaxed">
                  Vista a camisa da Equipe Diego Nogueira dentro e fora do tatame. Confira nossas camisetas oficiais, uniformes de treino e equipamentos disponíveis diretamente pelo catálogo no WhatsApp.
                </p>
              </div>

              <motion.a
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={TEAM_DATA.catalogUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2.5 rounded-xl bg-[#EAB308] px-6 py-3.5 text-base font-black text-[#090A09] hover:bg-[#CA8A04] transition-colors"
              >
                <ShoppingBag className="h-5 w-5" />
                Ver catálogo completo no WhatsApp
                <ArrowUpRight className="h-4 w-4" />
              </motion.a>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {STORE_ITEMS.map((item) => (
                <div
                  key={item.name}
                  className="rounded-xl border border-[#242920] bg-[#090A09] p-5 space-y-1.5"
                >
                  <span className="inline-block text-xs font-bold text-[#EAB308]">
                    {item.tag}
                  </span>
                  <h3 className="text-lg font-bold text-white">{item.name}</h3>
                  <p className="text-sm text-[#A1A1AA]">{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Professor Diego Nogueira Section (por último antes do agendamento) */}
        <section id="professor" className="border-t border-[#242920] bg-[#121411]/40">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-5 py-20 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-[#242920] bg-[#121411]">
                <img
                  src="/images/diego-nogueira.jpg"
                  alt="Professor Diego Nogueira - Faixa Preta 4º Dan"
                  className="h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#090A09] via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-[#EAB308]/30 bg-[#090A09]/90 px-4 py-3 backdrop-blur-md">
                  <p className="text-base font-extrabold text-white">Diego Nogueira</p>
                  <p className="text-xs font-semibold text-[#EAB308]">
                    Faixa Preta 4º Dan • Kickboxing
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-white sm:text-4xl">
                Liderança dentro e fora do tatame
              </h2>
              <p className="text-lg text-[#D4D4D8] leading-relaxed">
                Com <strong className="text-white">10 anos de experiência</strong> formando atletas e praticantes, o Professor <strong className="text-white">Diego Nogueira (Faixa Preta 4º Dan)</strong> conduz uma metodologia que une técnica apurada de <strong className="text-white">Kickboxing</strong> com respeito, disciplina e evolução constante.
              </p>
              <p className="text-base text-[#A1A1AA] leading-relaxed">
                Hoje a equipe conta com <strong className="text-white">mais de 60 alunos</strong> treinando regularmente em turmas divididas por idade e ritmo, garantindo atenção individualizada para crianças, jovens e adultos.
              </p>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 pt-2">
                <div className="rounded-xl border border-[#242920] bg-[#090A09] p-4">
                  <Award className="h-5 w-5 text-[#EAB308] mb-2" />
                  <p className="text-xl font-black text-white">4º Dan</p>
                  <p className="text-xs text-[#A1A1AA]">Faixa Preta</p>
                </div>
                <div className="rounded-xl border border-[#242920] bg-[#090A09] p-4">
                  <Calendar className="h-5 w-5 text-[#65A30D] mb-2" />
                  <p className="text-xl font-black text-white">10 anos</p>
                  <p className="text-xs text-[#A1A1AA]">Dando aula</p>
                </div>
                <div className="rounded-xl border border-[#242920] bg-[#090A09] p-4">
                  <Users className="h-5 w-5 text-[#EAB308] mb-2" />
                  <p className="text-xl font-black text-white">+60 alunos</p>
                  <p className="text-xs text-[#A1A1AA]">Em atividade</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Contact & Booking Section */}
        <section id="agendar" className="border-t border-[#242920] bg-[#121411]/50">
          <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-5 py-20 lg:grid-cols-12">
            {/* Left: Real Contact & Location */}
            <div className="lg:col-span-5 space-y-8">
              <div className="space-y-3">
                <h2 className="text-3xl font-extrabold tracking-[-0.02em] text-white">
                  Onde estamos e contato
                </h2>
                <p className="text-[#A1A1AA] leading-relaxed">
                  Venha conhecer o tatame, conversar com o Professor Diego Nogueira e fazer sua aula experimental.
                </p>
              </div>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <MapPin className="h-5 w-5 shrink-0 text-[#EAB308] mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Endereço</p>
                    <p className="text-sm text-[#A1A1AA] leading-relaxed">{TEAM_DATA.address}</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="h-5 w-5 shrink-0 text-[#EAB308] mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Telefone / WhatsApp</p>
                    <a
                      href={TEAM_DATA.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#D9F99D] hover:underline"
                    >
                      {TEAM_DATA.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-[#EAB308] mt-0.5" />
                  <div>
                    <p className="font-semibold text-white">Instagram</p>
                    <a
                      href={TEAM_DATA.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-[#D9F99D] hover:underline"
                    >
                      {TEAM_DATA.instagramHandle}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Supabase Trial Form */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#242920] bg-[#090A09] p-6 sm:p-8">
                <h3 className="text-2xl font-extrabold text-white mb-2">
                  Agende sua aula experimental
                </h3>
                <p className="text-sm text-[#A1A1AA] mb-6">
                  Deixe seus dados abaixo e nossa equipe confirma o melhor horário para você.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full_name" className="block text-sm font-medium text-[#E4E4E7] mb-1.5">
                        Nome completo
                      </label>
                      <input
                        id="full_name"
                        type="text"
                        required
                        value={formData.full_name}
                        onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                        placeholder="Seu nome"
                        className="w-full rounded-xl border border-[#242920] bg-[#121411] px-4 py-2.5 text-sm text-white placeholder-[#71717A] focus:border-[#65A30D] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="whatsapp" className="block text-sm font-medium text-[#E4E4E7] mb-1.5">
                        WhatsApp
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        required
                        value={formData.whatsapp}
                        onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                        placeholder="(12) 99999-9999"
                        className="w-full rounded-xl border border-[#242920] bg-[#121411] px-4 py-2.5 text-sm text-white placeholder-[#71717A] focus:border-[#65A30D] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="experience_level" className="block text-sm font-medium text-[#E4E4E7] mb-1.5">
                        Nível atual
                      </label>
                      <select
                        id="experience_level"
                        value={formData.experience_level}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            experience_level: e.target.value as TrialLead['experience_level'],
                          })
                        }
                        className="w-full rounded-xl border border-[#242920] bg-[#121411] px-4 py-2.5 text-sm text-white focus:border-[#65A30D] focus:outline-none"
                      >
                        <option value="iniciante">Iniciante (nunca treinei)</option>
                        <option value="intermediario">Intermediário</option>
                        <option value="competidor">Competidor / Atleta</option>
                      </select>
                    </div>

                    <div>
                      <label htmlFor="preferred_shift" className="block text-sm font-medium text-[#E4E4E7] mb-1.5">
                        Turma / Horário
                      </label>
                      <select
                        id="preferred_shift"
                        value={formData.preferred_shift}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            preferred_shift: e.target.value as TrialLead['preferred_shift'],
                          })
                        }
                        className="w-full rounded-xl border border-[#242920] bg-[#121411] px-4 py-2.5 text-sm text-white focus:border-[#65A30D] focus:outline-none"
                      >
                        <option value="manha">Infantil (18h às 19h)</option>
                        <option value="tarde">Jovens (19h às 20h)</option>
                        <option value="noite">Adultos (20h às 21h) / Personal</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="goal" className="block text-sm font-medium text-[#E4E4E7] mb-1.5">
                      Objetivo principal (opcional)
                    </label>
                    <input
                      id="goal"
                      type="text"
                      value={formData.goal}
                      onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
                      placeholder="Ex: Condicionamento, defesa pessoal, Personal no fim de semana..."
                      className="w-full rounded-xl border border-[#242920] bg-[#121411] px-4 py-2.5 text-sm text-white placeholder-[#71717A] focus:border-[#65A30D] focus:outline-none"
                    />
                  </div>

                  {submitState === 'error' && (
                    <p className="rounded-lg bg-red-500/10 border border-red-500/30 px-4 py-2.5 text-sm text-red-400">
                      {errorMessage}
                    </p>
                  )}

                  {submitState === 'success' && (
                    <p className="rounded-lg bg-emerald-500/10 border border-emerald-500/30 px-4 py-2.5 text-sm text-emerald-400">
                      Solicitação registrada! Em breve nossa equipe entra em contato pelo WhatsApp.
                    </p>
                  )}

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.99 }}
                    type="submit"
                    disabled={submitting}
                    className="w-full rounded-xl bg-[#4B5832] border border-[#65A30D]/40 px-6 py-3.5 text-base font-bold text-white hover:bg-[#3B4726] disabled:opacity-60 transition-colors"
                  >
                    {submitting ? 'Enviando...' : 'Confirmar agendamento'}
                  </motion.button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[#242920] py-8 text-center text-sm text-[#71717A]">
        <div className="mx-auto max-w-6xl px-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>{TEAM_DATA.subtitle}</p>
          <p>{TEAM_DATA.phoneDisplay} • {TEAM_DATA.instagramHandle}</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
