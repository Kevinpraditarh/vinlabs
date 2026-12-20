import type { Metadata } from "next";
import { EstimatorClient } from "@/components/pages/EstimatorClient";

export const metadata: Metadata = {
  title: "Kalkulator Estimasi Biaya & Waktu Proyek Digital",
  description:
    "Hitung estimasi biaya dan waktu pembuatan website perusahaan, aplikasi mobile Flutter, Mini ERP, dan SIM RS secara transparan bersama Vinslab Teknologi Indonesia.",
  alternates: { canonical: "/estimator" },
};

export default function EstimatorPage() {
  return <EstimatorClient />;
}
