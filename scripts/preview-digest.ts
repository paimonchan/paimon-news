// Preview digest dengan data yang mereplikasi bug asli (sumber dobel + summary kotor)
import { writeFileSync } from "node:fs";
import { buildDigestHtml } from "../src/application/digest";
import type { StoryCard } from "../src/domain/entities";

function dup(name: string, n: number) {
  return Array.from({ length: n }, () => ({ slug: name.toLowerCase().replace(/\s+/g, "-"), name }));
}

const stories: StoryCard[] = [
  {
    id: 1,
    title: "Hasil Piala AFF: Vietnam ke Puncak usai Bantai Timor Leste 7-0",
    category: "olahraga",
    updated_at: new Date().toISOString(),
    article_count: 60,
    source_count: 8,
    hot_score: 98,
    image_url: null,
    summary:
      "Timnas Vietnam berhasil mengalahkan Timor Leste dengan skor telak 7-0 dalam laga pembuka Piala AFF 2026. Kemenangan besar ini menempatkan Vietnam di puncak klasemen sementara grup.",
    sources: [
      ...dup("Antara News", 3),
      ...dup("CNN Indonesia", 3),
      ...dup("detikcom", 42),
      ...dup("Media Indonesia", 12),
      ...dup("Okezone", 17),
      ...dup("SINDOnews", 10),
      ...dup("Tribunnews", 2),
    ],
  },
  {
    id: 2,
    title: "KSP soal Pejabat Aceh Mundur Gegara Anak Flexing: Jadi Pelajaran",
    category: "nasional",
    updated_at: new Date().toISOString(),
    article_count: 40,
    source_count: 7,
    hot_score: 90,
    image_url: null,
    summary:
      "Pengunduran diri Perry Warjiyo dari jabatannya sebagai Gubernur Bank Indonesia menandai akhir dari era kepemimpinan panjang. Resmi memimpin bank sentral sejak Mei 2018, Perry dikenal luas sebagai sosok ekonom ulung. Baca selengkapnya di https://rmol.id/nusantara/read/2026/07/27/716083/perjalanan-karier-dan-rekam-jejak-perry-warjiyo-di-kepemimpinan-bank-indonesia",
    sources: [
      ...dup("Antara News", 2),
      ...dup("BBC Indonesia", 1),
      ...dup("detikcom", 25),
      ...dup("Media Indonesia", 12),
      ...dup("Okezone", 16),
      ...dup("RMOL.id", 4),
      ...dup("SINDOnews", 7),
      ...dup("Tribunnews", 7),
    ],
  },
  {
    id: 3,
    title: "Rupiah Menguat Usai Keputusan Suku Bunga Bank Indonesia",
    category: "ekonomi",
    updated_at: new Date().toISOString(),
    article_count: 15,
    source_count: 4,
    hot_score: 85,
    image_url: null,
    summary:
      "Nilai tukar rupiah menguat terhadap dolar AS setelah Bank Indonesia memutuskan mempertahankan suku bunga acuan. Analis menilai keputusan ini sesuai ekspektasi pasar dan memberikan sentimen positif bagi pasar keuangan domestik.",
    sources: [...dup("Kontan", 5), ...dup("Bisnis.com", 3), ...dup("CNBC Indonesia", 8), ...dup("Kompas.com", 2)],
  },
];

const html = buildDigestHtml(stories, "https://www.paimonchan.com", "tokentest123");
writeFileSync("/tmp/digest-fixed.html", html);
console.log("OK /tmp/digest-fixed.html", html.length, "bytes");
