import { serve } from "https://deno.land/std@0.168.0/http/server.ts"

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { amount, customerName, customerEmail, customerCpf, customerPhone } = await req.json()

    console.log('Creating PIX payment for:', { amount, customerName, customerEmail, customerPhone })

    const abacatePayApiKey = Deno.env.get('ABACATEPAY_API_KEY')
    
    if (!abacatePayApiKey) {
      throw new Error('ABACATEPAY_API_KEY not configured')
    }

    // Criar QR Code PIX na Abacate Pay
    const response = await fetch('https://api.abacatepay.com/v1/pixQrCode/create', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${abacatePayApiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        amount: Math.round(amount * 100), // Converter para centavos
        expiresIn: 3600, // 1 hora de expiração
        description: 'Compra Natal Encantado',
        customer: {
          name: customerName,
          cellphone: customerPhone,
          email: customerEmail,
          taxId: customerCpf,
        },
        metadata: {
          externalId: 'natal-encantado-' + Date.now(),
        },
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('Abacate Pay API error:', errorText)
      throw new Error(`Abacate Pay API error: ${response.status}`)
    }

    const apiResponse = await response.json()
    console.log('Full API Response:', JSON.stringify(apiResponse, null, 2))
    
    // A API da Abacate Pay retorna os dados dentro de um objeto 'data'
    if (!apiResponse.data) {
      console.error('Invalid API response format:', apiResponse)
      throw new Error('Invalid API response format')
    }

    const pixData = apiResponse.data
    console.log('PIX Data extracted:', {
      id: pixData.id,
      status: pixData.status,
      brCode: pixData.brCode?.substring(0, 20) + '...',
      brCodeBase64: pixData.brCodeBase64?.substring(0, 50) + '...'
    })

    return new Response(
      JSON.stringify({
        success: true,
        billingId: pixData.id,
        pixQrCode: pixData.brCodeBase64,
        pixQrCodeText: pixData.brCode,
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 200,
      },
    )
  } catch (error) {
    console.error('Error creating PIX payment:', error)
    
    return new Response(
      JSON.stringify({ 
        success: false,
        error: error instanceof Error ? error.message : 'Unknown error'
      }),
      { 
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
        status: 400,
      },
    )
  }
})
