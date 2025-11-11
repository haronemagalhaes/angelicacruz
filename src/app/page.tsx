"use client";

import { StaticImageData } from "next/image";
import { Inter, Playfair_Display } from "next/font/google";
import { Instagram, Calendar, ChevronRight } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "./components/ui/avatar";
import { Card, CardContent } from "./components/ui/card";
import { Separator } from "./components/ui/separator";
import { Badge } from "./components/ui/badge";
import angelicaPhoto from "@/public/angelica.jpg";

const inter = Inter({ subsets: ["latin"], weight: ["400", "500", "600"] });
const playfair = Playfair_Display({ subsets: ["latin"], weight: ["400", "500", "600"] });

const avatarSrc: string =
  typeof angelicaPhoto === "string" ? angelicaPhoto : (angelicaPhoto as StaticImageData).src;

export default function App() {
  const hour = new Date().getHours();
  const saudacao = hour < 12 ? "Bom dia" : hour < 18 ? "Boa tarde" : "Boa noite";

  const msg = `${saudacao}! Gostaria de marcar uma consulta!!`;
  const whatsappHref = `https://wa.me/5579999979058?text=${encodeURIComponent(msg)}`;

  return (
    <>
      {/* Fundo cobre 100% da viewport real (iOS/Android) e evita bounce branco */}
      <div
        className={`min-h-[100dvh] relative bg-[#0f172a] text-white ${inter.className}`}
        style={{
          WebkitOverflowScrolling: "touch",
          overscrollBehaviorY: "none",
          backgroundColor: "#0f172a",
        }}
      >
        {/* Fundo */}
        <div className="fixed inset-0 bg-[#0f172a]">
          <div className="absolute inset-0 bg-gradient-radial from-[#1e293b] via-[#0f172a] to-[#020617]" />
          <div
            className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[480px] h-[480px] rounded-full opacity-20 blur-3xl"
            style={{ background: "radial-gradient(circle, #90b8e3 0%, transparent 70%)" }}
          />
        </div>

        {/* Conteúdo */}
        <div className="relative z-10 min-h-[100dvh] flex flex-col items-center px-4 py-10 md:py-14">
          <div className="w-full max-w-md md:max-w-lg space-y-5">
            {/* Hero */}
            <div className="flex flex-col items-center text-center space-y-5 mb-6">
              <div className="relative">
                <div
                  className="absolute inset-0 rounded-full blur-xl opacity-40"
                  style={{ background: "radial-gradient(circle, #64789c 0%, transparent 70%)" }}
                />
                <Avatar className="w-28 h-28 border-4 border-white/10 shadow-2xl relative">
                  <AvatarImage src={avatarSrc} alt="Angélica Cruz" />
                  <AvatarFallback className="bg-[#64789c] text-white">AC</AvatarFallback>
                </Avatar>
              </div>

              {/* 🔹 Adição: Nome + subtítulo profissional */}
              <div className="text-center space-y-1">
                <h1 className={`${playfair.className} text-[20px] md:text-[24px] text-[#f8fafc]`}>
                  Angélica Cruz
                </h1>
              </div>

              {/* Frase + subtítulo que você já usava */}
              <div className="space-y-1.5">
                <p className={`text-[#f8fafc] ${playfair.className} text-lg md:text-xl`}>
                  Nutrição com leveza, consciência e propósito.
                </p>
                <p className="text-[#f8fafc]/70 text-sm md:text-base">
                  Atendimento online e presencial.
                </p>
              </div>
            </div>

            {/* Sobre */}
            <Card className="bg-[#1e293b]/60 backdrop-blur-sm border border-white/10 rounded-2xl shadow-md hover:shadow-[0_0_25px_-10px_rgba(100,120,156,0.45)] transition-all duration-300">
              <CardContent className="p-3 space-y-1">
                <h2 className={`text-[#90b8e3] ${playfair.className} text-sm`}>Sobre Angélica</h2>
                <Separator className="bg-white/10" />
                <p className="text-[#f8fafc]/80 text-[13px] leading-relaxed">
                  Nutricionista comportamental apaixonada por ajudar pessoas a reconstruírem sua
                  relação com a comida e com o corpo. Atendimentos online e presenciais.
                </p>
              </CardContent>
            </Card>

            {/* Agendamentos */}
            <div className="space-y-3">
              <h2 className={`text-[#90b8e3] text-center ${playfair.className} text-base`}>
                Agendamentos
              </h2>

              <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className="block">
                <Card
                  className="group cursor-pointer rounded-2xl border border-white/10 overflow-hidden transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_0_25px_-10px_rgba(144,184,227,0.6)] hover:ring-1 hover:ring-[#90b8e3]/30"
                  style={{
                    background: "linear-gradient(135deg, #64789c 0%, #90b8e3 100%)",
                    boxShadow: "0 6px 18px rgba(100, 120, 156, 0.25)",
                  }}
                >
                  <CardContent className="px-5 py-2 flex items-center justify-between min-h-[50px]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                        <Calendar className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <div className="text-white text-[14px] font-medium">Fale comigo</div>
                        <div className="text-white/85 text-xs opacity-90">
                          {saudacao}! Atendimento personalizado.
                        </div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                  </CardContent>
                </Card>
              </a>
            </div>

            {/* Redes */}
            <div className="space-y-3">
              <h2 className={`text-[#90b8e3] text-center ${playfair.className} text-base`}>
                Conteúdos
              </h2>

              <a
                href="https://instagram.com/angelicacruznutricionista"
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Card className="group cursor-pointer bg-[#1e293b]/60 backdrop-blur-sm border border-white/10 rounded-2xl shadow-md transition-all duration-300 hover:translate-y-[-2px] hover:shadow-[0_0_25px_-10px_rgba(100,120,156,0.45)] hover:ring-1 hover:ring-[#64789c]/30">
                  <CardContent className="px-5 py-2 flex items-center justify-between min-h-[50px]">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#64789c] to-[#90b8e3] flex items-center justify-center">
                        <Instagram className="w-4 h-4 text-white" />
                      </div>
                      <div className="text-left leading-relaxed">
                        <div className="text-[#f8fafc] text-[14px]">Siga no Instagram</div>
                        <div className="text-[#f8fafc]/60 text-xs">@angelicacruznutricionista</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#90b8e3]/60 group-hover:translate-x-1 transition-transform" />
                  </CardContent>
                </Card>
              </a>
            </div>

            {/* Rodapé */}
            <div className="pt-6 pb-8 text-center space-y-2 mt-auto">
              <Separator className="bg-white/10 mb-5" />
              <p className={`text-[#f8fafc]/60 italic ${playfair.className} text-sm`}>
                <q>
                  Transformar hábitos é aprender a se nutrir com leveza e consciência, de
                  dentro&nbsp;para&nbsp;fora.
                </q>
              </p>
              <Badge
                variant="outline"
                className="border-[#64789c]/30 text-[#90b8e3] bg-[#64789c]/10 mt-2"
              >
                Angélica Cruz — Nutricionista
              </Badge>

              <p className="text-xs text-[#f8fafc]/40 mt-4">
                Desenvolvido por{" "}
                <a
                  href="https://www.haronedev.com.br/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-2 hover:text-[#90b8e3]"
                >
                  haronedev.com.br
                </a>
              </p>
            </div>

            {/* Safe-area (iOS) */}
            <div className="h-[env(safe-area-inset-bottom)] bg-[#0f172a]" />
          </div>
        </div>
      </div>

      {/* Garantia extra contra fundo branco */}
      <style>{`
        html, body {
          background-color: #0f172a !important;
          min-height: 100dvh;
          overscroll-behavior-y: none;
          color-scheme: dark;
        }
      `}</style>
    </>
  );
}
