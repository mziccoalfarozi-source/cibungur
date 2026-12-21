import { desaData, PotensiItem } from "@/data/desa";

/** UMKM products that have a product image or 3D model and their own detail page. */
export function getUmkmList(): PotensiItem[] {
  return desaData.potensi.filter(
    (item) =>
      item.kategori === "UMKM" && Boolean(item.model3d || item.gambar),
  );
}

export function getUmkmById(id: string): PotensiItem | null {
  return (
    getUmkmList().find((item) => item.id === id) ?? null
  );
}

export function buildWhatsAppUrl(item: PotensiItem) {
  return `https://wa.me/${item.whatsapp}?text=${encodeURIComponent(
    `Halo ${item.pelakuUsaha}, saya tertarik dengan ${item.nama} yang tercantum di website resmi Desa ${desaData.identitas.nama}.`,
  )}`;
}

/** 6285213601893 -> +62 852-1360-1893 */
export function formatWhatsAppNumber(raw: string) {
  const digits = raw.replace(/\D/g, "");
  const local = digits.startsWith("62")
    ? digits.slice(2)
    : digits.startsWith("0")
      ? digits.slice(1)
      : digits;
  const groups =
    local.length >= 10
      ? [local.slice(0, 3), local.slice(3, 7), local.slice(7)]
      : (local.match(/.{1,4}/g) ?? [local]);
  return `+62 ${groups.join("-")}`;
}
