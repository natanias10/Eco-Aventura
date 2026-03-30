import React from 'react';
import { ArrowRight, Brain, Users, Lightbulb, Gamepad2, GraduationCap, Leaf } from 'lucide-react';

interface LandingPageProps {
  onEnter: () => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onEnter }) => {
  return (
    <div className="min-h-screen bg-white text-gray-800 overflow-y-auto w-full">
      {/* Hero Section */}
      <header className="relative h-screen flex flex-col items-center justify-center text-center px-4 overflow-hidden bg-gradient-to-br from-green-500 to-emerald-700 text-white">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1501854140884-074cf2b2c7c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/50 to-transparent"></div>
        
        {/* Floating Elements */}
        <div className="absolute top-20 left-20 animate-float opacity-30">
          <Leaf size={64} />
        </div>
        <div className="absolute bottom-40 right-20 animate-float opacity-30" style={{ animationDelay: '1s' }}>
          <Gamepad2 size={80} />
        </div>

        <div className="z-10 max-w-4xl mx-auto space-y-6 animate-fade-in-up">
          <div className="inline-block bg-white/20 backdrop-blur-md rounded-full px-6 py-2 border border-white/30 mb-4">
            <span className="uppercase tracking-widest text-sm font-bold">Mais Ciência na Escola • CNPq • Fiocruz Bahia</span>
          </div>
          
          <h1 className="text-7xl md:text-9xl font-extrabold tracking-tight text-shadow-lg mb-2 text-white">
            Eco<span className="text-yellow-300">Aventura</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-emerald-50 max-w-2xl mx-auto font-light leading-relaxed">
            Uma jornada de aprendizado dinâmico e inclusivo, onde a educação encontra a diversão em um mundo de descobertas.
          </p>

          <button 
            onClick={onEnter}
            className="group mt-8 bg-yellow-400 text-yellow-900 text-xl font-bold py-5 px-10 rounded-full shadow-[0_6px_0_rgb(202,138,4)] hover:shadow-[0_4px_0_rgb(202,138,4)] hover:translate-y-[2px] active:translate-y-[6px] active:shadow-none transition-all flex items-center gap-3 mx-auto"
          >
            Começar Aventura
            <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="absolute bottom-10 animate-bounce">
          <p className="text-sm opacity-70">Role para saber mais</p>
        </div>
      </header>

      {/* About Section */}
      <section className="py-20 px-6 bg-emerald-50">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-3 text-emerald-700 mb-2">
              <GraduationCap className="w-8 h-8" />
              <h2 className="text-3xl font-bold">O Projeto</h2>
            </div>
            <p className="text-lg leading-relaxed text-gray-700">
              O <strong className="text-emerald-700">EcoAventura</strong> nasceu do desejo de transformar a sala de aula. 
              Inserido no programa <em>Mais Ciência na Escola</em> e apoiado pelo CNPq e Fiocruz Bahia, este projeto 
              busca criar um espaço de aprendizagem dinâmico, motivador e acessível.
            </p>
            <p className="text-lg leading-relaxed text-gray-700">
              A aplicação de jogos didáticos no ambiente escolar favorece o engajamento e a participação ativa dos alunos, 
              sendo uma ferramenta poderosa para a construção significativa do conhecimento.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white p-6 rounded-2xl shadow-xl transform rotate-3 hover:rotate-0 transition-transform duration-300">
              <div className="h-24 bg-emerald-100 rounded-xl mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-emerald-800">CNPq</span>
              </div>
              <p className="text-sm text-center text-gray-500 font-bold">Apoio à Pesquisa</p>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-xl transform -rotate-3 hover:rotate-0 transition-transform duration-300 mt-8">
               <div className="h-24 bg-red-100 rounded-xl mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-red-800">Fiocruz</span>
              </div>
              <p className="text-sm text-center text-gray-500 font-bold">Ciência & Saúde</p>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Section */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Impacto Educacional</h2>
            <p className="text-xl text-gray-500 max-w-3xl mx-auto">
              Como os jogos didáticos promovem a transformação social e o desenvolvimento integral dos estudantes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-blue-50 rounded-3xl p-8 border border-blue-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-blue-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-blue-500/30">
                <Users size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Inclusão e Equidade</h3>
              <p className="text-gray-600 leading-relaxed">
                Especialmente benéfico para estudantes com necessidades específicas. O jogo é adaptável, promovendo um ambiente onde todos podem aprender e se divertir juntos.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-amber-50 rounded-3xl p-8 border border-amber-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-amber-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-amber-500/30">
                <Brain size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Pensamento Crítico</h3>
              <p className="text-gray-600 leading-relaxed">
                Estimula a investigação e a compreensão prática. A metodologia ativa incentiva a resolução de problemas e a criatividade, habilidades essenciais para o futuro.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-rose-50 rounded-3xl p-8 border border-rose-100 hover:shadow-2xl transition-shadow duration-300">
              <div className="w-14 h-14 bg-rose-500 rounded-2xl flex items-center justify-center text-white mb-6 shadow-lg shadow-rose-500/30">
                <Lightbulb size={28} />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">Aprender Brincando</h3>
              <p className="text-gray-600 leading-relaxed">
                Um ambiente seguro para experimentar e errar sem medo. Torna o conteúdo divertido e fácil de fixar, desenvolvendo autonomia e competências socioemocionais.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer / Call to Action */}
      <footer className="bg-gray-900 text-white py-20 px-6 text-center">
        <h2 className="text-4xl font-bold mb-8">Pronto para começar?</h2>
        <button 
          onClick={onEnter}
          className="bg-emerald-500 hover:bg-emerald-400 text-white text-xl font-bold py-4 px-12 rounded-full shadow-lg transform hover:scale-105 transition-all"
        >
          Entrar no EcoAventura
        </button>
        <div className="mt-12 text-gray-500 text-sm">
          <p>© 2024 EcoAventura. Projeto Mais Ciência na Escola.</p>
          <p>Desenvolvido com foco em acessibilidade e educação.</p>
        </div>
      </footer>
    </div>
  );
};