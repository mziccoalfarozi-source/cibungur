import Link from "next/link";
import { MapPin, MessageCircle, Mail, Clock, ArrowUpRight } from "lucide-react";
import { desaData } from "@/data/desa";

const waNumbers = [
  desaData.kontak.whatsapp,
  desaData.kontak.whatsappAlt,
];

function formatLocalNumber(raw: string) {
  const local = raw.startsWith("62") ? `0${raw.slice(2)}` : raw;
  const digits = local.replace(/\D/g, "");
  const groups = [digits.slice(0, 4), digits.slice(4, 8), digits.slice(8)].filter(
    Boolean,
  );
  return groups.join("-");
}

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-12">
          {/* Kolom 1: Alamat & Kontak */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Kantor Balai Desa
            </h3>
            <ul className="space-y-3 text-sm text-slate-600">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span>{desaData.kontak.alamat}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <span className="flex flex-wrap items-center gap-x-1.5">
                  {waNumbers.map((nomor, idx) => (
                    <span key={nomor} className="inline-flex items-center gap-x-1.5">
                      {idx > 0 && <span className="text-slate-400">/</span>}
                      <a
                        href={`https://wa.me/${nomor}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-blue-600 transition-colors"
                      >
                        {formatLocalNumber(nomor)}
                      </a>
                    </span>
                  ))}
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-blue-600"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${desaData.kontak.email}`}
                  className="hover:text-blue-600 transition-colors"
                >
                  {desaData.kontak.email}
                </a>
              </li>
            </ul>
          </div>

          {/* Kolom 2: Jam Operasional */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Jam Pelayanan
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              {desaData.kontak.jamOperasional.map((item) => (
                <li key={item.hari} className="flex items-start gap-2.5">
                  <Clock
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-medium text-slate-800">{item.hari}</p>
                    <p className="text-xs text-slate-500">{item.jam}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Kolom 3: Tautan Cepat */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
              Tautan Cepat
            </h3>
            <ul className="space-y-2 text-sm">
              {[
                { href: "/profil", label: "Profil & Sejarah Desa" },
                { href: "/potensi", label: "Potensi & UMKM" },
                { href: "/berita", label: "Berita & Pengumuman" },
                { href: "/layanan", label: "Layanan Administrasi" },
                { href: "/kontak", label: "Kontak & Pengaduan" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1 text-slate-600 transition-colors hover:text-blue-600"
                  >
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-slate-200 pt-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-500">
          <p>
            Hak Cipta &copy; 2026 Pemerintah {desaData.identitas.namaLengkap}.
            Seluruh hak dilindungi.
          </p>
          <p>
            {desaData.identitas.kecamatan}, {desaData.identitas.kabupaten}
          </p>
        </div>
      </div>
    </footer>
  );
}
