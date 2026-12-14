import profilePhoto from "@/assets/gustavo-ribeiro.jpg";

const address = "R. 14, Quadra 23 - Lote 4 - Recanto do Sol, Anápolis - GO, 75060-580";
const business = "Barbearia Olliver's";

export const profile = {
  name: "Gustavo Ribeiro",
  initials: "GR",
  role: "Barbeiro em Anápolis",
  title: "BARBEIRO",
  cityName: "Anápolis",
  business,
  city: "Anápolis - GO",
  tagline: "Seu estilo começa aqui.",
  address,
  phoneDisplay: "+55 62 99173-5021",
  instagramHandle: "@gustavoribz",
  bookingUrl: "https://gustavoribzz.tuaagenda.app/",
  whatsappUrl: "https://wa.me/5562991735021",
  instagramUrl: "https://www.instagram.com/gustavoribz/",
  mapsUrl: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business}, ${address}`)}`,
};

/** Foto real do profissional; com `null`, a página mostra o espaço reservado com as iniciais. */
export const profilePhotoUrl: string | null = profilePhoto;
