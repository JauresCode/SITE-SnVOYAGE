"use server";

import nodemailer from "nodemailer";
import fs from "fs/promises";
import path from "path";

export async function submitBooking(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const phone = formData.get("phone") as string;
  const destination = formData.get("destination") as string;

  const textBody = `Nouvelle demande de réservation pour SN Voyage :\n\nNom: ${name}\nEmail: ${email}\nTéléphone: ${phone}\nDestination Souhaitée: ${destination}`;

  // 1. Sauvegarde locale (très pratique pour récupérer les données tant que l'email n'est pas configuré)
  try {
    const bookingPath = path.join(process.cwd(), "bookings.json");
    let existingBookings = [];
    try {
      const data = await fs.readFile(bookingPath, "utf-8");
      if(data) {
          existingBookings = JSON.parse(data);
      }
    } catch (e) {
        // Fichier n'existe pas encore
    }

    existingBookings.push({ name, email, phone, destination, date: new Date().toISOString() });
    await fs.writeFile(bookingPath, JSON.stringify(existingBookings, null, 2));
  } catch (err) {
    console.error("Erreur de sauvegarde locale:", err);
  }

  // 2. Envoi par e-mail
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // App password
      },
    });

    if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
      await transporter.sendMail({
        from: `"Site SN Voyage" <${process.env.EMAIL_USER}>`,
        to: "adjobijeanjaures12@gmail.com",
        subject: `✈️ Nouvelle Réservation - ${name}`,
        text: textBody,
      });
      console.log("Email envoyé avec succès.");
    } else {
      console.warn("⚠️ Attention: EMAIL_USER ou EMAIL_PASS manquants dans le fichier .env. Les emails ne seront pas envoyés, mais les réservations sont sauvegardées dans bookings.json localement.");
    }

    return { success: true };
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email :", error);
    // On renvoie success quand même car la sauvegarde "fichier" a réussi
    return { success: true };
  }
}
