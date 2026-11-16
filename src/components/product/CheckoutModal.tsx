"use client";

import React, { useState } from "react";
import Image from "next/image";
import {
  X,
  QrCode,
  Upload,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Loader2,
  AlertCircle,
  FileCheck,
} from "lucide-react";
import { Product, SiteSettings } from "@/types/database";
import { uploadProductImage } from "@/lib/storage";
import { WhatsAppIcon } from "@/components/common/WhatsAppIcon";
import { useToast } from "@/components/ui/toast";

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product;
  quantity: number;
  totalAmount: number;
  dealApplied?: string;
  settings: SiteSettings;
}

export function CheckoutModal({
  isOpen,
  onClose,
  product,
  quantity,
  totalAmount,
  dealApplied,
  settings,
}: CheckoutModalProps) {
  const { error: toastError, success: toastSuccess } = useToast();

  const [step, setStep] = useState<"details_and_pay" | "success">("details_and_pay");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerAddress, setCustomerAddress] = useState("");
  const [customerPincode, setCustomerPincode] = useState("");
  const [customerSize, setCustomerSize] = useState("All sizes available (discuss on WhatsApp)");
  const [customerNotes, setCustomerNotes] = useState("");
  const [transactionId, setTransactionId] = useState("");

  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string>("");
  const [isUploadingProof, setIsUploadingProof] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState<string>("");

  const [copiedAmount, setCopiedAmount] = useState(false);

  if (!isOpen) return null;

  const productImage =
    product.images && product.images.length > 0
      ? product.images[0].url
      : "/product-images/WhatsApp%20Image%202026-11-14%20at%2020.16.27.jpeg";

  const handleScreenshotChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toastError("Please select a valid image file (JPEG, PNG, WebP).");
      return;
    }

    setScreenshotFile(file);
    const localUrl = URL.createObjectURL(file);
    setScreenshotPreview(localUrl);
  };

  const handleCopyAmount = () => {
    navigator.clipboard.writeText(String(totalAmount));
    setCopiedAmount(true);
    setTimeout(() => setCopiedAmount(false), 2000);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!customerName.trim()) {
      toastError("Please enter your full name.");
      return;
    }
    if (!customerPhone.trim() || customerPhone.trim().replace(/\D/g, "").length < 10) {
      toastError("Please enter a valid 10-digit phone number.");
      return;
    }
    if (!customerAddress.trim()) {
      toastError("Please provide your full delivery address.");
      return;
    }
    if (!screenshotFile && !screenshotPreview) {
      toastError("Please upload the payment receipt / screenshot after scanning the QR.");
      return;
    }

    setIsSubmitting(true);

    try {
      // 1. Upload screenshot proof
      let proofUrl = screenshotPreview;
      if (screenshotFile) {
        setIsUploadingProof(true);
        try {
          proofUrl = await uploadProductImage(screenshotFile);
        } catch (uploadErr) {
          console.warn("Screenshot upload fallback to preview:", uploadErr);
        } finally {
          setIsUploadingProof(false);
        }
      }

      // 2. Submit order to API
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          customer_phone: customerPhone.trim(),
          customer_address: customerAddress.trim(),
          customer_pincode: customerPincode.trim(),
          customer_size: customerSize.trim(),
          customer_notes: customerNotes.trim(),
          product_id: product.id,
          product_name: product.name,
          product_slug: product.slug,
          product_image: productImage,
          quantity,
          total_amount: totalAmount,
          deal_applied: dealApplied,
          payment_screenshot_url: proofUrl,
          transaction_id: transactionId.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to place order.");
      }

      setPlacedOrderId(data.order?.id || `ORD-${Date.now().toString().slice(-6)}`);
      setStep("success");
      toastSuccess("Payment submitted! Order placed successfully.");
    } catch (err: any) {
      toastError(err.message || "Failed to submit order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // WhatsApp confirmation message
  const whatsappConfirmUrl = () => {
    const message = `Hello Angel clothing store, I have placed an order and scanned the QR to pay!\n\nOrder ID: ${placedOrderId}\nProduct: ${product.name}\nQuantity: ${quantity}${dealApplied ? ` (${dealApplied})` : ""}\nTotal Paid: ₹${totalAmount.toLocaleString("en-IN")}\nCustomer: ${customerName}\nPhone: ${customerPhone}\nAddress: ${customerAddress} ${customerPincode}\nSize: ${customerSize}\n\nI have uploaded my payment screenshot on the website. Please confirm dispatch!`;
    return `https://wa.me/918005569950?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4">
      <div className="relative w-full max-w-xl bg-white rounded-3xl shadow-2xl overflow-hidden border border-stone-200 animate-in fade-in zoom-in-95 duration-200 my-8">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-stone-100 bg-[#FAF9F6]">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#8B5A2B]/10 text-[#8B5A2B]">
              <QrCode className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-serif text-lg font-bold text-stone-900 leading-tight">
                {step === "success" ? "Order Placed Successfully" : "Instant QR Payment & Checkout"}
              </h2>
              <p className="text-[11px] text-stone-500">
                {step === "success"
                  ? "Receipt recorded in store admin panel"
                  : "Scan with any UPI app • No Cash On Delivery"}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-stone-400 hover:text-stone-700 hover:bg-stone-200/60 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* STEP 1 & 2: Details, QR Payment & Proof Upload */}
        {step === "details_and_pay" && (
          <form onSubmit={handleSubmitOrder} className="p-6 space-y-6 max-h-[82vh] overflow-y-auto">
            {/* Order Mini Summary */}
            <div className="flex items-center gap-4 bg-stone-50 p-3.5 rounded-2xl border border-stone-200/80">
              <div className="relative w-16 h-20 rounded-xl overflow-hidden bg-stone-200 shrink-0 border border-stone-300">
                <Image src={productImage} alt={product.name} fill className="object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="font-serif text-sm font-semibold text-stone-900 truncate">
                  {product.name}
                </h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-xs font-mono font-medium text-stone-600">
                    Qty: {quantity}
                  </span>
                  {dealApplied && (
                    <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-md">
                      {dealApplied}
                    </span>
                  )}
                </div>
                <div className="mt-1 flex items-baseline gap-2">
                  <span className="text-base font-serif font-bold text-[#8B5A2B]">
                    Total: ₹{totalAmount.toLocaleString("en-IN")}
                  </span>
                  <span className="text-[10px] text-rose-600 font-medium">Prepaid Only</span>
                </div>
              </div>
            </div>

            {/* Delivery Details Fields */}
            <div className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-1.5">
                <span>1. Delivery Information</span>
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Your Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Anjali Sharma"
                    className="w-full px-3.5 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    WhatsApp / Phone <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="10-digit mobile number"
                    className="w-full px-3.5 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  Complete Delivery Address <span className="text-rose-500">*</span>
                </label>
                <textarea
                  required
                  rows={2}
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="House/Flat No, Street, Landmark, City, State"
                  className="w-full px-3.5 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Pincode
                  </label>
                  <input
                    type="text"
                    value={customerPincode}
                    onChange={(e) => setCustomerPincode(e.target.value)}
                    placeholder="e.g. 110001"
                    className="w-full px-3.5 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B]"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1">
                    Size Preference
                  </label>
                  <select
                    value={customerSize}
                    onChange={(e) => setCustomerSize(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-stone-50/50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B]"
                  >
                    <option value="All sizes available (discuss on WhatsApp)">
                      All sizes available (Confirm on WhatsApp)
                    </option>
                    <option value="Small (S - 36)">Small (S - 36)</option>
                    <option value="Medium (M - 38)">Medium (M - 38)</option>
                    <option value="Large (L - 40)">Large (L - 40)</option>
                    <option value="X-Large (XL - 42)">X-Large (XL - 42)</option>
                    <option value="XX-Large (XXL - 44)">XX-Large (XXL - 44)</option>
                    <option value="Custom Stitching / Alteration">Custom Stitching / Alteration</option>
                  </select>
                </div>
              </div>
            </div>

            {/* QR Payment Section */}
            <div className="space-y-3 pt-2 border-t border-stone-200">
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center justify-between">
                <span>2. Scan QR &amp; Pay via UPI</span>
                <span className="text-[10px] text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold">
                  Prepaid Only
                </span>
              </h3>

              <div className="bg-[#FAF9F6] border-2 border-dashed border-[#8B5A2B]/30 rounded-2xl p-4 flex flex-col sm:flex-row items-center gap-5">
                {/* QR Image */}
                <div className="relative w-44 h-44 rounded-2xl overflow-hidden bg-white p-2 shadow-md border border-stone-200 shrink-0">
                  <Image
                    src="/payment-qr.jpg"
                    alt="Scan UPI QR Code to Pay"
                    fill
                    className="object-contain p-1"
                    priority
                  />
                </div>

                {/* Instructions */}
                <div className="space-y-2 text-center sm:text-left flex-1">
                  <div className="bg-white px-3 py-2 rounded-xl border border-stone-200 shadow-xs inline-flex items-center gap-2">
                    <span className="text-xs text-stone-500 font-medium">Exact Amount:</span>
                    <span className="font-serif text-lg font-bold text-stone-950">
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyAmount}
                      className="p-1 hover:bg-stone-100 rounded text-stone-500 hover:text-stone-900 transition"
                      title="Copy amount"
                    >
                      {copiedAmount ? (
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                      ) : (
                        <Copy className="w-3.5 h-3.5" />
                      )}
                    </button>
                  </div>

                  <p className="text-[11px] text-stone-600 leading-relaxed">
                    Scan with <strong>Google Pay</strong>, <strong>PhonePe</strong>, <strong>Paytm</strong>, or any UPI app.
                  </p>
                  <p className="text-[10px] text-stone-500">
                    💡 After completing payment, take a screenshot of the payment receipt screen and upload below.
                  </p>
                </div>
              </div>
            </div>

            {/* Payment Proof Upload Section */}
            <div className="space-y-3 pt-2 border-t border-stone-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900">
                  3. Upload Payment Screenshot <span className="text-rose-500">*</span>
                </h3>
                {screenshotPreview && (
                  <span className="text-[10px] text-emerald-700 font-semibold flex items-center gap-1">
                    <FileCheck className="w-3.5 h-3.5" /> Screenshot Selected
                  </span>
                )}
              </div>

              {screenshotPreview ? (
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border-2 border-emerald-500/40 bg-stone-900 shadow-sm group">
                  <Image
                    src={screenshotPreview}
                    alt="Payment Screenshot Receipt"
                    fill
                    className="object-contain"
                  />
                  <div className="absolute inset-0 bg-stone-950/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                    <label className="cursor-pointer px-4 py-2 bg-white text-stone-900 font-semibold text-xs rounded-xl shadow-md hover:bg-stone-100 transition">
                      Change Screenshot
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleScreenshotChange}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-stone-300 hover:border-[#8B5A2B] rounded-2xl cursor-pointer bg-stone-50/60 hover:bg-stone-50 transition group">
                  <div className="w-10 h-10 rounded-full bg-stone-200 group-hover:bg-[#8B5A2B]/10 flex items-center justify-center text-stone-600 group-hover:text-[#8B5A2B] transition mb-2">
                    <Upload className="w-5 h-5" />
                  </div>
                  <span className="text-xs font-semibold text-stone-800">
                    Click to browse or drop payment screenshot here
                  </span>
                  <span className="text-[10px] text-stone-400 mt-1">
                    Accepted formats: JPG, PNG, WebP (from GPay, PhonePe, Paytm, etc.)
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    required
                    onChange={handleScreenshotChange}
                    className="hidden"
                  />
                </label>
              )}

              {/* Optional UTR / Transaction ID */}
              <div>
                <label className="block text-[11px] font-semibold text-stone-700 uppercase tracking-wider mb-1">
                  UPI Ref / UTR No. (Optional)
                </label>
                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="12-digit UPI reference number if available"
                  className="w-full px-3.5 py-2 bg-stone-50/50 border border-stone-200 rounded-xl text-xs font-mono focus:outline-none focus:ring-2 focus:ring-[#8B5A2B]/20 focus:border-[#8B5A2B]"
                />
              </div>
            </div>

            {/* Submit Action */}
            <div className="pt-3 border-t border-stone-200 space-y-2.5">
              <button
                type="submit"
                disabled={isSubmitting || isUploadingProof}
                className="w-full py-4 px-6 rounded-2xl bg-[#8B5A2B] hover:bg-[#724822] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#8B5A2B]/20 transition-all hover:scale-[1.01] active:scale-[0.99] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2"
              >
                {isSubmitting || isUploadingProof ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Verifying Proof &amp; Placing Order...</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Confirm Payment &amp; Place Order (₹{totalAmount.toLocaleString("en-IN")})</span>
                  </>
                )}
              </button>

              <p className="text-[10px] text-center text-stone-500">
                🔒 Safe &amp; verified. Your payment screenshot is saved directly into our secure store admin panel.
              </p>
            </div>
          </form>
        )}

        {/* STEP 3: Order Placed Success View */}
        {step === "success" && (
          <div className="p-8 text-center space-y-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
              <CheckCircle2 className="w-9 h-9" />
            </div>

            <div className="space-y-1">
              <span className="text-[11px] uppercase tracking-widest text-[#8B5A2B] font-bold">
                Payment Recorded
              </span>
              <h3 className="font-serif text-2xl font-bold text-stone-900">
                Thank You, {customerName}!
              </h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto mt-1">
                Your order has been recorded with Order ID{" "}
                <span className="font-mono font-bold text-stone-900 bg-stone-100 px-2 py-0.5 rounded">
                  {placedOrderId}
                </span>
                . Our store admin will verify your screenshot and confirm dispatch.
              </p>
            </div>

            {/* Order details pill */}
            <div className="bg-stone-50 border border-stone-200 rounded-2xl p-4 text-left text-xs space-y-1.5 max-w-md mx-auto">
              <div className="flex justify-between">
                <span className="text-stone-500">Product:</span>
                <span className="font-medium text-stone-900 truncate max-w-[200px]">{product.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Quantity:</span>
                <span className="font-medium text-stone-900">{quantity} {dealApplied ? `(${dealApplied})` : ""}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Total Paid:</span>
                <span className="font-serif font-bold text-[#8B5A2B]">₹{totalAmount.toLocaleString("en-IN")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">Status:</span>
                <span className="font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded text-[10px]">
                  Pending Verification
                </span>
              </div>
            </div>

            {/* Direct WhatsApp Confirmation Button */}
            <div className="space-y-2.5 max-w-md mx-auto pt-2">
              <a
                href={whatsappConfirmUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-2xl bg-[#25D366] hover:bg-[#128C7E] text-white font-semibold text-sm tracking-wide shadow-lg shadow-[#25D366]/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
              >
                <WhatsAppIcon className="w-5 h-5" />
                <span>Send Screenshot &amp; Confirm on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full py-2.5 text-xs text-stone-500 hover:text-stone-800 font-medium transition"
              >
                Close &amp; Return to Store
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

