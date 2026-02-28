import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";

interface CtaButtonProps {
  className?: string;
  showSubtext?: boolean;
  variant?: "primary" | "white";
}

export function CtaButton({ className = "", showSubtext = true, variant = "primary" }: CtaButtonProps) {
  const isWhite = variant === "white";
  const btnClasses = isWhite 
    ? "bg-white hover:bg-pink-50 text-[#e63982] shadow-white/30"
    : "bg-[#e63982] hover:bg-[#d1246b] text-white shadow-[#e63982]/30";
    
  const textClasses = isWhite ? "text-white/90" : "text-foreground/80";

  return (
    <div className={`flex flex-col items-center ${className}`}>
      <motion.a
        whileHover={{ scale: 1.03 }}
        whileTap={{ scale: 0.97 }}
        href="https://app.coinzz.com.br/checkout/1-unidade-51rkw-0"
        target="_blank"
        rel="noopener noreferrer"
        className={`w-full max-w-[340px] md:max-w-md text-center py-4 px-6 md:py-5 md:px-8 rounded-full font-bold text-[15px] md:text-lg shadow-2xl transition-colors uppercase tracking-wider flex items-center justify-center gap-2 ${btnClasses}`}
      >
        Comprar Agora – Pagar na Entrega
      </motion.a>
      {showSubtext && (
        <p className={`mt-3 text-xs md:text-sm text-center flex items-center justify-center gap-1.5 font-medium ${textClasses}`}>
          <ShieldCheck className={`w-4 h-4 md:w-5 md:h-5 ${isWhite ? 'text-white' : 'text-green-500'}`} />
          Você só paga quando receber o produto na sua casa.
        </p>
      )}
    </div>
  );
}
