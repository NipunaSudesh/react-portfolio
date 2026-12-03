import { motion, AnimatePresence } from "framer-motion";
import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { FaPaperPlane, FaCheckCircle, FaExclamationCircle } from "react-icons/fa";

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const initial = { name: "", number: "", email: "", subject: "", message: "" };

function Field({ id, label, error, as = "input", ...props }) {
  const Tag = as;
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={id} className="text-sm uppercase tracking-wide text-gray-200">
        {label}
      </label>
      <Tag
        id={id}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-err` : undefined}
        className={`w-full rounded-xl bg-black/30 px-4 py-3 text-white outline-none ring-1 transition duration-300 placeholder:text-gray-500 focus:bg-black/50 focus:ring-2 ${
          error ? "ring-red-400/70 focus:ring-red-400" : "ring-white/10 focus:ring-designColor"
        } ${as === "textarea" ? "resize-none" : ""}`}
        {...props}
      />
      {error && (
        <p id={`${id}-err`} className="pl-1 text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}

export default function SendEmail() {
  const form = useRef();
  const [values, setValues] = useState(initial);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const validate = () => {
    const er = {};
    if (!values.name.trim()) er.name = "Enter your name.";
    if (!values.number.trim()) er.number = "Enter your phone number.";
    if (!values.email.trim()) er.email = "Enter your email.";
    else if (!EMAIL_RE.test(values.email)) er.email = "Enter a valid email address.";
    if (!values.subject.trim()) er.subject = "Enter a subject.";
    if (!values.message.trim()) er.message = "Write a message.";
    return er;
  };

  const handleSend = (e) => {
    e.preventDefault();
    const er = validate();
    setErrors(er);
    if (Object.keys(er).length) return;

    setStatus("sending");
    emailjs
      .sendForm("service_axbm2yj", "template_g97kxul", form.current, "0odBJYhU5Mm_pVnMe")
      .then(() => {
        setStatus("success");
        setValues(initial);
        setTimeout(() => setStatus("idle"), 6000);
      })
      .catch((error) => {
        console.log("FAILED...", error?.text);
        setStatus("error");
        setTimeout(() => setStatus("idle"), 6000);
      });
  };

  const sending = status === "sending";

  return (
    <motion.div
      whileInView={{ opacity: 1, x: 0 }}
      initial={{ opacity: 0, x: 60 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, ease: "easeOut" }}
className="flex h-full w-full flex-col rounded-3xl bg-white/5 p-4 ring-1 ring-white/10 backdrop-blur-sm sm:p-6 lgl:p-5"    >
      <div className="mb-6">
        <h3 className="text-2xl font-semibold text-white">Send me a message</h3>
        <p className="mt-1 text-sm text-gray-400">I usually reply within one working day.</p>
      </div>

      <form ref={form} onSubmit={handleSend} noValidate className="flex flex-col gap-4">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field id="name" name="from_name" label="Your Name" placeholder="Enter your name" value={values.name} onChange={set("name")} error={errors.name} autoComplete="name" />
          <Field id="number" name="number" label="Your Phone Number" placeholder="Enter your phone number" type="tel" value={values.number} onChange={set("number")} error={errors.number} autoComplete="tel" />
        </div>
        <Field id="email" name="email" label="Your Email" placeholder="Enter your email" type="email" value={values.email} onChange={set("email")} error={errors.email} autoComplete="email" />
        <Field id="subject" name="subject" label="Subject" placeholder="Enter subject" value={values.subject} onChange={set("subject")} error={errors.subject} />
        <Field id="message" name="message" as="textarea" rows={6} label="Message" placeholder="Enter your message" value={values.message} onChange={set("message")} error={errors.message} />

        <button
          type="submit"
          disabled={sending}
          className="group mt-2 flex items-center justify-center gap-3 rounded-xl bg-gradient-to-r from-designColor to-orange-400 px-6 py-3 font-medium text-white shadow-lg shadow-designColor/20 transition duration-300 hover:-translate-y-0.5 hover:shadow-designColor/40 disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
        >
          {sending ? (
            <>
              <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Sending…
            </>
          ) : (
            <>
              Send message
              <FaPaperPlane className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
            </>
          )}
        </button>

        <div aria-live="polite" className="min-h-[2.5rem]">
          <AnimatePresence mode="wait">
            {status === "success" && (
              <motion.p
                key="ok"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 rounded-xl bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400 ring-1 ring-emerald-500/30"
              >
                <FaCheckCircle /> Message sent. I'll get back to you soon.
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                key="err"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-2 rounded-xl bg-red-500/10 px-4 py-2 text-sm text-red-400 ring-1 ring-red-500/30"
              >
                <FaExclamationCircle /> Couldn't send the message. Try again, or email me directly.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </form>
    </motion.div>
  );
}