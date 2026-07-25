import React, { useState } from 'react';
import { ContactFormData, ContactFormErrors } from '../types';
import { Send, RotateCcw, CheckCircle2, ShieldCheck, Mail, MessageSquare, Phone, MapPin, AlertCircle } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    message: ''
  });

  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: ContactFormErrors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.name.trim()) {
      newErrors.name = "Veuillez entrer votre nom.";
    }

    if (!formData.email.trim() || !emailRegex.test(formData.email)) {
      newErrors.email = "Veuillez entrer une adresse email valide.";
    }

    if (!formData.message.trim() || formData.message.trim().length < 20) {
      newErrors.message = `Votre message doit contenir au moins 20 caractères. (${formData.message.trim().length} / 20)`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-10 space-y-12">
      {/* Title */}
      <section className="text-center space-y-4 pt-4">
        <h1 className="text-4xl md:text-5xl font-extrabold text-[#FFD700] tracking-tight">
          Contactez-nous
        </h1>
        <p className="text-base md:text-lg text-[#d0c6ab] max-w-2xl mx-auto leading-relaxed">
          Une question sur un défi ? Une idée de partenariat ? L'équipe des Pros de la Tech est à votre écoute.
        </p>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Contact Form */}
        <div className="lg:col-span-2 glass-card rounded-2xl p-6 md:p-10 border border-[#4d4732]/30 shadow-2xl space-y-6">
          {submitted ? (
            <div className="text-center py-12 space-y-6 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 bg-[#10b981]/20 border border-[#10b981] rounded-full flex items-center justify-center text-[#10b981] mx-auto">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h2 className="text-3xl font-extrabold text-white">Message Envoyé avec Succès !</h2>
              <p className="text-[#d0c6ab] text-base max-w-md mx-auto leading-relaxed">
                Merci, <strong className="text-[#FFD700]">{formData.name}</strong>. Votre message a été transmis à l'équipe. Nous vous répondrons dans les plus brefs délais à <strong className="text-white">{formData.email}</strong>.
              </p>

              <button
                onClick={handleReset}
                className="mt-6 inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#1f1b10] border border-[#FFD700] text-[#FFD700] font-bold hover:bg-[#FFD700] hover:text-[#221b00] transition-all active:scale-95 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>Envoyer un autre message</span>
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c6ab]">
                  Nom Complet <span className="text-[#FFD700]">*</span>
                </label>
                <input
                  type="text"
                  placeholder="Ex: Alexandre Dubois"
                  value={formData.name}
                  onChange={(e) => {
                    setFormData({ ...formData, name: e.target.value });
                    if (errors.name) setErrors({ ...errors, name: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1f1b10] border text-white placeholder-[#999077] focus:outline-none focus:border-[#FFD700] transition-all input-glow ${
                    errors.name ? 'border-[#ffb4ab]' : 'border-[#4d4732]/50'
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-[#ffb4ab] flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>

              {/* Email Input */}
              <div className="space-y-2">
                <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c6ab]">
                  Adresse Email <span className="text-[#FFD700]">*</span>
                </label>
                <input
                  type="email"
                  placeholder="Ex: alex@lesprosdelatech.com"
                  value={formData.email}
                  onChange={(e) => {
                    setFormData({ ...formData, email: e.target.value });
                    if (errors.email) setErrors({ ...errors, email: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1f1b10] border text-white placeholder-[#999077] focus:outline-none focus:border-[#FFD700] transition-all input-glow ${
                    errors.email ? 'border-[#ffb4ab]' : 'border-[#4d4732]/50'
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-[#ffb4ab] flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.email}</span>
                  </p>
                )}
              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#d0c6ab]">
                    Votre Message <span className="text-[#FFD700]">*</span>
                  </label>
                  <span className={`text-[11px] font-mono ${formData.message.trim().length < 20 ? 'text-[#ffb4ab]' : 'text-[#10b981]'}`}>
                    {formData.message.trim().length} / 20 min
                  </span>
                </div>
                <textarea
                  rows={5}
                  placeholder="Posez-nous vos questions ou décrivez votre projet en détail (minimum 20 caractères)..."
                  value={formData.message}
                  onChange={(e) => {
                    setFormData({ ...formData, message: e.target.value });
                    if (errors.message) setErrors({ ...errors, message: undefined });
                  }}
                  className={`w-full px-4 py-3 rounded-xl bg-[#1f1b10] border text-white placeholder-[#999077] focus:outline-none focus:border-[#FFD700] transition-all input-glow resize-y ${
                    errors.message ? 'border-[#ffb4ab]' : 'border-[#4d4732]/50'
                  }`}
                />
                {errors.message && (
                  <p className="text-xs text-[#ffb4ab] flex items-center gap-1.5 pt-1">
                    <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-[#FFD700] text-[#221b00] font-bold py-3.5 px-6 rounded-xl hover:shadow-[0_0_20px_rgba(255,215,0,0.35)] hover:scale-[1.02] active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer text-base"
                >
                  <Send className="w-5 h-5" />
                  <span>Envoyer le Message</span>
                </button>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-6 py-3.5 rounded-xl border border-[#4d4732] text-[#d0c6ab] hover:text-white hover:border-white transition-all text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer bg-[#1f1b10]"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Réinitialiser</span>
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Contact Information & Security Box */}
        <div className="space-y-6">
          <div className="bg-[#1f1b10] border border-[#4d4732]/40 rounded-2xl p-6 md:p-8 space-y-6 shadow-xl">
            <h3 className="text-xl font-bold text-white border-b border-[#4d4732]/30 pb-4">
              Coordonnées Directes
            </h3>

            <div className="space-y-5 text-sm text-[#d0c6ab]">
              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-[#999077] block uppercase tracking-wider font-bold">Email Support</span>
                  <a href="mailto:contact@lesprosdelatech.com" className="hover:text-[#FFD700] transition-colors text-white font-medium">
                    contact@lesprosdelatech.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MessageSquare className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-[#999077] block uppercase tracking-wider font-bold">Communauté Telegram</span>
                  <a href="https://t.me" target="_blank" rel="noopener noreferrer" className="hover:text-[#FFD700] transition-colors text-white font-medium">
                    @LesProsDeLaTech
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-[#999077] block uppercase tracking-wider font-bold">WhatsApp Business</span>
                  <span className="text-white font-medium">+33 7 00 00 00 00</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-[#FFD700] mt-0.5 shrink-0" />
                <div>
                  <span className="text-xs text-[#999077] block uppercase tracking-wider font-bold">Siège Social</span>
                  <span className="text-white font-medium">Paris / Remote World</span>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-6 border border-[#FFD700]/20 space-y-3">
            <div className="flex items-center gap-2 text-[#FFD700]">
              <ShieldCheck className="w-5 h-5" />
              <span className="text-sm font-bold uppercase tracking-wider">Confidentialité Garantie</span>
            </div>
            <p className="text-xs text-[#d0c6ab] leading-relaxed">
              Vos informations personnelles ne sont ni vendues ni partagées. Elles servent exclusivement à traiter votre demande.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
