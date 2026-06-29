"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check, Gift, CreditCard, QrCode, MapPin } from "lucide-react";

const BANK_ACCOUNTS = [
  {
    bankName: "BCA Bank",
    accountNumber: "8410294821",
    holderName: "Adrian Pratama",
    qrId: "bca-qr",
  },
  {
    bankName: "Mandiri Bank",
    accountNumber: "1370019482019",
    holderName: "Alyssa Putri",
    qrId: "mandiri-qr",
  }
];

const SHIPPING_ADDRESS = {
  recipient: "Adrian Pratama & Alyssa Putri",
  phone: "+62 812-3456-7890",
  address: "Ritz-Carlton Residences, Tower A Floor 18, Mega Kuningan, Jakarta Selatan, DKI Jakarta 12950",
};

export default function GiftSection() {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);
  const [copiedAddr, setCopiedAddr] = useState(false);
  const [activeQr, setActiveQr] = useState<string | null>(null);

  const handleCopyAccount = (number: string, index: number) => {
    navigator.clipboard.writeText(number);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleCopyAddress = (address: string) => {
    navigator.clipboard.writeText(address);
    setCopiedAddr(true);
    setTimeout(() => setCopiedAddr(false), 2000);
  };

  return (
    <section id="gift" className="relative py-32 px-4 md:px-8 bg-secondary-black">
      {/* Dynamic Gold Light rays background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial from-primary-gold/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 0.6, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-inter text-[10px] tracking-[0.3em] uppercase text-primary-gold"
          >
            Registry
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-cormorant text-4xl md:text-6xl font-light text-primary-cream mt-4"
          >
            Wedding Gift
          </motion.h2>
          <p className="font-inter text-xs text-primary-cream/50 mt-4 max-w-md mx-auto leading-relaxed">
            Your presence at our wedding is the greatest gift of all. However, if you wish to honor us with a gift, we have provided digital options.
          </p>
          <div className="h-[1px] w-20 bg-primary-gold/30 mx-auto mt-6" />
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Bank Cards Column */}
          <div className="space-y-6 flex flex-col justify-between">
            {BANK_ACCOUNTS.map((acc, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: index * 0.15 }}
                className="glass-card p-8 rounded-2xl relative overflow-hidden border border-primary-gold/15 flex flex-col justify-between"
              >
                {/* Chip decoration */}
                <div className="absolute top-8 right-8 text-primary-gold/15">
                  <CreditCard className="h-10 w-10" />
                </div>

                <div>
                  <span className="font-inter text-[9px] tracking-[0.25em] uppercase text-primary-gold">
                    Digital Envelope
                  </span>
                  <h3 className="font-cormorant text-2xl font-light text-primary-cream mt-1.5 mb-6">
                    {acc.bankName}
                  </h3>

                  <span className="font-inter text-[8px] tracking-widest text-primary-cream/40 uppercase block">Account Number</span>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="font-cormorant text-xl md:text-2xl tracking-wider font-light text-primary-cream">
                      {acc.accountNumber}
                    </span>
                    
                    <button
                      onClick={() => handleCopyAccount(acc.accountNumber, index)}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-gold/10 text-primary-gold transition hover:bg-primary-gold/25 cursor-none"
                      aria-label="Copy account number"
                    >
                      {copiedIndex === index ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>
                </div>

                <div className="mt-8 pt-6 border-t border-primary-gold/10 flex items-center justify-between">
                  <div>
                    <span className="font-inter text-[8px] tracking-widest text-primary-cream/40 uppercase block">Account Holder</span>
                    <span className="font-cormorant text-md text-primary-cream mt-0.5 block">{acc.holderName}</span>
                  </div>

                  <button
                    onClick={() => setActiveQr(acc.qrId)}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-full border border-primary-gold/25 text-primary-gold font-inter text-[9px] tracking-widest uppercase hover:bg-primary-gold/10 transition duration-300 cursor-none"
                  >
                    <QrCode className="h-3.5 w-3.5" /> QR Code
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Shipping Address Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="glass-card p-8 md:p-10 rounded-2xl border border-primary-gold/15 flex flex-col justify-between"
          >
            <div>
              <div className="h-10 w-10 rounded-full bg-primary-gold/10 border border-primary-gold/20 flex items-center justify-center text-primary-gold mb-6">
                <Gift className="h-5 w-5" />
              </div>
              <span className="font-inter text-[9px] tracking-[0.25em] uppercase text-primary-gold block">
                Gift Delivery
              </span>
              <h3 className="font-cormorant text-3xl font-light text-primary-cream mt-1.5 mb-6">
                Send Parcel
              </h3>
              
              <p className="font-inter text-xs text-primary-cream/60 leading-relaxed mb-6">
                If you prefer sending physical gifts, you can ship them directly to our residence address:
              </p>

              <div className="space-y-4 bg-secondary-black/40 p-5 rounded-xl border border-primary-gold/5">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-primary-gold shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <span className="font-inter text-[9px] tracking-widest text-primary-cream/40 uppercase block">Recipient</span>
                    <span className="font-cormorant text-md text-primary-cream font-medium block">{SHIPPING_ADDRESS.recipient}</span>
                    <span className="font-inter text-xs text-primary-cream/50 block">{SHIPPING_ADDRESS.phone}</span>
                    <span className="font-inter text-xs text-primary-cream/70 block mt-2 leading-relaxed">{SHIPPING_ADDRESS.address}</span>
                  </div>
                </div>
              </div>
            </div>

            <button
              onClick={() => handleCopyAddress(`${SHIPPING_ADDRESS.recipient}\n${SHIPPING_ADDRESS.phone}\n${SHIPPING_ADDRESS.address}`)}
              className="mt-8 w-full flex items-center justify-center gap-2 py-3.5 rounded-full bg-linear-to-b from-primary-gold/15 to-primary-gold/5 border border-primary-gold/30 text-primary-gold font-inter text-[11px] font-semibold tracking-widest uppercase transition-all duration-300 hover:bg-primary-gold hover:text-secondary-black shadow-lg cursor-none"
            >
              {copiedAddr ? (
                <>
                  Address Copied <Check className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  Copy Shipping Address <Copy className="h-3.5 w-3.5" />
                </>
              )}
            </button>
          </motion.div>
        </div>
      </div>

      {/* QR Code Modal Display */}
      <AnimatePresence>
        {activeQr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center bg-secondary-black/90 p-4 backdrop-blur-md pointer-events-auto"
            onClick={() => setActiveQr(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="glass-panel p-8 rounded-2xl max-w-sm w-full text-center border border-primary-gold/25"
              onClick={(e) => e.stopPropagation()}
            >
              <h4 className="font-cormorant text-2xl font-light text-primary-cream mb-2">QRIS Instant Gift</h4>
              <span className="font-inter text-[9px] tracking-widest text-primary-gold uppercase block mb-6">Scan with your Bank/E-Wallet app</span>

              {/* Procedural CSS Gold QRIS Frame */}
              <div className="mx-auto w-52 h-52 bg-white rounded-xl p-4 flex items-center justify-center relative shadow-inner mb-6">
                {/* Visual simulator of QR code */}
                <div className="w-full h-full border-4 border-dashed border-secondary-black/20 flex flex-col items-center justify-center p-2">
                  <div className="w-10 h-10 border-4 border-secondary-black absolute top-6 left-6" />
                  <div className="w-10 h-10 border-4 border-secondary-black absolute top-6 right-6" />
                  <div className="w-10 h-10 border-4 border-secondary-black absolute bottom-6 left-6" />
                  <div className="w-full h-[2px] bg-primary-gold animate-bounce" />
                  <QrCode className="h-24 w-24 text-secondary-black/80 mt-2" />
                </div>
              </div>

              <button
                onClick={() => setActiveQr(null)}
                className="w-full py-2.5 rounded-full border border-primary-gold/20 text-primary-gold font-inter text-[10px] tracking-widest uppercase transition-all duration-300 hover:bg-primary-gold/10 cursor-none"
              >
                Close QR Code
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
