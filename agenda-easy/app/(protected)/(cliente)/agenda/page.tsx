'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Clock, Briefcase, Loader2 } from 'lucide-react';
import { useEffect } from 'react';
import { useServiceStore } from '@/hooks/useServiceStore';
import { Service } from '@/lib/types';

// Componente individual do cartão de Serviço
const ServiceCard: React.FC<{ service: Service }> = ({ service }) => (
  <Card className="hover:shadow-lg transition-shadow bg-card/70">
    <CardHeader>
      <CardTitle className="flex items-center gap-2 text-xl">
        <Briefcase className="w-5 h-5 text-primary" />
        {service.nome}
      </CardTitle>
    </CardHeader>
    <CardContent className="space-y-3">
      <p className="text-sm text-muted-foreground">{service.descricao}</p>
      <div className="flex justify-between items-center text-sm">
        <span className="flex items-center gap-1 text-secondary-foreground">
          <Clock className="w-4 h-4" /> {service.duracao} minutos
        </span>
        <span className="font-semibold text-lg text-primary">
          {/* Formatação para Real Brasileiro */}
          {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(service.preco)}
        </span>
      </div>
      <Button className="w-full mt-2">
        Ver Horários
      </Button>
    </CardContent>
  </Card>
);

export default function AgendaPage() {
  const { services, isLoading, error, fetchServices } = useServiceStore();

  // Efeito para buscar serviços quando o componente é montado
  useEffect(() => {
    // Garantir que a busca só ocorra uma vez
    if (services.length === 0 && !isLoading && !error) {
      fetchServices();
    }
  }, [fetchServices, services.length, isLoading, error]);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight text-primary">
        📅 Nova Reserva
      </h1>
      <p className="text-muted-foreground">
        Selecione o serviço desejado para visualizar os horários disponíveis e agendar.
      </p>

      {isLoading && (
        <div className="flex justify-center p-8">
          <Loader2 className="h-6 w-6 animate-spin text-primary" />
          <span className="ml-2">Carregando serviços...</span>
        </div>
      )}

      {/* Se houver erro, exibe uma mensagem */}
      {error && (
        <div className="text-center p-8 text-destructive">
          Não foi possível carregar os serviços: {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Renderiza os cartões de serviço reais */}
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  );
}