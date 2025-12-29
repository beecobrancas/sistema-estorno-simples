'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle2, CreditCard, Smartphone } from 'lucide-react';

export default function Home() {
  const [step, setStep] = useState<'form' | 'success'>('form');
  const [email, setEmail] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'pix' | 'credit' | ''>('');
  const [reason, setReason] = useState('');
  const [errors, setErrors] = useState({ email: '', paymentMethod: '', reason: '' });

  const validateEmail = (email: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const newErrors = { email: '', paymentMethod: '', reason: '' };
    
    if (!email) {
      newErrors.email = 'Por favor, insira seu e-mail';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Por favor, insira um e-mail válido';
    }
    
    if (!paymentMethod) {
      newErrors.paymentMethod = 'Por favor, selecione o método de pagamento';
    }
    
    if (!reason.trim()) {
      newErrors.reason = 'Por favor, informe o motivo do estorno';
    }
    
    setErrors(newErrors);
    
    if (!newErrors.email && !newErrors.paymentMethod && !newErrors.reason) {
      setStep('success');
    }
  };

  if (step === 'success') {
    return (
      <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-4">
        <img 
          src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/934b3aee-ce96-42ea-a212-7f84024a4617.png" 
          alt="Mercado Pago Logo" 
          className="h-16 md:h-20 w-auto mb-8"
        />
        
        <Card className="w-full max-w-md border-[#06BCFF] shadow-lg">
          <CardHeader className="text-center space-y-4">
            <div className="mx-auto w-16 h-16 bg-[#06BCFF] rounded-full flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-2xl font-bold text-gray-800">
              Solicitação Enviada!
            </CardTitle>
            <CardDescription className="text-base text-gray-600">
              Sua solicitação de estorno foi recebida com sucesso.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-center">
            <div className="bg-blue-50 border border-[#06BCFF] rounded-lg p-4">
              <p className="text-sm text-gray-700">
                O estorno será processado e o valor será devolvido em até{' '}
                <span className="font-semibold text-[#06BCFF]">7 dias úteis</span>.
              </p>
            </div>
            <p className="text-sm text-gray-500">
              Você receberá uma confirmação no e-mail: <br />
              <span className="font-medium text-gray-700">{email}</span>
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F5F5] flex flex-col items-center justify-center p-4">
      <img 
        src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/934b3aee-ce96-42ea-a212-7f84024a4617.png" 
        alt="Mercado Pago Logo" 
        className="h-16 md:h-20 w-auto mb-8"
      />
      
      <Card className="w-full max-w-md border-[#06BCFF] shadow-lg">
        <CardHeader>
          <CardTitle className="text-2xl font-bold text-gray-800">
            Solicitação de Estorno
          </CardTitle>
          <CardDescription className="text-gray-600">
            Preencha os dados abaixo para solicitar o estorno da sua compra
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                E-mail usado na compra
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`${
                  errors.email 
                    ? 'border-red-500 focus-visible:ring-red-500' 
                    : 'border-gray-300 focus-visible:ring-[#06BCFF]'
                }`}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email}</p>
              )}
            </div>

            <div className="space-y-3">
              <Label className="text-gray-700 font-medium">
                Método de pagamento utilizado
              </Label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('pix')}
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === 'pix'
                      ? 'border-[#06BCFF] bg-blue-50'
                      : 'border-gray-300 hover:border-[#06BCFF] hover:bg-gray-50'
                  }`}
                >
                  <Smartphone className={`w-5 h-5 ${
                    paymentMethod === 'pix' ? 'text-[#06BCFF]' : 'text-gray-600'
                  }`} />
                  <span className={`font-medium ${
                    paymentMethod === 'pix' ? 'text-[#06BCFF]' : 'text-gray-700'
                  }`}>
                    PIX
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setPaymentMethod('credit')}
                  className={`flex items-center justify-center gap-3 p-4 rounded-lg border-2 transition-all ${
                    paymentMethod === 'credit'
                      ? 'border-[#06BCFF] bg-blue-50'
                      : 'border-gray-300 hover:border-[#06BCFF] hover:bg-gray-50'
                  }`}
                >
                  <CreditCard className={`w-5 h-5 ${
                    paymentMethod === 'credit' ? 'text-[#06BCFF]' : 'text-gray-600'
                  }`} />
                  <span className={`font-medium ${
                    paymentMethod === 'credit' ? 'text-[#06BCFF]' : 'text-gray-700'
                  }`}>
                    Cartão
                  </span>
                </button>
              </div>
              {errors.paymentMethod && (
                <p className="text-sm text-red-500">{errors.paymentMethod}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="reason" className="text-gray-700 font-medium">
                Motivo do estorno
              </Label>
              <Textarea
                id="reason"
                placeholder="Descreva o motivo da sua solicitação de estorno..."
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                rows={4}
                className={`resize-none ${
                  errors.reason 
                    ? 'border-red-500 focus-visible:ring-red-500' 
                    : 'border-gray-300 focus-visible:ring-[#06BCFF]'
                }`}
              />
              {errors.reason && (
                <p className="text-sm text-red-500">{errors.reason}</p>
              )}
            </div>

            <div className="bg-blue-50 border border-[#06BCFF] rounded-lg p-4">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">Prazo de estorno:</span> O valor será devolvido em até 7 dias úteis após a aprovação.
              </p>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#06BCFF] hover:bg-[#05A8E6] text-white font-semibold py-6 text-base transition-colors"
            >
              Solicitar Estorno
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
