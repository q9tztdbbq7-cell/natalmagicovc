import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { amount, customerName, customerEmail, customerCpf, customerPhone } = await req.json();

    console.log('Creating EvoPay PIX payment:', { amount, customerName, customerEmail });

    // Validar dados recebidos
    if (!amount || amount <= 0) {
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Valor inválido' 
        }),
        { 
          status: 400, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Obter API Key da EvoPay dos secrets
    const evoPayApiKey = Deno.env.get('EVOPAY_API_KEY');
    if (!evoPayApiKey) {
      console.error('EVOPAY_API_KEY não configurada');
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Chave de API não configurada' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    // Criar transação PIX na EvoPay
    const evoPayResponse = await fetch('https://pix.evopay.cash/v1/pix', {
      method: 'POST',
      headers: {
        'API-Key': evoPayApiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: parseFloat(amount.toFixed(2)),
        payerName: customerName || '',
        payerDocument: customerCpf || '',
        payerEmail: customerEmail || '',
      }),
    });

    if (!evoPayResponse.ok) {
      const errorText = await evoPayResponse.text();
      console.error('Erro na resposta da EvoPay:', errorText);
      return new Response(
        JSON.stringify({ 
          success: false, 
          error: 'Erro ao criar transação PIX' 
        }),
        { 
          status: 500, 
          headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
        }
      );
    }

    const evoPayData = await evoPayResponse.json();
    console.log('Transação PIX criada com sucesso:', evoPayData.id);

    // Retornar dados do PIX
    return new Response(
      JSON.stringify({
        success: true,
        transactionId: evoPayData.id,
        status: evoPayData.status,
        amount: evoPayData.amount,
        taxAmount: evoPayData.taxAmount,
        amountWithTax: evoPayData.amountWithTax,
        pixQrCode: evoPayData.qrCodeBase64,
        pixQrCodeText: evoPayData.qrCodeText,
        qrCodeUrl: evoPayData.qrCodeUrl,
      }),
      { 
        status: 200, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );

  } catch (error) {
    console.error('Erro ao processar pagamento:', error);
    const errorMessage = error instanceof Error ? error.message : 'Erro interno no servidor';
    return new Response(
      JSON.stringify({ 
        success: false, 
        error: errorMessage
      }),
      { 
        status: 500, 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' } 
      }
    );
  }
});
