import { useRef } from "react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { TestimonialCard } from "@/components/TestimonialCard";
import { BenefitCard } from "@/components/BenefitCard";
import { Header } from "@/components/Header";
import { 
  Truck, 
  Gift, 
  RefreshCw, 
  Sparkles, 
  Phone, 
  Mail,
  Instagram,
  Facebook,
  MessageCircle,
  ChevronDown
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import heroImage from "@/assets/hero-christmas.jpg";
import productWreath from "@/assets/product-wreath.jpg";
import productGifts from "@/assets/product-gifts.jpg";
import productKit from "@/assets/product-kit.jpg";
import productOrnaments from "@/assets/product-ornaments.jpg";
import productTree from "@/assets/product-tree.jpg";
import productTreeSmall from "@/assets/product-tree-small.jpg";
import productStockings from "@/assets/product-stockings.jpg";
import productTableRunner from "@/assets/product-table-runner.jpg";
import productLights from "@/assets/product-lights.jpg";
import productAdventCalendar from "@/assets/product-advent-calendar.jpg";
import productCandles from "@/assets/product-candles.jpg";
import productDoormat from "@/assets/product-doormat.jpg";
import familyChristmas from "@/assets/family-christmas.jpg";

const Index = () => {
  const productsRef = useRef<HTMLElement>(null);

  const scrollToProducts = () => {
    productsRef.current?.scrollIntoView({ 
      behavior: "smooth",
      block: "start"
    });
  };

  return (
    <div className="min-h-screen">
      <Header />
      {/* Hero Section */}
      <section 
        className="relative h-screen flex items-center justify-center text-center px-4 pt-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.5)), url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
          <h1 className="font-playfair text-6xl md:text-7xl font-bold text-white leading-tight">
            O Natal dos Sonhos <br />
            <span className="text-gradient-gold">Começa Aqui ✨</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto leading-relaxed">
            Decorações, presentes e kits natalinos que transformam qualquer momento em magia — com descontos especiais por tempo limitado.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-lg px-8 py-6 glow-gold font-semibold"
              onClick={scrollToProducts}
            >
              Explorar Coleção Natal Encantado 🎄
            </Button>
          </div>
          <div className="flex gap-4 justify-center items-center text-white text-sm">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5" />
              <span>Frete Rápido</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>Estoque Limitado</span>
            </div>
          </div>
        </div>
        <ChevronDown className="absolute bottom-8 left-1/2 -translate-x-1/2 w-8 h-8 text-white animate-bounce" />
      </section>

      {/* História e Conexão */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="font-playfair text-4xl md:text-5xl font-bold text-foreground">
                Criamos o Natal Encantado para você
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Para reacender o brilho nos olhos, o cheirinho de pinheiro no ar e o calor de cada abraço trocado nessa época mágica.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                O Natal é mais do que presentes — é criar memórias que aquecem o coração para sempre. E nós entendemos o valor sentimental de cada detalhe que faz dessa data algo verdadeiramente especial.
              </p>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src={familyChristmas} 
                alt="Família celebrando o Natal"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Produtos - Decorações */}
      <section ref={productsRef} className="py-20 px-4 scroll-mt-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-playfair text-5xl font-bold text-foreground">
              Decorações <span className="text-gradient-christmas">Encantadas</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transforme cada canto da sua casa em um cenário mágico de Natal
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard 
              id="arvore-pequena"
              image={productTreeSmall}
              title="Árvore de Natal Decorada 1,50m"
              description="Perfeita para ambientes menores! Já vem decorada com enfeites premium em vermelho e dourado."
              price="R$ 99,90"
              originalPrice="R$ 499,90"
              badge="🔥 80% OFF - OFERTA IMPERDÍVEL!"
            />
            <ProductCard 
              id="arvore-completa"
              image={productTree}
              title="Árvore de Natal Decorada 1,80m"
              description="Árvore premium com decoração completa — só desembalar e deixar sua casa brilhar."
              price="R$ 599,90"
              originalPrice="R$ 899,90"
              badge="⭐ 33% OFF - DESTAQUE"
            />
            <ProductCard 
              id="pisca-pisca-led"
              image={productLights}
              title="Pisca-Pisca LED 10 Metros"
              description="Iluminação mágica com efeito cascata para árvore, janelas e ambientes. Baixo consumo de energia."
              price="R$ 49,90"
              originalPrice="R$ 89,90"
              badge="Super Oferta ⚡"
            />
            <ProductCard 
              id="guirlanda-premium"
              image={productWreath}
              title="Guirlanda Artesanal Premium"
              description="Nossa guirlanda artesanal transforma sua porta em um convite à alegria. Feita à mão com muito carinho."
              price="R$ 89,90"
              originalPrice="R$ 149,90"
              badge="40% OFF"
            />
            <ProductCard 
              id="meias-natalinas"
              image={productStockings}
              title="Kit 4 Meias Natalinas Luxo"
              description="Meias decorativas premium com detalhes bordados. Perfeitas para pendurar e encher de presentes."
              price="R$ 69,90"
              originalPrice="R$ 119,90"
              badge="Mais Vendido 🎄"
            />
            <ProductCard 
              id="kit-enfeites"
              image={productOrnaments}
              title="Kit 24 Enfeites Luxo"
              description="Conjunto exclusivo com enfeites em vermelho e dourado para uma decoração impecável."
              price="R$ 79,90"
              originalPrice="R$ 139,90"
              badge="43% OFF"
            />
            <ProductCard 
              id="caminho-mesa"
              image={productTableRunner}
              title="Caminho de Mesa Natalino"
              description="Tecido nobre com estampa festiva. Deixe sua mesa de ceia ainda mais elegante e acolhedora."
              price="R$ 54,90"
              originalPrice="R$ 89,90"
              badge="Novidade"
            />
            <ProductCard 
              id="tapete-entrada"
              image={productDoormat}
              title="Tapete Natalino de Entrada"
              description="Receba seus convidados com charme! Tapete antiderrapante com mensagem festiva."
              price="R$ 39,90"
              badge="Preço Especial 🎁"
            />
          </div>
        </div>
      </section>

      {/* Produtos - Presentes */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-playfair text-5xl font-bold text-foreground">
              Presentes <span className="text-gradient-gold">Mágicos</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ideias criativas e emocionais para surpreender quem você ama
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ProductCard 
              id="calendario-advento"
              image={productAdventCalendar}
              title="Calendário do Advento Premium"
              description="24 compartimentos com chocolates e surpresas. Conte os dias até o Natal com muita diversão!"
              price="R$ 129,90"
              originalPrice="R$ 189,90"
              badge="Edição Limitada 🎁"
            />
            <ProductCard 
              id="velas-aromaticas"
              image={productCandles}
              title="Kit 3 Velas Aromáticas Natal"
              description="Fragrâncias de canela, pinho e especiarias. Crie o clima perfeito com aromas irresistíveis."
              price="R$ 59,90"
              originalPrice="R$ 99,90"
              badge="Aromático 🕯️"
            />
            <ProductCard 
              id="presentes-personalizados"
              image={productGifts}
              title="Embalagens Premium para Presentes"
              description="Kit com caixas, laços e tags decoradas. Seus presentes ainda mais especiais e elegantes."
              price="R$ 44,90"
              originalPrice="R$ 79,90"
              badge="Kit Completo"
            />
            <ProductCard 
              id="kit-aconchegante"
              image={productKit}
              title="Kit Natal Aconchegante Completo"
              description="Velas aromáticas, especiarias, decorações e chocolates — tudo para um Natal perfeito!"
              price="R$ 119,90"
              originalPrice="R$ 199,90"
              badge="Sucesso 🌟"
            />
          </div>
        </div>
      </section>

      {/* Depoimentos */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="font-playfair text-5xl font-bold text-foreground">
              O Que Nossos Clientes Dizem
            </h2>
            <p className="text-xl text-muted-foreground">
              Cada história é uma prova de que o Natal pode ser mágico
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <TestimonialCard 
              name="Carla Mendes"
              location="Curitiba - PR"
              text="Fiquei IMPRESSIONADA com a qualidade! Comprei vários itens e todos superaram minhas expectativas. Minha casa está um verdadeiro espetáculo natalino. Já recomendei para todas as minhas amigas!"
            />
            <TestimonialCard 
              name="Roberto Silva"
              location="Brasília - DF"
              text="Melhor compra que já fiz! Os produtos chegaram super rápido e extremamente bem embalados. A decoração ficou PERFEITA e os vizinhos não param de perguntar onde comprei. Vale cada centavo!"
            />
            <TestimonialCard 
              name="Patrícia Costa"
              location="Salvador - BA"
              text="Simplesmente ENCANTADOR! Transformou completamente meu Natal. A qualidade é premium, os detalhes são impecáveis e o atendimento foi excepcional. Comprarei novamente com certeza!"
            />
            <TestimonialCard 
              name="Fernando Alves"
              location="Porto Alegre - RS"
              text="Estava em dúvida mas depois que recebi me arrependi de não ter comprado mais! A entrega foi rápida, tudo veio perfeito e a casa ficou MARAVILHOSA. Minha família está apaixonada!"
            />
            <TestimonialCard 
              name="Amanda Rodrigues"
              location="Recife - PE"
              text="Produto SENSACIONAL! Nunca imaginei que faria tanta diferença. O clima natalino que criou aqui em casa é indescritível. Todos que visitam elogiam e querem saber onde comprei. RECOMENDO DEMAIS!"
            />
            <TestimonialCard 
              name="Lucas Martins"
              location="Fortaleza - CE"
              text="Investimento que VALE A PENA! Comprei com receio mas foi a melhor decisão. Qualidade excepcional, entrega no prazo e preços justos. Minha esposa ficou emocionada quando viu. Comprem sem medo!"
            />
          </div>
        </div>
      </section>

      {/* Benefícios */}
      <section className="py-20 px-4 bg-secondary/10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-5xl font-bold text-foreground mb-4">
              Por Que Escolher o Natal Encantado?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <BenefitCard 
              icon={Truck}
              title="Entrega Rápida"
              description="Receba seus produtos em tempo recorde para todo o Brasil"
            />
            <BenefitCard 
              icon={Sparkles}
              title="Qualidade Premium"
              description="Produtos feitos com carinho e acabamento impecável"
            />
            <BenefitCard 
              icon={Gift}
              title="Embalagem Especial"
              description="Embalagens exclusivas para presente sem custo adicional"
            />
            <BenefitCard 
              icon={RefreshCw}
              title="Troca Fácil"
              description="Garantia de troca simples e segura se não gostar"
            />
          </div>
        </div>
      </section>

      {/* Oferta Especial */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="font-playfair text-5xl md:text-6xl font-bold">
            🎄 Últimos Dias da Promoção!
          </h2>
          <p className="text-2xl">
            Aproveite até <span className="font-bold text-accent">30% OFF</span> em kits e decorações
          </p>
          <p className="text-xl opacity-90">
            Enquanto durarem os estoques — alguns produtos esgotam em poucas horas!
          </p>
          <Button 
            size="lg"
            className="bg-accent hover:bg-accent/90 text-accent-foreground text-xl px-12 py-8 font-bold glow-gold"
          >
            Quero Garantir Meu Natal Encantado Agora 🎁
          </Button>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-playfair text-5xl font-bold text-foreground mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-xl text-muted-foreground">
              Tudo o que você precisa saber
            </p>
          </div>
          <Accordion type="single" collapsible className="space-y-4">
            <AccordionItem value="item-1" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Qual o prazo de entrega?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Trabalhamos com entrega expressa! Para a maioria das regiões, o prazo é de 5 a 7 dias úteis. 
                Regiões metropolitanas podem receber em até 3 dias úteis.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-2" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Os produtos são personalizados?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Sim! Oferecemos personalização em diversos produtos. Entre em contato conosco pelo WhatsApp 
                para solicitar sua personalização especial.
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-3" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Posso trocar se não gostar?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Com certeza! Você tem até 7 dias para solicitar a troca ou devolução do produto, 
                sem nenhum custo adicional. Queremos que você fique 100% satisfeito!
              </AccordionContent>
            </AccordionItem>

            <AccordionItem value="item-4" className="border border-border rounded-lg px-6">
              <AccordionTrigger className="text-lg font-semibold hover:no-underline">
                Como funciona o frete grátis?
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground">
                Frete grátis para compras acima de R$ 299,00 para todo o Brasil. 
                Aproveite nossos kits especiais que já garantem essa vantagem!
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-secondary text-secondary-foreground py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-playfair text-4xl font-bold mb-4">
              Natal Encantado
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto leading-relaxed">
              ✨ O Natal começa com um toque de magia. Deixe o seu mais encantado com a gente.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <h3 className="font-bold text-lg mb-4">Contato</h3>
              <div className="space-y-2">
                <a href="tel:+5521981725346" className="flex items-center justify-center gap-2 hover:text-accent transition-colors">
                  <Phone className="w-5 h-5" />
                  <span>(21) 98172-5346</span>
                </a>
                <a href="mailto:contato@natalencantado.com.br" className="flex items-center justify-center gap-2 hover:text-accent transition-colors">
                  <Mail className="w-5 h-5" />
                  <span>contato@natalencantado.com.br</span>
                </a>
              </div>
            </div>

            <div className="text-center">
              <h3 className="font-bold text-lg mb-4">Redes Sociais</h3>
              <div className="flex justify-center gap-4">
                <a href="#" className="hover:text-accent transition-colors">
                  <Instagram className="w-6 h-6" />
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  <Facebook className="w-6 h-6" />
                </a>
                <a href="https://wa.me/5521981725346" className="hover:text-accent transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </a>
              </div>
            </div>

            <div className="text-center">
              <h3 className="font-bold text-lg mb-4">Informações</h3>
              <div className="space-y-2">
                <a href="#" className="block hover:text-accent transition-colors">Política de Privacidade</a>
                <a href="#" className="block hover:text-accent transition-colors">Termos de Uso</a>
              </div>
            </div>
          </div>

          <div className="border-t border-secondary-foreground/20 pt-8 text-center">
            <p className="opacity-75">
              © 2024 Natal Encantado. Todos os direitos reservados. 
              Feito com ❤️ para tornar seu Natal inesquecível.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
