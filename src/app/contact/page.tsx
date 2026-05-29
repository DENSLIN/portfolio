"use client";
import { useState } from "react";



export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "loading" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string>("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");
    const formData = new FormData(e.currentTarget);
    const payload = {
      name: formData.get("name") as string,
      email: formData.get("email") as string,
      message: formData.get("message") as string,
    };
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error(`Server responded ${res.status}`);
      setStatus("sent");
    } catch (err: any) {
      setErrorMsg(err?.message ?? "Unexpected error");
      setStatus("error");
    }
  };

  return (
    <section className="flex min-h-screen items-center justify-center bg-radial bg-gradient-to-r from-gray-500/10 via-zinc-900 to-emerald-500`" id="contact">
      <div className="h-100% w-full max-w-4xl flex flex-col md:flex-row gap-8 p-4 m-4glass-panel glass-panel-hover rounded-3xl p-5 rounded-2xl bg-zinc-900/30 border border-zinc-850 hover:border-zinc-700/60 transition duration-300 flex flex-col justify-between group">
        <div className="flex-1">
          <div className=" mt-4 pt-2 border-b border-zinc-850/40 flex items-center justify-between">
            <h1 className="mb-6 text-left text-3xl font-bold text-white group-hover:text-cyan-400 transition duration-200">Get in Touch</h1>
          </div>
          <span className="flex text-white font-semibold font-display text-sm sm:text-base pt-5 ">
            Feel free to reach out for any opportunities or collaborations!
          </span>
          {status === "sent" ? (
            <p className="text-center text-green-400">🎉 Your message has been sent! I will reply soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 ">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300">Name</label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  required
                  className="mt-1 block w-full rounded-md border-gray-700 bg-gray-800 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300">Email</label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="mt-1 block w-full rounded-md border-gray-700 bg-gray-800 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300">Message</label>
                <textarea
                  name="message"
                  id="message"
                  rows={4}
                  required
                  className="mt-1 block w-full rounded-md border-gray-700 bg-gray-800 py-2 px-3 text-white focus:border-indigo-500 focus:outline-none"
                />
              </div>
              {status === "error" && (
                <p className="text-sm text-red-400">{errorMsg}</p>
              )}
              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-md bg-indigo-600 py-2 font-semibold text-white hover:bg-indigo-500 disabled:opacity-50"
              >
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
        <div className="flex-1 flex flex-col items-start space-y-2 bg-gradient-to-b from-purple-800 via-indigo-500 to-gray-200 rounded-2xl p-5">
          <div className="flex items-left justify-center gap-2 pt-5  flex-col">
            <h1 className="text-2xl font-bold text-white">Chat with me!</h1>
            <p className="text-md font-semibold text-white pl-5">here to help you </p>

            <p className="text-white pl-5"><a href="mailto:denslinnunes2@gmail.com" className="hover:underline">denslinnunes2@gmail.com</a></p>
          </div>
          <div className="flex items-left justify-center gap-2   flex-col">
            <h1 className="text-2xl font-bold text-white">Call me!</h1>
            <p className="text-md font-semibold text-white pl-5" >Monday - Friday: 9 AM - 6 PM</p>
            <div className="flex items-center gap-2 pl-5">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5h2l.6 4H3m0 0l-.6 4M20 5h-2l-.6 4h2m0 0l.6 4M12 7v10M9 12h6" /></svg>
              <span className="text-white">+91 8806529109</span>
            </div>
          </div>
          <div className="flex items-left justify-center gap-2  flex-col">
            <h1 className="text-2xl font-bold text-white">Location</h1>
            <div className="flex items-center gap-2 pl-5">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 2C8.13 2 5 5.13 5 9c0 5 7 13 7 13s7-8 7-13c0-3.87-3.13-7-7-7z" /></svg>
              <span className="text-white">Mumbai, India</span>
            </div>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <a href="https://twitter.com/denslin_nunes" target="_blank" rel="noreferrer" className="text-white hover:text-blue-400">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23 3a10.9 10.9 0 01-3.14 1.53A4.48 4.48 0 0012.07 8v1a10.66 10.66 0 01-9.16-4.6s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0024 4.59a7.72 7.72 0 01-2.23.62" /></svg>
            </a>
            <a href="https://instagram.com/denslin_116" target="_blank" rel="noreferrer" className="text-white hover:text-pink-400">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M7 2C4.79 2 3 3.79 3 6v12c0 2.21 1.79 4 4 4h10c2.21 0 4-1.79 4-4V6c0-2.21-1.79-4-4-4H7zm5 7a5 5 0 110 10 5 5 0 010-10zm7.5-1a1.5 1.5 0 11-3 .0 1.5 1.5 0 013 0z" /></svg>
            </a>
            <a href="https://linkedin.com/in/denslinnunes" target="_blank" rel="noreferrer" className="text-white hover:text-blue-600">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" /></svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}