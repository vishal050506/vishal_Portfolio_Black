import React, { useRef, useState } from "react";

const Contact = () => {
  const formRef = useRef();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: "" }));
    setStatus({ type: "", message: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    let tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = "Name is required.";
    if (!formData.email.trim()) tempErrors.email = "Email is required.";
    if (!formData.message.trim()) tempErrors.message = "Message is required.";

    if (Object.keys(tempErrors).length > 0) {
      setErrors(tempErrors);
      return;
    }

    setIsSubmitting(true);
    setStatus({ type: "", message: "" });

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message.");
      }

      setStatus({
        type: "success",
        message: "✅ Thank you! Your message has been sent to Vishal directly.",
      });
      setFormData({ name: "", email: "", message: "" });

      setTimeout(() => {
        setStatus({ type: "", message: "" });
      }, 5000);
    } catch (error) {
      console.error("Submission Error:", error);
      setStatus({
        type: "error",
        message: `❌ ${error.message || "Failed to send message. Please try again."}`,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#0f0f0f] border border-gray-800 rounded-[48px] text-white py-16 px-4 flex justify-center items-center mx-auto max-w-5xl mt-15 shadow-2xl"
    >
      <div className="w-full max-w-4xl">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4">
          Let's{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-400">
            Talk
          </span>{" "}
        </h2>
        <p className="text-center text-gray-300 text-lg mb-10 max-w-xl mx-auto">
          Have an opportunity, project, or question? Send a message and it will be delivered directly to my inbox.
        </p>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="flex flex-col gap-6 w-full"
          noValidate
        >
          <div className="flex flex-col md:flex-row gap-6">
            <div className="w-full">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#161618] border border-gray-700/80 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {errors.name && (
                <p className="text-sm text-red-400 mt-1.5 ml-1">{errors.name}</p>
              )}
            </div>

            <div className="w-full">
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                disabled={isSubmitting}
                className="w-full bg-[#161618] border border-gray-700/80 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              />
              {errors.email && (
                <p className="text-sm text-red-400 mt-1.5 ml-1">{errors.email}</p>
              )}
            </div>
          </div>

          <div className="w-full">
            <textarea
              name="message"
              placeholder="Your Message..."
              rows="5"
              value={formData.message}
              onChange={handleChange}
              disabled={isSubmitting}
              className="w-full bg-[#161618] border border-gray-700/80 text-white placeholder-gray-500 px-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
            {errors.message && (
              <p className="text-sm text-red-400 mt-1.5 ml-1">{errors.message}</p>
            )}
          </div>

          <div className="text-center">
            <button
              type="submit"
              disabled={isSubmitting}
              className="px-9 py-3.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-full transition-all duration-300 shadow-lg shadow-blue-600/30 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
            >
              {isSubmitting ? "SENDING MESSAGE..." : "SEND MESSAGE"}
            </button>
          </div>

          {status.message && (
            <div
              className={`text-center font-medium p-3 rounded-xl border ${
                status.type === "success"
                  ? "bg-emerald-950/50 text-emerald-400 border-emerald-800/60"
                  : "bg-red-950/50 text-red-400 border-red-800/60"
              }`}
            >
              {status.message}
            </div>
          )}
        </form>
      </div>
    </section>
  );
};

export default Contact;
