import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "@/contexts/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowLeft, Gift, CreditCard, Loader2, Copy, CheckCircle2 } from "lucide-react";
import { toast } from "@/hooks/use-toast";
import { z } from "zod";
import { supabase } from "@/integrations/supabase/client";

// Validação customizada de CPF
const validateCPF = (cpf: string): boolean => {
  const cleanCPF = cpf.replace(/\D/g, "");
  
  if (cleanCPF.length !== 11) return false;
  if (/^(\d)\1+$/.test(cleanCPF)) return false; // Rejeita CPFs com todos dígitos iguais
  
  let sum = 0;
  let remainder;
  
  for (let i = 1; i <= 9; i++) {
    sum += parseInt(cleanCPF.substring(i - 1, i)) * (11 - i);
  }
  
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.substring(9, 10))) return false;
  
  sum = 0;
  for (let i = 1; i <= 10; i++) {
    sum += parseInt(cleanCPF.substring(i - 1, i)) * (12 - i);
  }
  
  remainder = (sum * 10) % 11;
  if (remainder === 10 || remainder === 11) remainder = 0;
  if (remainder !== parseInt(cleanCPF.substring(10, 11))) return false;
  
  return true;
};

const checkoutSchema = z.object({
  nome: z.string().trim().min(3, "Nome deve ter no mínimo 3 caracteres").max(100),
  cpf: z.string().trim()
    .regex(/^\d{3}\.\d{3}\.\d{3}-\d{2}$/, "CPF inválido. Use o formato: 000.000.000-00")
    .refine(validateCPF, "CPF inválido"),
  email: z.string().trim()
    .email("Email inválido")
    .max(255)
    .refine((email) => {
      const domain = email.split('@')[1];
      return domain && domain.includes('.');
    }, "Email deve ter um domínio válido"),
  telefone: z.string().trim().regex(/^\(\d{2}\) \d{4,5}-\d{4}$/, "Telefone inválido. Use: (00) 00000-0000"),
  cep: z.string().trim().regex(/^\d{5}-\d{3}$/, "CEP inválido. Use: 00000-000"),
  endereco: z.string().trim().min(5, "Endereço muito curto").max(200),
  numero: z.string().trim().min(1, "Número é obrigatório").max(10),
  complemento: z.string().trim().max(100).optional(),
  bairro: z.string().trim().min(3, "Bairro muito curto").max(100),
  cidade: z.string().trim().min(3, "Cidade muito curta").max(100),
  estado: z.string().trim().length(2, "Use a sigla do estado (ex: SP)").toUpperCase(),
});

