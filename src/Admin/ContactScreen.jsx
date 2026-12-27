import React, { useState, useEffect, useRef } from "react";
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiChevronDown, FiShield, FiImage, FiX } from "react-icons/fi";
import { toast } from "react-hot-toast";
import { useAuth } from "../context/AuthContext";
import { axiosInstance } from "../Api/config";

// Grievance Redressal details required under the DPDP Act.
// Update the officer name / email / response time here if they differ from the defaults.
const GRIEVANCE = {
  officer: "Grievance Officer, Mental Swasthya",
  email: "support@mentalswasthya.com",
  phone: "+91 92235 50682",
  response: "We acknowledge grievances within 48 hours and aim to resolve them within 15 days.",
};

const ContactScreen = () => {
  const { user } = useAuth();

  const [formData, setFormData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    subject: "general",
    message: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [attachment, setAttachment] = useState(null);
  const [attachmentPreview, setAttachmentPreview] = useState("");
  const fileInputRef = useRef(null);

  const handleAttachmentChange = (e) => {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      toast.error("Please select an image file (PNG, JPG, WebP).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error("Image must be under 5 MB.");
      return;
    }
    setAttachment(file);
    const reader = new FileReader();
    reader.onload = () => setAttachmentPreview(String(reader.result || ""));
    reader.readAsDataURL(file);
  };

  const clearAttachment = () => {
    setAttachment(null);
    setAttachmentPreview("");
  };

  // Automatically sync name & email when user data is available
  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        name: prev.name || user.name || "",
        email: prev.email || user.email || ""
      }));
    }
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast.error("Please fill in all fields.");
      return;
    }

    setSubmitting(true);
    try {
      if (attachment) {
        const payload = new FormData();
        payload.append("name", formData.name);
        payload.append("email", formData.email);
        payload.append("subject", formData.subject);
        payload.append("message", formData.message);
        payload.append("attachment", attachment);
        await axiosInstance.post("/support/contact", payload, {
          headers: { "Content-Type": "multipart/form-data" },
        });
      } else {
        await axiosInstance.post("/support/contact", formData);
      }

      toast.success("Thank you! Your message has been received.");
      setFormData({
        name: user?.name || "",
        email: user?.email || "",
        subject: "general",
        message: ""
      });
      clearAttachment();
    } catch (err) {
      console.error("Failed to submit contact message:", err);
      toast.error(err?.response?.data?.message || "Failed to send message. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-6 text-[#22331b]">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#f5faf2] via-white to-[#eef7fb] border border-[#e1eadb] shadow-[0_18px_50px_rgba(80,105,67,0.08)] p-5 sm:p-7 md:p-9">
        <div className="absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#7d9667]/10" />
        <p className="relative text-[11px] font-black uppercase tracking-[0.16em] text-[#7d9667]">
          Get In Touch
        </p>
        <h1 className="relative text-2xl sm:text-3xl md:text-4xl font-black tracking-tight text-[#22331b] mt-3">
          We're here to listen
        </h1>
        <p className="text-sm text-[#66785c] mt-3 max-w-2xl leading-6">
          Have feedback, need support, or just want to share your mindfulness journey?
          We would love to hear from you!
        </p>
      </section>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        
        {/* Info Column */}
        <div className="lg:col-span-2 space-y-4">
          {[
            {
              title: "Email Us",
              value: "support@mentalswasthya.com",
              sub: "For general queries & account support",
              icon: FiMail,
              color: "text-[#7d9667] bg-[#eef6ea]"
            },
            {
              title: "Call Us",
              value: "+91 92235 50682",
              sub: "Mon - Fri, 9:00 AM - 5:00 PM EST",
              icon: FiPhone,
              color: "text-sky-600 bg-sky-50"
            },
            {
              title: "Visit Us",
              value: "Wellness Hub Office, NY",
              sub: "128 Meditation Row, Suite 400",
              icon: FiMapPin,
              color: "text-amber-600 bg-amber-50"
            }
          ].map(({ title, value, sub, icon: Icon, color }) => (
            <div key={title} className="rounded-3xl bg-white border border-[#e8efe3] p-5 sm:p-6 shadow-[0_10px_30px_rgba(80,105,67,0.04)] flex items-start gap-3 sm:gap-4">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center flex-shrink-0 ${color}`}>
                <Icon size={22} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-bold text-gray-400 uppercase tracking-wider">{title}</p>
                <p className="text-sm sm:text-base font-black text-[#22331b] mt-1 break-words [overflow-wrap:anywhere]">{value}</p>
                <p className="text-xs text-gray-500 mt-0.5">{sub}</p>
              </div>
            </div>
          ))}

          {/* Quick Note Card */}
          <div className="rounded-3xl bg-[#eef6ea]/50 border border-[#e2eadc] p-5 sm:p-6 shadow-sm">
            <h4 className="text-sm font-black text-[#22331b] flex items-center gap-2">
              <FiCheckCircle className="text-[#7d9667]" />
              Response Time Guarantee
            </h4>
            <p className="text-xs text-[#66785c] mt-2 leading-relaxed">
              We value your presence on our platform. Our dedicated team review messages daily and reply within 24 hours.
            </p>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-3">
          <form onSubmit={handleSubmit} className="rounded-3xl bg-white border border-[#e8efe3] p-5 sm:p-6 md:p-8 shadow-[0_10px_30px_rgba(80,105,67,0.04)] space-y-5">
            <h3 className="text-lg sm:text-xl font-black text-[#22331b]">Send a Message</h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label htmlFor="contact-name" className="text-xs font-bold text-[#66785c]">Full Name</label>
                <input
                  id="contact-name"
                  autoComplete="name"
                  type="text"
                  placeholder="Enter name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-base sm:text-sm font-medium outline-none focus:border-[#7d9667] focus:bg-white transition-all text-[#22331b]"
                />
              </div>

              <div className="space-y-1.5">
                <label htmlFor="contact-email" className="text-xs font-bold text-[#66785c]">Email Address</label>
                <input
                  id="contact-email"
                  autoComplete="email"
                  type="email"
                  placeholder="Enter email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-base sm:text-sm font-medium outline-none focus:border-[#7d9667] focus:bg-white transition-all text-[#22331b]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-subject" className="text-xs font-bold text-[#66785c]">Subject</label>
              <div className="relative">
                <select
                  id="contact-subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-4 py-3 pr-10 text-base sm:text-sm font-bold outline-none focus:border-[#7d9667] focus:bg-white transition-all text-[#22331b] appearance-none cursor-pointer"
                >
                  <option value="general">General Inquiry</option>
                  <option value="support">Technical Support</option>
                  <option value="feedback">Product Feedback</option>
                  <option value="billing">Billing & Subscriptions</option>
                </select>
                <FiChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#7d9667] pointer-events-none" size={18} />
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor="contact-message" className="text-xs font-bold text-[#66785c]">Your Message</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder="Type your message here..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-base sm:text-sm font-medium outline-none focus:border-[#7d9667] focus:bg-white transition-all text-[#22331b] resize-none"
              />
            </div>

            {/* Optional Screenshot / Image Attachment */}
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-[#66785c]">Attach Screenshot (Optional)</label>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAttachmentChange}
                className="hidden"
              />
              {attachment ? (
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#dce8d5] bg-[#f7faf5] p-3">
                  <div className="flex items-center gap-3 min-w-0">
                    {attachmentPreview && (
                      <img
                        src={attachmentPreview}
                        alt="Attachment preview"
                        className="w-12 h-12 rounded-xl object-cover border border-gray-200 shrink-0"
                      />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[#22331b] truncate">{attachment.name}</p>
                      <p className="text-[11px] text-[#66785c]">{(attachment.size / 1024).toFixed(1)} KB</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={clearAttachment}
                    aria-label="Remove attachment"
                    className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
                  >
                    <FiX size={16} />
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 rounded-2xl border border-dashed border-gray-300 hover:border-[#7d9667] bg-gray-50/50 hover:bg-[#f7faf5] py-3 px-4 text-xs font-bold text-[#66785c] hover:text-[#456134] transition-all cursor-pointer"
                >
                  <FiImage size={16} />
                  <span>Upload screenshot or image (PNG, JPG, max 5 MB)</span>
                </button>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-[#7d9667] hover:bg-[#6f865c] text-white py-3.5 text-sm font-bold shadow-lg shadow-[#7d9667]/15 transition-all disabled:opacity-50"
            >
              <FiSend />
              {submitting ? "Sending..." : "Submit Message"}
            </button>
          </form>
        </div>

      </div>

      {/* Grievance Redressal (DPDP Act) */}
      <section
        id="grievance-redressal"
        aria-labelledby="grievance-heading"
        className="rounded-[24px] border-2 border-[#7d9667]/40 bg-[#f5faf2] p-5 sm:p-6 flex flex-col sm:flex-row gap-4 sm:items-start"
      >
        <div className="w-12 h-12 rounded-2xl bg-[#e3efdb] text-[#4f6b3c] flex items-center justify-center flex-shrink-0">
          <FiShield size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <h2 id="grievance-heading" className="text-lg font-black text-[#22331b]">
            Grievance Redressal
          </h2>
          <p className="text-sm text-[#66785c] mt-1 leading-6">
            In line with the Digital Personal Data Protection (DPDP) Act, you can raise any concern about how your
            personal data is handled with our Grievance Officer.
          </p>
          <dl className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Officer</dt>
              <dd className="font-bold text-[#22331b] break-words">{GRIEVANCE.officer}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Email</dt>
              <dd className="font-bold text-[#22331b] break-words [overflow-wrap:anywhere]">
                <a href={`mailto:${GRIEVANCE.email}`} className="underline">{GRIEVANCE.email}</a>
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-gray-400">Phone</dt>
              <dd className="font-bold text-[#22331b]">{GRIEVANCE.phone}</dd>
            </div>
          </dl>
          <p className="text-xs text-gray-500 mt-3">{GRIEVANCE.response}</p>
        </div>
      </section>
    </div>
  );
};

export default ContactScreen;
