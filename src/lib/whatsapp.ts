import { site } from "@/config/site";

/** Gera um link wa.me com a mensagem codificada. */
export function whatsappLink(message: string = site.whatsappMessages.default) {
  const number = String(site.contact.whatsapp).replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function serviceWhatsappMessage(serviceTitle: string) {
  return `Olá! Tenho interesse no serviço de ${serviceTitle} da NEXUM Contabilidade e gostaria de mais informações.`;
}

export function segmentWhatsappMessage(segmentTitle: string) {
  return `Olá! Sou de ${segmentTitle} e gostaria de entender como a NEXUM Contabilidade pode ajudar o meu negócio.`;
}
