// Edite aqui os dados da oficina. Confirme o WhatsApp antes de publicar.
export const site = {
  nome: "Auto Mecânica Brasiliense",
  whatsapp: "5544984564849", // provisório — formato: 55 + DDD + número
  telefoneExibicao: "(44) 98456-4849",
  mensagemWhatsapp: "Olá! Gostaria de atendimento para meu veículo.",
  endereco: "Av. Rondônia, 3702 - Zona VII, Umuarama - PR",
  enderecoCurto: "Av. Rondônia, 3702 · Umuarama - PR",
  horarios: [
    { dia: "Segunda a sexta", hora: "08h às 18h" },
    { dia: "Sábado", hora: "08h às 12h" },
    { dia: "Domingo", hora: "Fechado" },
  ],
  // Textos gerais — substitua pelos serviços confirmados pela oficina.
  servicos: [
    { titulo: "Manutenção preventiva", texto: "Acompanhamento do seu veículo para manter o bom funcionamento no dia a dia." },
    { titulo: "Avaliação e diagnóstico", texto: "Análise cuidadosa para entender o que o seu veículo precisa." },
    { titulo: "Manutenção corretiva", texto: "Atendimento para resolver problemas identificados no veículo." },
    { titulo: "Orientação ao cliente", texto: "Explicações claras sobre o serviço, antes de qualquer decisão." },
  ],
};
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.mensagemWhatsapp)}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.endereco)}`;
