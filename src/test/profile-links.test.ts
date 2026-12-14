import { describe, expect, it } from "vitest";

import { profile } from "@/data/profile";

describe("profile links", () => {
  it("points the main button at the booking page", () => {
    expect(profile.bookingUrl).toBe("https://gustavoribzz.tuaagenda.app/");
  });

  it("uses the confirmed WhatsApp and Instagram links", () => {
    expect(profile.whatsappUrl).toBe("https://wa.me/5562991735021");
    expect(profile.instagramUrl).toBe("https://www.instagram.com/gustavoribz/");
  });

  it("sends Como chegar to Google Maps with the full encoded address", () => {
    const url = new URL(profile.mapsUrl);
    expect(url.origin + url.pathname).toBe("https://www.google.com/maps/search/");
    expect(url.searchParams.get("query")).toBe(
      "Barbearia Olliver's, R. 14, Quadra 23 - Lote 4 - Recanto do Sol, Anápolis - GO, 75060-580",
    );
    expect(profile.mapsUrl).not.toContain(" ");
  });
});