const Checkout = () => {
  const navigate = useNavigate();
  const { items, totalPrice, discount, clearCart } = useCart();
  
  const [formData, setFormData] = useState({
    nome: "",
    cpf: "",
    email: "",
    telefone: "",
    cep: "",
    endereco: "",
    numero: "",
    complemento: "",
    bairro: "",
    cidade: "",
    estado: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loadingCEP, setLoadingCEP] = useState(false);
  const [loadingPayment, setLoadingPayment] = useState(false);
  const [showPixModal, setShowPixModal] = useState(false);
  const [pixData, setPixData] = useState<{
    qrCode: string;
    qrCodeText: string;
    billingId: string;
  } | null>(null);
  const [copiedPix, setCopiedPix] = useState(false);

  const formatCPF = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})/, "$1-$2")
      .replace(/(-\d{2})\d+?$/, "$1");
  };

  const formatPhone = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{2})(\d)/, "($1) $2")
      .replace(/(\d{4,5})(\d{4})/, "$1-$2")
      .replace(/(-\d{4})\d+?$/, "$1");
  };

  const formatCEP = (value: string) => {
    return value
      .replace(/\D/g, "")
      .replace(/(\d{5})(\d)/, "$1-$2")
      .replace(/(-\d{3})\d+?$/, "$1");
  };

  const fetchAddressByCEP = async (cep: string) => {
    const cleanCEP = cep.replace(/\D/g, "");
    
    if (cleanCEP.length !== 8) return;
    
    setLoadingCEP(true);
    
    try {
      const response = await fetch(`https://viacep.com.br/ws/${cleanCEP}/json/`);
      const data = await response.json();
      
      if (data.erro) {
        toast({
          title: "CEP não encontrado",
          description: "Verifique o CEP digitado e tente novamente.",
          variant: "destructive",
        });
        return;
      }
      
      setFormData((prev) => ({
        ...prev,
        endereco: data.logradouro || "",
        bairro: data.bairro || "",
        cidade: data.localidade || "",
        estado: data.uf || "",
      }));
      
      toast({
        title: "Endereço encontrado! 🎄",
        description: "Os campos foram preenchidos automaticamente.",
      });
    } catch (error) {
      toast({
        title: "Erro ao buscar CEP",
        description: "Não foi possível buscar o endereço. Preencha manualmente.",
        variant: "destructive",
      });
    } finally {
      setLoadingCEP(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    let formattedValue = value;
    if (name === "cpf") formattedValue = formatCPF(value);
    if (name === "telefone") formattedValue = formatPhone(value);
    if (name === "cep") {
      formattedValue = formatCEP(value);
      const cleanCEP = formattedValue.replace(/\D/g, "");
      if (cleanCEP.length === 8) {
        fetchAddressByCEP(formattedValue);
      }
    }
    if (name === "estado") formattedValue = value.toUpperCase();
    
    setFormData((prev) => ({ ...prev, [name]: formattedValue }));
    
    // Limpa erro quando usuário começa a digitar
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleCopyPixCode = async () => {
    if (pixData?.qrCodeText) {
      await navigator.clipboard.writeText(pixData.qrCodeText);
      setCopiedPix(true);
      toast({
        title: "Código copiado! 📋",
        description: "Cole no app do seu banco para pagar.",
      });
      setTimeout(() => setCopiedPix(false), 3000);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    try {
      checkoutSchema.parse(formData);
      
      setLoadingPayment(true);

      // Chamar a edge function para criar o pagamento PIX com EvoPay
      const { data, error } = await supabase.functions.invoke('create-evopay-pix-payment', {
        body: {
          amount: totalPrice,
          customerName: formData.nome,
          customerEmail: formData.email,
          customerCpf: formData.cpf.replace(/\D/g, ''),
          customerPhone: formData.telefone,
        },
      });

      if (error) {
        throw new Error(error.message);
      }

      if (!data.success) {
        throw new Error(data.error || 'Erro ao processar pagamento');
      }

      // Armazenar dados do PIX
      setPixData({
        qrCode: data.pixQrCode,
        qrCodeText: data.pixQrCodeText,
        billingId: data.transactionId,
      });

      // Abrir modal
      setShowPixModal(true);

      toast({
        title: "QR Code gerado! 🎄",
        description: "Escaneie o QR Code ou copie o código PIX para pagar.",
      });

    } catch (error) {
      if (error instanceof z.ZodError) {
        const newErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            newErrors[err.path[0].toString()] = err.message;
          }
        });
        setErrors(newErrors);
        
        toast({
          title: "Erro no formulário",
          description: "Por favor, corrija os campos destacados.",
          variant: "destructive",
        });
      } else {
        toast({
          title: "Erro ao processar pagamento",
          description: error instanceof Error ? error.message : "Tente novamente mais tarde.",
          variant: "destructive",
        });
      }
    } finally {
      setLoadingPayment(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-muted/30">
        <Card className="max-w-md w-full">
          <CardContent className="pt-6 text-center space-y-4">
            <Gift className="w-16 h-16 mx-auto text-muted-foreground" />
            <h2 className="font-playfair text-2xl font-bold">Carrinho Vazio</h2>
            <p className="text-muted-foreground">Adicione produtos antes de finalizar a compra.</p>
            <Button onClick={() => navigate("/")} className="w-full">
              Voltar para a Loja
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30 py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <Button 
          variant="ghost" 
          onClick={() => navigate("/")}
          className="mb-6"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Voltar para a loja
        </Button>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Formulário */}
          <Card>
            <CardHeader>
              <CardTitle className="font-playfair text-3xl">
                Dados de Entrega
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="nome">Nome Completo *</Label>
                  <Input
                    id="nome"
                    name="nome"
                    value={formData.nome}
                    onChange={handleChange}
                    placeholder="João Silva"
                    className={errors.nome ? "border-destructive" : ""}
                  />
                  {errors.nome && <p className="text-sm text-destructive mt-1">{errors.nome}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="cpf">CPF *</Label>
                    <Input
                      id="cpf"
                      name="cpf"
                      value={formData.cpf}
                      onChange={handleChange}
                      placeholder="000.000.000-00"
                      maxLength={14}
                      className={errors.cpf ? "border-destructive" : ""}
                    />
                    {errors.cpf && <p className="text-sm text-destructive mt-1">{errors.cpf}</p>}
                  </div>
                  <div>
                    <Label htmlFor="telefone">Telefone *</Label>
                    <Input
                      id="telefone"
                      name="telefone"
                      value={formData.telefone}
                      onChange={handleChange}
                      placeholder="(00) 00000-0000"
                      maxLength={15}
                      className={errors.telefone ? "border-destructive" : ""}
                    />
                    {errors.telefone && <p className="text-sm text-destructive mt-1">{errors.telefone}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="seuemail@exemplo.com"
                    className={errors.email ? "border-destructive" : ""}
                  />
                  {errors.email && <p className="text-sm text-destructive mt-1">{errors.email}</p>}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="cep">CEP *</Label>
                    <Input
                      id="cep"
                      name="cep"
                      value={formData.cep}
                      onChange={handleChange}
                      placeholder="00000-000"
                      maxLength={9}
                      className={errors.cep ? "border-destructive" : ""}
                      disabled={loadingCEP}
                    />
                    {loadingCEP && <p className="text-sm text-primary mt-1">Buscando endereço...</p>}
                    {errors.cep && <p className="text-sm text-destructive mt-1">{errors.cep}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="endereco">Endereço *</Label>
                  <Input
                    id="endereco"
                    name="endereco"
                    value={formData.endereco}
                    onChange={handleChange}
                    placeholder="Rua Exemplo"
                    className={errors.endereco ? "border-destructive" : ""}
                  />
                  {errors.endereco && <p className="text-sm text-destructive mt-1">{errors.endereco}</p>}
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="numero">Número *</Label>
                    <Input
                      id="numero"
                      name="numero"
                      value={formData.numero}
                      onChange={handleChange}
                      placeholder="123"
                      className={errors.numero ? "border-destructive" : ""}
                    />
                    {errors.numero && <p className="text-sm text-destructive mt-1">{errors.numero}</p>}
                  </div>
                  <div>
                    <Label htmlFor="complemento">Complemento</Label>
                    <Input
                      id="complemento"
                      name="complemento"
                      value={formData.complemento}
                      onChange={handleChange}
                      placeholder="Apto 101"
                    />
                  </div>
                </div>

                <div>
                  <Label htmlFor="bairro">Bairro *</Label>
                  <Input
                    id="bairro"
                    name="bairro"
                    value={formData.bairro}
                    onChange={handleChange}
                    placeholder="Centro"
                    className={errors.bairro ? "border-destructive" : ""}
                  />
                  {errors.bairro && <p className="text-sm text-destructive mt-1">{errors.bairro}</p>}
                </div>

                <div className="grid sm:grid-cols-3 gap-4">
                  <div className="sm:col-span-2">
                    <Label htmlFor="cidade">Cidade *</Label>
                    <Input
                      id="cidade"
                      name="cidade"
                      value={formData.cidade}
                      onChange={handleChange}
                      placeholder="São Paulo"
                      className={errors.cidade ? "border-destructive" : ""}
                    />
                    {errors.cidade && <p className="text-sm text-destructive mt-1">{errors.cidade}</p>}
                  </div>
                  <div>
                    <Label htmlFor="estado">Estado *</Label>
                    <Input
                      id="estado"
                      name="estado"
                      value={formData.estado}
                      onChange={handleChange}
                      placeholder="SP"
                      maxLength={2}
                      className={errors.estado ? "border-destructive" : ""}
                    />
                    {errors.estado && <p className="text-sm text-destructive mt-1">{errors.estado}</p>}
                  </div>
                </div>

                <Button type="submit" className="w-full py-6 text-lg font-bold glow-gold" disabled={loadingPayment}>
                  {loadingPayment ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Processando...
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-5 h-5 mr-2" />
                      Finalizar Pedido
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Resumo do Pedido */}
          <Card>
            <CardHeader>
              <CardTitle className="font-playfair text-2xl">Resumo do Pedido</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {items.map((item) => (
                <div key={item.id} className="flex items-center gap-4 pb-4 border-b">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                  </div>
                  <p className="font-bold">
                    R$ {(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}

              <div className="space-y-2 pt-4">
                <div className="flex justify-between text-sm">
                  <span>Subtotal</span>
                  <span>R$ {totalPrice.toFixed(2)}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-sm text-green-600">
                    <span>Desconto</span>
                    <span>-R$ {discount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-lg font-bold pt-2 border-t">
                  <span>Total</span>
                  <span className="text-primary">R$ {totalPrice.toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Modal de Pagamento PIX */}
        <Dialog open={showPixModal} onOpenChange={setShowPixModal}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="font-playfair text-2xl text-center">
                Pagamento PIX 🎄
              </DialogTitle>
            </DialogHeader>
            
            {pixData && (
              <div className="space-y-6">
                <div className="text-center space-y-2">
                  <p className="text-sm text-muted-foreground">Valor do pedido</p>
                  <p className="text-4xl font-bold text-primary font-playfair">
                    R$ {totalPrice.toFixed(2)}
                  </p>
                </div>

                <div className="bg-gradient-to-br from-primary/10 to-primary/5 p-6 rounded-xl border-2 border-primary/30 space-y-4">
                  <div className="text-center space-y-2">
                    <p className="text-lg font-bold flex items-center justify-center gap-2">
                      <Copy className="w-5 h-5" />
                      Código PIX Copia e Cola
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Copie o código abaixo e cole no app do seu banco
                    </p>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="bg-background p-4 rounded-lg border-2 border-border">
                      <p className="font-mono text-sm break-all text-center leading-relaxed">
                        {pixData.qrCodeText}
                      </p>
                    </div>
                    
                    <Button
                      type="button"
                      onClick={handleCopyPixCode}
                      className="w-full py-6 text-lg font-bold glow-gold"
                      size="lg"
                    >
                      {copiedPix ? (
                        <>
                          <CheckCircle2 className="w-5 h-5 mr-2" />
                          Código Copiado!
                        </>
                      ) : (
                        <>
                          <Copy className="w-5 h-5 mr-2" />
                          Copiar Código PIX
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <div className="bg-accent/30 border border-accent p-4 rounded-lg">
                  <p className="text-sm font-medium text-center">
                    ✨ O pagamento será confirmado automaticamente após a conclusão
                  </p>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
};

export default Checkout;
