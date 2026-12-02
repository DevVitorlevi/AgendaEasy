"use client";

import Link from "next/link";
import { motion, useReducedMotion, type Variants } from "framer-motion";

import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

import { BookingDemo } from "./BookingDemo";

interface HeroProps {
  isLoggedIn: boolean;
}

export function Hero({ isLoggedIn }: HeroProps) {
  const reduceMotion = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: { transition: { staggerChildren: reduceMotion ? 0 : 0.08 } },
  };

  const item: Variants = {
    hidden: reduceMotion ? { opacity: 0 } : { opacity: 0, y: 12 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      aria-labelledby="hero-title"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] w-full max-w-6xl items-center px-4 py-12 md:px-6"
    >
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid w-full items-center gap-12 lg:grid-cols-2"
      >
        <div className="flex flex-col items-start gap-6">
          <motion.h1
            id="hero-title"
            variants={item}
            className="font-heading text-[clamp(2.5rem,6vw,4rem)] leading-[1.05] font-bold tracking-tight text-balance"
          >
            Sua agenda cheia, sem troca de mensagens.
          </motion.h1>
          <motion.p
            variants={item}
            className="max-w-prose text-base text-muted-foreground md:text-lg"
          >
            Publique seus horários, e seu cliente reserva sozinho pelo celular.
            Você aprova ou cancela em um toque.
          </motion.p>
          <motion.div
            variants={item}
            className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
          >
            <Link
              href={isLoggedIn ? "/dashboard" : "/cadastro"}
              className={cn(buttonVariants({ variant: "cta", size: "xl" }))}
            >
              {isLoggedIn ? "Ir para o painel" : "Criar conta"}
            </Link>
            <Link
              href="#como-funciona"
              className={cn(buttonVariants({ variant: "ghost", size: "xl" }))}
            >
              Ver como funciona
            </Link>
          </motion.div>
        </div>

        <motion.div
          variants={item}
          className="flex justify-center lg:justify-end"
        >
          <BookingDemo />
        </motion.div>
      </motion.div>
    </section>
  );
}
