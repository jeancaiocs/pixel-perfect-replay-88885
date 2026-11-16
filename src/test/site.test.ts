import { describe, expect, it } from "vitest";

import { mapsUrl, site, whatsappUrl } from "@/config/site";

describe("Dados de contato", () => {
  it("usa o WhatsApp confirmado com a mensagem de atendimento", () => {
    expect(site.whatsapp).toBe("5544984564849");
    expect(whatsappUrl).toBe(
      "https://wa.me/5544984564849?text=Ol%C3%A1!%20Gostaria%20de%20atendimento%20para%20meu%20ve%C3%ADculo.",
    );
  });

  it("monta a localização com o endereço informado pela oficina", () => {
    expect(mapsUrl).toBe(
      `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.endereco)}`,
    );
    expect(decodeURIComponent(mapsUrl)).toContain("Av. Rondônia, 3702 - Zona VII, Umuarama - PR");
  });
});
