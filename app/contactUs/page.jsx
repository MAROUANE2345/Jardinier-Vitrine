"use client";
import React, { useState } from "react";
import { toast } from "sonner";
const ContactPage = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [nameErreur, setNameErreur] = useState("");
  const [emailErreur, setEmailErreur] = useState("");
  const [messageErreur, setMessageErreur] = useState("");

  const SendMessage = (e) => {
    e.preventDefault();

    let youCanSend = true;

    if (!name.trim()) {
      setNameErreur("You have to enter your name");
      youCanSend = false;
    } else {
      setNameErreur("");
    }

    if (!email.includes("@")) {
      setEmailErreur("Email must be valid");
      youCanSend = false;
    } else {
      setEmailErreur("");
    }

    if (!message.trim()) {
      setMessageErreur("You have to enter a message");
      youCanSend = false;
    } else {
      setMessageErreur("");
    }

    if (youCanSend) {
      toast.success("Message sent successfully!");
      // Clear form
      setName("");
      setEmail("");
      setMessage("");
    }
  };

  return (
    <main className="min-h-screen bg-green-50 flex flex-col items-center p-6 md:p-12 ">
      <h1 className="text-4xl font-bold text-green-800 mb-8 text-center mt-[35px] sm:mt-[50px]">
        Contactez-nous
      </h1>

      <p className="text-center text-green-700 mb-6 max-w-xl">
        Vous avez des questions ou souhaitez réserver un jardinier pour votre
        jardin ? Remplissez le formulaire ci-dessous et nous vous répondrons
        rapidement !
      </p>

      <form className="w-full max-w-lg bg-white p-8 rounded-lg shadow-md">
        <div className="mb-4">
          <label
            htmlFor="name"
            className="block text-green-800 font-semibold mb-2"
          >
            Nom
          </label>
          <input
            type="text"
            id="name"
            placeholder="Votre nom"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-green-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          {nameErreur && <p className="text-red-600 mt-1">{nameErreur}</p>}
        </div>

        <div className="mb-4">
          <label
            htmlFor="email"
            className="block text-green-800 font-semibold mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            placeholder="Votre email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-green-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          />
          {emailErreur && <p className="text-red-600 mt-1">{emailErreur}</p>}
        </div>

        <div className="mb-4">
          <label
            htmlFor="message"
            className="block text-green-800 font-semibold mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            placeholder="Votre message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-green-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-400"
          ></textarea>
          {messageErreur && (
            <p className="text-red-600 mt-1">{messageErreur}</p>
          )}
        </div>

        <button
          type="submit"
          onClick={SendMessage}
          className="bg-green-600 text-white font-bold py-3 px-6 rounded hover:bg-green-700 transition-colors w-full"
        >
          Envoyer
        </button>
      </form>
    </main>
  );
};

export default ContactPage;
