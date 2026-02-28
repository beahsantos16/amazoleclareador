import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Star, ChevronDown, Lock, MousePointerClick, Truck, Wallet, Sparkles, ShieldCheck } from "lucide-react";
import { CtaButton } from "@/components/CtaButton";

// Import Assets
import productImage from "@assets/Amazolé_2_(Aberto)_(1)_1772298900206.png";
import altProductImage from "@assets/Design_sem_nome_(41)_1772298887332.png";
import sealImage from "@assets/pngwing.com_1772298372232.png";
import ba1 from "@assets/images_(1)_1772298372230.jpg";
import ba2 from "@assets/Tratamento-para-Acne-e-Manchas-nas-Costas-1024x520_1772298887333.jpg";
import ba3 from "@assets/BBL-BA-7-min_1772298887335.png";
import test1 from "@assets/maria-Cristina-Delvecchio_1772298854293.jpeg";
import test2 from "@assets/1_La_crtzFkNmrKJu41jvKQQ_1772298859400.jpg";
import test3 from "@assets/21e6881e7b0a28cd9cb1140274bcebee_1772298868019.jpg";

// Reusable Animation Wrapper
function FadeIn({ children, delay = 0, className = "" }: { children: React.ReactNode, delay?: number, className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// --- Sections ---

function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-pink-100 shadow-sm">
      <div className="bg-[#e63982] text-white text-[10px] md:text-sm font-bold text-center py-2 px-4 uppercase tracking-widest">
        Pague somente na entrega – Sem golpes, sem risco!
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="font-display font-bold text-2xl md:text-3xl tracking-wider text-[#e63982]">AMAZOLÉ</span>
        </div>
        <div className="hidden md:block text-sm font-medium text-foreground/80">
          Creme Esfoliante Clareador Nº1 do Brasil
        </div>
        <a 
          href="https://app.coinzz.com.br/checkout/1-unidade-51rkw-0"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#e63982] hover:bg-[#d1246b] text-white px-5 py-2 rounded-full text-xs md:text-sm font-bold transition-all shadow-md hover:shadow-lg hover:-translate-y-0.5"
        >
          COMPRAR AGORA
        </a>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden bg-gradient-soft relative">
      <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/clean-textile.png')] opacity-10 pointer-events-none mix-blend-multiply"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 items-center relative z-10">
        <FadeIn>
          <h1 className="text-4xl md:text-5xl lg:text-[4rem] font-display font-medium text-foreground leading-[1.2] mb-6">
            Creme Esfoliante Clareador que Elimina Manchas Escuras nas Axilas, Virilha, Melasma e Marcas de Acne
          </h1>
          <p className="text-lg md:text-xl text-foreground/80 mb-8 leading-[1.6] font-normal">
            O Creme Esfoliante Clareador AMAZOLÉ que clareia todos os tipos de manchas e transforma sua pele em poucas semanas.
          </p>
          <ul className="space-y-4 mb-10">
            {[
              "Clareia manchas escuras nas axilas",
              "Clareia virilhas escuras",
              "Auxilia no clareamento do melasma",
              "Reduz manchas e marcas de acne",
              "Esfolia suavemente enquanto promove clareamento",
              "Um único produto para vários tipos de uso"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3">
                <CheckCircle2 className="w-6 h-6 text-[#e63982] shrink-0" />
                <span className="font-semibold text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
          <div className="bg-white/70 backdrop-blur-sm p-5 rounded-2xl border border-pink-200 inline-block mb-8 shadow-sm">
            <span className="block text-xs uppercase tracking-widest font-bold text-[#e63982] mb-1">Oferta Exclusiva</span>
            <span className="text-2xl md:text-3xl font-bold text-foreground">1 Unidade por apenas <span className="text-[#e63982]">R$137,90</span></span>
          </div>
          <CtaButton className="items-start" />
        </FadeIn>
        
        <FadeIn delay={0.2} className="relative mt-8 md:mt-0">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] md:w-[500px] md:h-[500px] bg-pink-300/40 rounded-full blur-[80px] z-0"></div>
          <div className="relative z-10 animate-float flex justify-center">
            <img 
              src={productImage} 
              alt="Creme Clareador Amazolé" 
              className="w-[85%] max-w-[450px] object-contain drop-shadow-[0_30px_30px_rgba(230,57,130,0.25)]"
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Credibility() {
  return (
    <section className="py-16 md:py-20 bg-white border-y border-pink-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <FadeIn className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-12">
          <div className="bg-gradient-soft p-6 rounded-full shadow-inner border border-pink-50 shrink-0">
            <img src={sealImage} alt="Selo de Aprovação" className="w-24 h-24 md:w-32 md:h-32 object-contain" />
          </div>
          <div className="text-center md:text-left max-w-xl">
            <h2 className="text-2xl md:text-3xl font-display font-medium mb-4 text-foreground">
              Qualidade e Segurança Comprovadas
            </h2>
            <div className="inline-block bg-green-100 text-green-800 font-medium px-4 py-1.5 rounded-full text-xs md:text-sm tracking-wide mb-5">
              APROVADO PELA ANVISA
            </div>
            <p className="text-foreground/70 leading-[1.6] md:text-lg font-normal">
              O Creme Clareador AMAZOLÉ é APROVADO PELA ANVISA e segue todos os padrões de qualidade e segurança exigidos no Brasil. Produto regularizado, testado e seguro para uso nas áreas indicadas.
            </p>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Problem() {
  return (
    <section className="py-24 md:py-32 bg-[#d1246b] text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pink-900/30 rounded-full blur-[80px]"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeIn>
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-medium mb-8 leading-tight drop-shadow-md">
            Você já tentou de tudo e nada resolveu?
          </h2>
          <p className="text-lg md:text-2xl text-white/90 leading-[1.6] mb-12 max-w-3xl mx-auto font-normal">
            Manchas na pele acabam com a autoestima. Você evita usar biquíni, shorts, regatas e até se sente insegura na intimidade. Produtos caros prometem milagres... e nada acontece. Você merece uma solução que <span className="font-medium underline decoration-white/40 underline-offset-8">realmente funcione</span>.
          </p>
          <CtaButton variant="white" className="mt-8 mx-auto" />
        </FadeIn>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section className="py-20 md:py-32 bg-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-12 md:gap-20 items-center">
        <FadeIn className="order-2 md:order-1 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-blue-100/60 rounded-full blur-[60px] z-0"></div>
          <img 
            src={altProductImage} 
            alt="Creme Amazolé em destaque" 
            className="relative z-10 w-[90%] max-w-[450px] mx-auto drop-shadow-2xl rounded-3xl"
          />
        </FadeIn>
        
        <FadeIn delay={0.2} className="order-1 md:order-2">
          <h2 className="text-3xl md:text-5xl font-display font-medium mb-6 text-foreground leading-[1.2]">
            A Solução Definitiva Para Uma <span className="text-[#e63982] italic">Pele Clara e Uniforme</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/75 leading-[1.6] mb-6 font-normal">
            O Creme Esfoliante Clareador AMAZOLÉ combina ação esfoliante suave com ativos clareadores potentes que ajudam a remover células mortas e agir diretamente nas manchas.
          </p>
          <p className="text-lg md:text-xl text-foreground/75 leading-[1.6] mb-6 font-normal">
            Ele pode ser utilizado nas axilas, virilhas escuras, manchas de melasma, manchas solares e marcas de acne.
          </p>
          <p className="text-lg md:text-xl text-foreground/75 leading-[1.6] mb-10 font-medium text-[#e63982]">
            Um único produto, múltiplos benefícios para sua pele.
          </p>
          <CtaButton className="items-start" />
        </FadeIn>
      </div>
    </section>
  );
}

function Benefits() {
  const benefits = [
    "Pele mais clara e uniforme",
    "Autoestima elevada",
    "Resultados visíveis em poucas semanas",
    "Fórmula segura e testada",
    "Um único produto para clarear diferentes tipos de manchas"
  ];
  
  return (
    <section className="py-20 md:py-28 bg-[#fff5f8]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white p-8 md:p-16 rounded-[2.5rem] shadow-xl shadow-pink-100/50 border border-pink-50 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100 rounded-bl-[100px] -z-0"></div>
          
          <FadeIn className="relative z-10">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium mb-10 text-foreground">
              Tudo o que você ganha ao usar <span className="text-[#e63982]">AMAZOLÉ</span>
            </h2>
            <ul className="space-y-4 mb-12 text-left max-w-2xl mx-auto">
              {benefits.map((b, i) => (
                <li key={i} className="flex items-center gap-4 p-4 md:p-5 bg-gradient-soft rounded-2xl border border-white shadow-sm hover:shadow-md transition-shadow">
                  <div className="bg-[#e63982] rounded-full p-1.5 shrink-0 shadow-inner">
                    <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6 text-white" />
                  </div>
                  <span className="font-medium text-foreground/90 text-[15px] md:text-lg leading-[1.5]">{b}</span>
                </li>
              ))}
            </ul>
            <div className="mb-10 bg-pink-50 inline-block px-8 py-4 rounded-3xl border border-pink-100">
              <p className="text-sm font-bold text-pink-800 uppercase tracking-widest mb-1">Preço Especial</p>
              <p className="text-2xl font-display font-bold text-foreground">
                Somente <span className="text-[#e63982] text-4xl md:text-5xl">R$137,90</span>
              </p>
            </div>
            <CtaButton className="mx-auto" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function BeforeAndAfter() {
  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-medium text-foreground mb-6">
            Resultados Reais de <span className="text-[#e63982] italic">Clientes Reais</span>
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto font-normal leading-[1.6]">
            Veja a transformação impressionante após algumas semanas de uso.
          </p>
        </FadeIn>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {[ba1, ba2, ba3].map((img, i) => (
            <FadeIn key={i} delay={i * 0.15}>
              <div className="rounded-3xl overflow-hidden shadow-xl shadow-pink-100/60 border-4 border-pink-50 relative group">
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm text-xs font-bold px-4 py-1.5 rounded-full text-[#e63982] z-10 shadow-sm uppercase tracking-wide">
                  Antes & Depois
                </div>
                <img 
                  src={img} 
                  alt="Antes e depois do tratamento Amazolé" 
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-105 transition-transform duration-700" 
                />
              </div>
            </FadeIn>
          ))}
        </div>
        
        <FadeIn>
          <CtaButton className="mx-auto" />
        </FadeIn>
      </div>
    </section>
  );
}

function Testimonials() {
  const testimonials = [
    { img: test1, text: "Eu não acreditava mais que minhas manchas fossem sumir. O Amazolé me devolveu a vontade de usar blusinhas sem manga. Estou maravilhada com o resultado na terceira semana!", name: "Carolina S." },
    { img: test2, text: "Minha virilha era bem escura por causa de depilação e atrito. Comprei com medo, mas graças a Deus funcionou. E o melhor de tudo foi poder pagar só na entrega, me deu muita segurança.", name: "Beatriz M." },
    { img: test3, text: "Melhor compra que fiz! O creme tem um cheirinho ótimo, rende muito e clareou manchas de sol do meu rosto que o dermatologista disse que só sairiam com laser.", name: "Fernanda T." },
  ];

  return (
    <section className="py-20 md:py-32 bg-gradient-soft border-t border-pink-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            O Que Estão Falando Sobre <span className="text-[#e63982]">AMAZOLÉ</span>
          </h2>
        </FadeIn>
        
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t, i) => (
            <FadeIn key={i} delay={i * 0.2} className="h-full">
              <div className="bg-white p-8 md:p-10 rounded-[2.5rem] shadow-xl shadow-pink-100/50 border border-white relative h-full flex flex-col hover:-translate-y-2 transition-transform duration-300">
                <div className="flex gap-1.5 mb-6">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-foreground/80 italic mb-10 flex-grow text-lg leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-5 mt-auto bg-pink-50/50 p-4 rounded-2xl">
                  <img src={t.img} alt={t.name} className="w-16 h-16 rounded-full object-cover ring-4 ring-[#e63982]/20" />
                  <div>
                    <h4 className="font-bold text-foreground text-lg">{t.name}</h4>
                    <span className="text-[11px] text-green-600 font-bold flex items-center gap-1 uppercase tracking-wider mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Compra Verificada
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
        <FadeIn>
          <CtaButton className="mx-auto" />
        </FadeIn>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { icon: MousePointerClick, title: "Faça o Pedido", desc: "Preencha seus dados de entrega online, de forma rápida e 100% segura, sem precisar de cartão de crédito." },
    { icon: Truck, title: "Envio Rápido", desc: "Seu pedido é processado e enviado no mesmo dia diretamente para o seu endereço." },
    { icon: Wallet, title: "Pague na Entrega", desc: "Você só entrega o dinheiro quando o entregador estiver na sua porta com o produto." },
    { icon: Sparkles, title: "Pele Nova", desc: "Comece a usar o AMAZOLÉ e veja as manchas desaparecerem em poucas semanas de uso." }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16 md:mb-24">
          <h2 className="text-3xl md:text-5xl font-display font-medium mb-6 text-foreground">
            Como Funciona?
          </h2>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto font-normal leading-[1.6]">
            Comprar o AMAZOLÉ é fácil, seguro e sem dor de cabeça.
          </p>
        </FadeIn>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20 relative">
          <div className="hidden lg:block absolute top-12 left-0 w-full border-t-2 border-dashed border-pink-200 z-0"></div>
          
          {steps.map((s, i) => (
            <FadeIn key={i} delay={i * 0.15} className="relative z-10">
              <div className="bg-gradient-soft w-24 h-24 mx-auto rounded-[2rem] flex items-center justify-center mb-8 shadow-xl shadow-pink-100/50 border-4 border-white rotate-3 hover:rotate-0 transition-transform">
                <s.icon className="w-10 h-10 text-[#e63982]" />
              </div>
              <div className="text-center px-4">
                <h3 className="font-display font-medium text-xl md:text-2xl mb-4 text-foreground">
                  <span className="text-[#e63982] mr-2">{i + 1}.</span>{s.title}
                </h3>
                <p className="text-foreground/70 text-[15px] leading-[1.6] font-normal">{s.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
        
        <FadeIn>
          <CtaButton className="mx-auto" />
        </FadeIn>
      </div>
    </section>
  );
}

function SafetyAndOffer() {
  return (
    <section className="py-20 md:py-32 bg-[#fff5f8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center bg-white p-8 md:p-16 rounded-[3rem] shadow-2xl shadow-pink-100 border border-pink-100 relative overflow-hidden">
          
          <FadeIn className="relative z-10">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-800 px-5 py-2.5 rounded-full font-medium text-sm tracking-wide mb-8">
              <Lock className="w-4 h-4" /> Compra 100% Segura
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-medium mb-6 text-foreground leading-tight">
              Você não paga nada antecipado.
            </h2>
            <p className="text-lg text-foreground/75 mb-8 leading-[1.6] font-normal">
              Não precisa colocar cartão de crédito na internet. Não corre risco de fraude ou golpes. <strong className="text-[#e63982] font-medium">Você só paga quando o produto estiver nas suas mãos.</strong>
            </p>
            <div className="bg-yellow-50 border border-yellow-200 p-6 rounded-2xl">
              <h4 className="font-bold text-yellow-800 flex items-center gap-2 mb-3 text-lg">
                ⚠️ Estoque Limitado
              </h4>
              <p className="text-[15px] text-yellow-700 leading-relaxed font-medium">
                Devido à alta demanda e à facilidade do pagamento na entrega, nosso estoque pode esgotar a qualquer momento. Garanta o seu hoje.
              </p>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2} className="bg-gradient-soft p-10 md:p-12 rounded-[2.5rem] text-center border-4 border-white shadow-xl relative z-10">
            <div className="absolute top-0 right-0 bg-[#e63982] text-white text-xs font-bold px-10 py-1.5 rotate-45 translate-x-8 translate-y-6 shadow-md uppercase tracking-widest">
              OFERTA
            </div>
            <h3 className="font-display font-bold text-3xl mb-2 text-foreground">Oferta Especial</h3>
            <p className="text-foreground/60 mb-8 uppercase tracking-widest text-xs font-bold">Por Tempo Limitado</p>
            
            <div className="mb-10 bg-white/50 backdrop-blur py-8 rounded-3xl border border-white">
              <span className="text-5xl md:text-6xl font-display font-bold text-[#e63982] drop-shadow-sm">R$137,90</span>
              <span className="block text-sm text-foreground/70 font-bold mt-3 uppercase tracking-wider">Pagamento exclusivo na entrega</span>
            </div>
            
            <CtaButton showSubtext={false} className="w-full mx-auto scale-105" />
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

function FaqItem({ question, answer }: { question: string, answer: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-pink-100 last:border-0">
      <button 
        onClick={() => setOpen(!open)}
        className="w-full py-6 md:py-8 flex items-center justify-between text-left focus:outline-none group"
      >
        <span className="font-display font-bold text-xl md:text-2xl text-foreground pr-4 group-hover:text-[#e63982] transition-colors">{question}</span>
        <div className={`p-2 rounded-full transition-colors duration-300 shrink-0 ${open ? 'bg-[#e63982] text-white' : 'bg-pink-50 text-[#e63982]'}`}>
          <ChevronDown className={`w-6 h-6 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-foreground/70 text-lg leading-relaxed font-medium">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function Faq() {
  const faqs = [
    {
      q: "Preciso pagar antes?",
      a: "Não. Você não paga absolutamente nada adiantado. Você paga o valor apenas quando receber o produto na sua casa."
    },
    {
      q: "É aprovado pela Anvisa?",
      a: "Sim. O produto é aprovado pela Anvisa e segue todos os mais rigorosos padrões de segurança exigidos no Brasil, garantindo uma aplicação segura e sem riscos à saúde."
    },
    {
      q: "Funciona para melasma?",
      a: "Sim. Foi desenvolvido com ativos potentes especialmente para agir nas camadas mais profundas, promovendo resultados excelentes até mesmo em casos de melasma, manchas de sol e manchas escuras nas axilas e virilhas."
    }
  ];

  return (
    <section className="py-20 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Perguntas Frequentes
          </h2>
        </FadeIn>
        
        <FadeIn>
          <div className="bg-white rounded-3xl shadow-xl shadow-pink-50 border border-pink-100 p-6 md:p-10">
            {faqs.map((f, i) => (
              <FaqItem key={i} question={f.q} answer={f.a} />
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24 md:py-40 bg-[#d1246b] text-white text-center relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl bg-white/5 rounded-full blur-[120px] z-0"></div>
      
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <FadeIn>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-display font-bold mb-8 drop-shadow-lg leading-tight">
            Não sofra mais com manchas!
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-12 font-light">
            Garanta agora o seu AMAZOLÉ por apenas <strong className="font-bold">R$137,90</strong> e pague somente quando receber.
          </p>
          <CtaButton variant="white" className="mx-auto md:scale-110 md:origin-top" />
        </FadeIn>
      </div>
    </section>
  );
}

function FloatingCTA() {
  return (
    <motion.div 
      initial={{ y: 150 }}
      animate={{ y: 0 }}
      transition={{ delay: 1, type: "spring", stiffness: 260, damping: 20 }}
      className="fixed bottom-0 left-0 right-0 p-4 bg-white/95 backdrop-blur-md border-t border-pink-100 shadow-[0_-10px_30px_rgba(0,0,0,0.08)] md:hidden z-50"
    >
      <a 
        href="https://app.coinzz.com.br/checkout/1-unidade-51rkw-0"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-[#e63982] hover:bg-[#d1246b] text-white text-center py-3.5 px-4 rounded-xl font-bold text-lg shadow-lg flex items-center justify-center gap-2 uppercase tracking-wide"
      >
        COMPRAR AGORA
      </a>
      <p className="text-[11px] text-center mt-2.5 font-bold text-green-600 flex items-center justify-center gap-1 uppercase tracking-widest">
        <ShieldCheck className="w-3.5 h-3.5" /> Pague só na entrega
      </p>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-pink-200 selection:text-pink-900 pb-28 md:pb-0">
      <Header />
      <main>
        <Hero />
        <Credibility />
        <Problem />
        <Solution />
        <Benefits />
        <BeforeAndAfter />
        <Testimonials />
        <HowItWorks />
        <SafetyAndOffer />
        <Faq />
        <FinalCTA />
      </main>
      <FloatingCTA />
    </div>
  );
}
