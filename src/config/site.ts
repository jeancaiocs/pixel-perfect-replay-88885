// Dados centrais da oficina, usados nos conteúdos e links de contato do site.
export const site = {
  nome: "Auto Mecânica Brasiliense",
  whatsapp: "5544984564849", // confirmado — formato: 55 + DDD + número
  telefoneExibicao: "(44) 98456-4849",
  mensagemWhatsapp: "Olá! Gostaria de atendimento para meu veículo.",
  endereco: "Av. Rondônia, 3702 - Zona VII, Umuarama - PR",
  enderecoCurto: "Av. Rondônia, 3702 · Umuarama - PR",
  horarios: [
    { dia: "Segunda a sexta", hora: "08h às 18h" },
    { dia: "Sábado", hora: "08h às 12h" },
    { dia: "Domingo", hora: "Fechado" },
  ],
  // Apresentação geral, sem afirmar serviços específicos ainda não confirmados.
  servicos: [
    { titulo: "Atendimento para veículos", texto: "Converse com a oficina sobre a necessidade do seu veículo e consulte o atendimento disponível." },
    { titulo: "Manutenção automotiva", texto: "Consulte pelo WhatsApp as opções de manutenção disponíveis para o seu veículo." },
  ],
};
export const whatsappUrl = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.mensagemWhatsapp)}`;
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.endereco)}`;
