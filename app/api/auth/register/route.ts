import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    console.log("Body reçu:", body);

    const { nom, login, mdp } = body;

    if (!nom || !login || !mdp) {
      return NextResponse.json(
        { message: "Tous les champs sont requis" },
        { status: 400 }
      );
    }

    const existingUser = await prisma.user.findUnique({ where: { login } });

    if (existingUser) {
      return NextResponse.json(
        { message: "Ce login est déjà utilisé" },
        { status: 400 }
      );
    }

    const hashedMdp = await bcrypt.hash(mdp, 10);

    const user = await prisma.user.create({
      data: { nom, login, mdp: hashedMdp },
    });

    console.log("User créé:", user);

    return NextResponse.json({ message: "Inscription réussie" });

  } catch (error) {
    console.error("Erreur complète:", error);
    return NextResponse.json(
      { message: "Erreur serveur: " + String(error) },
      { status: 500 }
    );
  }
}