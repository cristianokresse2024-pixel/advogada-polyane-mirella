import React from 'react';
import { 
  Scale, 
  ShieldCheck, 
  Clock, 
  MessageCircle, 
  ChevronRight, 
  MapPin, 
  Phone, 
  Mail, 
  Home, 
  Briefcase, 
  User, 
  Star,
  Quote
} from 'lucide-react';

const WHATSAPP_NUMBER = "5518997304863"; // Número de WhatsApp para Birigui (DDD 18)
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=Ol%C3%A1%2C%20gostaria%20de%20uma%20orienta%C3%A7%C3%A3o%20jur%C3%ADdica.`;

function CTAButton({ text, className = "", icon = true }: { text: string, className?: string, icon?: boolean }) {
  return (
    <a 
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2 bg-accent hover:bg-accent-hover text-white font-semibold py-4 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1 ${className}`}
    >
      {icon && <MessageCircle className="w-5 h-5" />}
      <span>{text}</span>
    </a>
  );
}

export default function App() {
  return (
    <div className="font-sans text-gray-800 bg-background min-h-screen">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-primary/95 backdrop-blur-md shadow-md border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex-shrink-0 flex items-center">
              <span className="font-serif text-2xl text-white font-bold tracking-wider">
                <span className="text-accent">Polyane</span> Mirella
              </span>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#areas" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Como Ajudamos</a>
              <a href="#sobre" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">A Advogada</a>
              <a href="#como-funciona" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Como Funciona</a>
              <a href="#depoimentos" className="text-gray-300 hover:text-white transition-colors text-sm font-medium">Depoimentos</a>
            </div>
            <div className="flex items-center">
              <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" className="bg-transparent border border-accent text-accent hover:bg-accent hover:text-white px-6 py-2 rounded-full transition-colors text-sm font-semibold flex items-center gap-2">
                <Phone className="w-4 h-4" />
                Falar Agora
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-center" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="max-w-2xl text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-accent font-medium text-sm mb-6">
              <ShieldCheck className="w-4 h-4" />
              <span>Protegendo seus direitos em Birigui e região</span>
            </div>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-white font-bold leading-tight mb-6 drop-shadow-md">
              Não perca seus direitos por falta de orientação correta.
            </h1>
            <p className="text-lg text-gray-300 mb-8 max-w-xl leading-relaxed">
              Problemas com divórcio, herança, dívidas ou empresas não precisam tirar sua paz. Descubra hoje mesmo o que a lei garante a você e como resolver seu problema com segurança e agilidade.
            </p>
            <div className="flex flex-col sm:flex-row items-start gap-4">
              <CTAButton text="Quero resolver meu problema" />
            </div>
            <p className="text-sm text-gray-400 mt-4 flex items-center gap-2">
              <Clock className="w-4 h-4" />
              Resposta rápida pelo WhatsApp
            </p>
          </div>

          <div className="hidden lg:block relative ml-auto">
             <div className="relative w-[400px] h-[500px]">
                {/* Decorative border */}
                <div className="absolute inset-0 border-2 border-accent rounded-t-full translate-x-4 translate-y-4" />
                <img 
                  src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?q=80&w=1000&auto=format&fit=crop" 
                  alt="Dra. Polyane Mirella" 
                  className="absolute inset-0 w-full h-full object-cover rounded-t-full shadow-2xl"
                />
             </div>
          </div>
        </div>
      </section>

      {/* Como posso te ajudar (Pain Points) */}
      <section id="areas" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">Você está passando por alguma destas situações?</h2>
            <p className="text-gray-600">Não deixe a dúvida se transformar em prejuízo. Tratamos seu caso com a dedicação e urgência que ele merece.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <PainCard 
              icon={<Home />}
              title="Divórcio e Família"
              description="Simplificamos processos de divórcio, garantimos o valor justo de pensão alimentícia e cuidamos da guarda dos filhos com sensibilidade e firmeza."
            />
            <PainCard 
              icon={<Briefcase />}
              title="Inventário e Herança"
              description="Evite brigas familiares e perda de patrimônio. Realizamos inventários judiciais e extrajudiciais para liberar a herança no menor tempo possível."
            />
            <PainCard 
              icon={<ShieldCheck />}
              title="Problemas com Empresas"
              description="Nome negativado indevidamente? Comprou e não recebeu? Cobranças abusivas? Exija seus direitos e busque indenização por danos morais."
            />
            <PainCard 
              icon={<User />}
              title="Indenizações"
              description="Se você foi lesado materialmente ou moralmente, lutamos para que você seja compensado financeiramente pelo transtorno sofrido."
            />
            <PainCard 
              icon={<MapPin />}
              title="Problemas com Imóveis"
              description="Análise e elaboração de contratos seguros. Resolução de disputas envolvendo compra, venda ou locação de propriedades."
            />
            <PainCard 
              icon={<Scale />}
              title="Cobranças Judiciais"
              description="Tem valores a receber e não consegue cobrar amigavelmente? Tomamos as medidas legais para recuperar o seu dinheiro rapidamente."
            />
          </div>

          <div className="mt-16 text-center">
            <CTAButton text="Preciso de orientação sobre o meu caso" />
          </div>
        </div>
      </section>

      {/* Sobre a Advogada */}
      <section id="sobre" className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="w-full lg:w-1/2 relative">
               <div className="relative aspect-[4/5] max-w-md mx-auto lg:ml-0">
                  <div className="absolute inset-0 bg-primary-light rounded-3xl -translate-x-4 translate-y-4" />
                  <img 
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop" 
                    alt="Dra. Polyane Mirella" 
                    className="absolute inset-0 w-full h-full object-cover rounded-3xl shadow-xl z-10"
                  />
               </div>
            </div>
            <div className="w-full lg:w-1/2">
              <p className="text-accent font-bold tracking-wider uppercase text-sm mb-2">Quem vai defender você</p>
              <h2 className="font-serif text-3xl md:text-5xl font-bold text-primary mb-6">Dra. Polyane Mirella</h2>
              
              <div className="space-y-4 text-gray-700 text-lg">
                <p>
                  Acredito que o Direito não precisa ser complicado, distante e frio. Atrás de cada processo, existe a vida, o patrimônio e a paz de uma pessoa.
                </p>
                <p>
                  Com atuação direta em <strong>Birigui e região</strong>, escolhi a advocacia para ser uma verdadeira parceira dos meus clientes nos momentos em que eles mais precisam de segurança.
                </p>
                <p className="font-medium text-primary">
                  Meu compromisso é claro: ouvir você com atenção, falar a sua língua (sem juridiquês) e buscar a solução mais rápida e vantajosa para o seu problema.
                </p>
              </div>

              <div className="mt-8 flex gap-6">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary-light">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                     <p className="font-bold text-primary">Atendimento</p>
                     <p className="text-sm text-gray-600">Humanizado</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center text-primary-light">
                    <Scale className="w-6 h-6" />
                  </div>
                  <div>
                     <p className="font-bold text-primary">Atuação</p>
                     <p className="text-sm text-gray-600">Estratégica</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Como funciona */}
      <section id="como-funciona" className="py-24 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold mb-4">Apenas 3 passos para sua tranquilidade</h2>
            <p className="text-gray-300">Resolver o seu problema é mais simples do que você imagina. Sem burocracia desnecessária.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-[1px] bg-white/20" />

            <StepCard 
              number="1"
              title="O Primeiro Contato"
              description="Você clica no botão, nos chama no WhatsApp e conta brevemente a sua situação de forma totalmente confidencial."
            />
            <StepCard 
              number="2"
              title="A Análise do Caso"
              description="Avaliamos os detalhes, entendemos seus direitos e desenhamos a melhor estratégia jurídica para proteger seus interesses."
            />
            <StepCard 
              number="3"
              title="A Solução em Ação"
              description="Tomamos todas as providências legais. Você descansa sabendo que profissionais qualificados estão cuidando de tudo para você."
            />
          </div>

          <div className="mt-16 text-center">
            <CTAButton text="Falar com a advogada no WhatsApp" />
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section id="depoimentos" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-4">O que dizem nossos clientes</h2>
            <p className="text-gray-600">Histórias reais de quem confiou em nosso trabalho e conseguiu superar seus problemas jurídicos.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              text="Eu estava desesperado com meu nome sujo indevidamente por uma loja. Achava que ia demorar anos. A Dra. Polyane não só resolveu rápido, como conseguiu uma indenização que eu nem sabia que tinha direito. Recomendo muito!"
              name="Carlos R."
              role="Problema com empresa"
            />
            <TestimonialCard 
              text="O inventário da minha família estava travado e causando muita briga. Graças ao atendimento atencioso e firme da advogada, conseguimos fazer um acordo e resolver tudo em poucos meses. Devolveu a paz para minha casa."
              name="Fernanda M."
              role="Inventário"
            />
            <TestimonialCard 
              text="No meu divórcio, eu me sentia perdida e com medo de perder contato com meus filhos. A Dra. Polyane me acalmou logo na primeira mensagem, explicou tudo sem usar aquelas palavras difíceis de advogado e defendeu meus direitos do início ao fim."
              name="Luciana T."
              role="Direito de Família"
            />
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-primary-light" />
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary-light/40 rounded-full blur-3xl" />
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6">O tempo passa e seus direitos podem prescrever.</h2>
          <p className="text-xl text-gray-300 mb-10">
            Quanto mais você espera, mais complicado o problema pode ficar. Entre em contato agora e dê o primeiro passo para resolver essa situação.
          </p>
          <CTAButton text="Quero falar com a Dra. Polyane agora" className="text-lg py-5 px-10 shadow-2xl" />
          <p className="mt-8 text-gray-400 text-sm">O atendimento inicial é sigiloso e sem compromisso de contratação.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#061121] text-gray-400 py-12 border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <span className="font-serif text-2xl text-white font-bold tracking-wider block mb-4">
                <span className="text-accent">Polyane</span> Mirella
              </span>
              <p className="text-sm">Advocacia especializada, humana e focada em resultados. Protegendo pessoas e patrimônios em Birigui e região.</p>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Contato</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2"><MapPin className="w-4 h-4 text-accent" /> Birigui - SP e região</li>
                <li className="flex items-center gap-2"><Phone className="w-4 h-4 text-accent" /> (18) 99730-4863</li>
                <li className="flex items-center gap-2"><Mail className="w-4 h-4 text-accent" /> contato@mirellaadvocacia.com.br</li>
              </ul>
            </div>
            <div>
              <h3 className="text-white font-semibold mb-4 uppercase text-sm tracking-wider">Aviso Legal</h3>
              <p className="text-xs leading-relaxed">
                Este site possui caráter informativo, conforme as regras da OAB. O envio de mensagem não confirma a contratação dos serviços. A análise concreta do caso depende de consulta jurídica adequada.
              </p>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm">
            <p>&copy; {new Date().getFullYear()} Polyane Mirella Advocacia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Components

function PainCard({ icon, title, description }: { icon: React.ReactNode, title: string, description: string }) {
  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 group">
      <div className="w-14 h-14 bg-blue-50 text-primary-light rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
        {React.cloneElement(icon as React.ReactElement, { className: 'w-7 h-7' })}
      </div>
      <h3 className="text-xl font-bold text-primary mb-3 font-serif">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function StepCard({ number, title, description }: { number: string, title: string, description: string }) {
  return (
    <div className="relative z-10 flex flex-col items-center text-center p-6">
      <div className="w-20 h-20 bg-accent text-white rounded-full flex items-center justify-center text-3xl font-serif font-bold mb-6 shadow-xl border-4 border-primary">
        {number}
      </div>
      <h3 className="text-xl font-bold mb-3 font-serif">{title}</h3>
      <p className="text-blue-100 leading-relaxed">{description}</p>
    </div>
  );
}

function TestimonialCard({ text, name, role }: { text: string, name: string, role: string }) {
  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 relative">
      <Quote className="absolute top-6 right-8 w-12 h-12 text-blue-50" />
      <div className="flex gap-1 mb-6 text-accent">
        {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-current" />)}
      </div>
      <p className="text-gray-700 italic mb-6 relative z-10">"{text}"</p>
      <div>
        <p className="font-bold text-primary">{name}</p>
        <p className="text-sm text-gray-500">{role}</p>
      </div>
    </div>
  );
}

