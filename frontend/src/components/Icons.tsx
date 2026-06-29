import React from "react";
import BlueBannerSvg from "./svg/dashboard/Banner/bluebanner.svg?react";
import OrangeBannerSvg from "./svg/dashboard/Banner/orangebanner.svg?react";
import BubbleIconB from "./svg/dashboard/categories/bubble-B.svg?react";
import BubbleIconP from "./svg/dashboard/categories/bubble-P.svg?react";
import BubbleIconO from "./svg/dashboard/categories/bubble-O.svg?react";
import BubbleIconY from "./svg/dashboard/categories/bubble-Y.svg?react";

import HeartGBWhite from "./svg/dashboard/GreenBG/heart.svg?react";
import MarkerPin from "./svg/dashboard/GreenBG/marker-pin.svg?react";
import MarkerPinGrey from "./svg/Ico/pin-grey.svg?react";
import MarkerPinGreen from "./svg/Track/marker-pin-green.svg?react";

import BubbleQuickBlue from "./svg/dashboard/Quick/Consult-Blue.svg?react";
import BubbleQuickRed from "./svg/dashboard/Quick/Emergency-Red.svg?react";
import BubbleQuickOrange from "./svg/dashboard/Quick/Pres.svg?react";


import EmergencyIcon from "./svg/dashboard/Quick/contact.png";
import DoctorIcon from "./svg/dashboard/Quick/doc.png";
import PrescriptionIcon from "./svg/dashboard/Quick/pres.png";

/* ═══════════════════════════════════════
   1. CATEGORY ICONS
   ═══════════════════════════════════════ */

export function ThermometerIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="22" y="6" width="8" height="28" rx="4" fill="white" stroke="#E5B5B5" strokeWidth="1.2" />
      <rect x="24.5" y="17" width="3" height="18" rx="1.5" fill="#EF4444" />
      <line x1="30" y1="14" x2="33" y2="14" stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="30" y1="18" x2="32" y2="18" stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="30" y1="22" x2="33" y2="22" stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="30" y1="26" x2="32" y2="26" stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="30" y1="30" x2="33" y2="30" stroke="#D1D5DB" strokeWidth="1.2" strokeLinecap="round" />
      <circle cx="26" cy="39" r="7" fill="white" stroke="#E5B5B5" strokeWidth="1.2" />
      <circle cx="26" cy="39" r="5" fill="#EF4444" />
      <rect x="23" y="32" width="6" height="7" fill="white" />
      <rect x="24.5" y="32" width="3" height="7" fill="#EF4444" />
    </svg>
  );
}

export function GlucoseIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="11" y="8" width="30" height="36" rx="6" fill="#374151" />
      <rect x="15" y="13" width="22" height="14" rx="3" fill="#1F2937" />
      <rect x="16" y="14" width="20" height="12" rx="2.5" fill="#D1FAE5" />
      <rect x="16" y="14" width="20" height="3.5" rx="2" fill="#F59E0B" />
      <text x="26" y="26.5" textAnchor="middle" fontSize="7" fontWeight="bold" fill="#065F46" fontFamily="monospace">105</text>
      <text x="26" y="29.5" textAnchor="middle" fontSize="3.5" fill="#6EE7B7" fontFamily="sans-serif">mg/dL</text>
      <circle cx="18" cy="36" r="3" fill="#4B5563" />
      <circle cx="26" cy="36" r="3" fill="#6B7280" />
      <circle cx="34" cy="36" r="3" fill="#4B5563" />
      <rect x="11" y="20" width="3" height="8" rx="1.5" fill="#F97316" />
      <circle cx="38" cy="16" r="2" fill="#EF4444" />
    </svg>
  );
}

export function HeartCheckIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M26 42s-17-10-17-22a10 10 0 0 1 17-7.3A10 10 0 0 1 43 20c0 12-17 22-17 22z" fill="#FB7185" />
      <ellipse cx="19" cy="18" rx="3" ry="5" fill="white" fillOpacity="0.3" transform="rotate(-20 19 18)" />
      <circle cx="37" cy="37" r="9" fill="white" />
      <circle cx="37" cy="37" r="8" fill="#22C55E" />
      <path d="M32.5 37l3.5 3.5 5-6" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function VitaminIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="14" cy="16" rx="4.5" ry="7" fill="#4ADE80" transform="rotate(-40 14 16)" />
      <ellipse cx="14" cy="16" rx="2.5" ry="5.5" fill="#86EFAC" transform="rotate(-40 14 16)" />
      <ellipse cx="38" cy="14" rx="4" ry="6.5" fill="#4ADE80" transform="rotate(35 38 14)" />
      <path d="M26 6v3M24.5 7.5l2 2M27.5 7.5l-2 2" stroke="#FCD34D" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M44 26v3M42.5 27.5l2 2M45.5 27.5l-2 2" stroke="#FCD34D" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="11" y="23" width="30" height="14" rx="7" fill="white" stroke="#E5E7EB" strokeWidth="0.5" />
      <path d="M11 30a7 7 0 0 1 7-7h8v14h-8a7 7 0 0 1-7-7z" fill="#F87171" />
      <path d="M41 30a7 7 0 0 1-7 7h-8V23h8a7 7 0 0 1 7 7z" fill="white" />
      <line x1="26" y1="23" x2="26" y2="37" stroke="#E5E7EB" strokeWidth="1" />
      <ellipse cx="19" cy="27" rx="3.5" ry="1.5" fill="white" fillOpacity="0.4" />
    </svg>
  );
}

export function MedicinePillIcon() {
  return (
    <svg width="52" height="52" viewBox="0 0 52 52" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="26" cy="26" r="24" fill="#ECFDF5" />
      <rect x="11" y="20" width="30" height="12" rx="6" fill="white" stroke="#A7F3D0" strokeWidth="1.4" />
      <path d="M11 26a6 6 0 0 1 6-6h9v12h-9a6 6 0 0 1-6-6z" fill="#34D399" />
      <line x1="26" y1="20" x2="26" y2="32" stroke="#A7F3D0" strokeWidth="1.2" />
      <circle cx="34" cy="23.5" r="1" fill="#D1FAE5" />
      <circle cx="37" cy="26" r="1" fill="#D1FAE5" />
      <circle cx="34" cy="28.5" r="1" fill="#D1FAE5" />
    </svg>
  );
}

/* ═══════════════════════════════════════
   2. QUICK ACTION ILLUSTRATIONS
   ═══════════════════════════════════════ */

export function UploadIllus() {
  return (
    <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M8 9v3M6.5 10.5l2 2M9.5 10.5l-2 2" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M49 8v3M47.5 9.5l2 2M50.5 9.5l-2 2" stroke="#F59E0B" strokeWidth="1.2" strokeLinecap="round" />
      <rect x="13" y="14" width="26" height="32" rx="4" fill="#F59E0B" />
      <rect x="13" y="14" width="26" height="32" rx="4" fill="#FDE68A" />
      <rect x="15" y="14" width="22" height="30" rx="3" fill="#FEF3C7" />
      <rect x="21" y="10" width="10" height="6" rx="2" fill="#F59E0B" />
      <rect x="23" y="10" width="6" height="4" rx="1.5" fill="#D97706" />
      <rect x="18" y="22" width="16" height="2" rx="1" fill="#D97706" fillOpacity="0.5" />
      <rect x="18" y="27" width="14" height="2" rx="1" fill="#D97706" fillOpacity="0.4" />
      <rect x="18" y="32" width="10" height="2" rx="1" fill="#D97706" fillOpacity="0.3" />
      <circle cx="37" cy="41" r="11" fill="white" />
      <circle cx="37" cy="41" r="9.5" fill="#60A5FA" />
      <path d="M37 36v9" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M33 39l4-4 4 4" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PharmacistIllus() {
  return (
    <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 52c0-9 7.6-16 17-16s17 7 17 16H12z" fill="white" />
      <path d="M24 36l5 10 5-10" fill="#DBEAFE" />
      <path d="M29 37v9" stroke="#BFDBFE" strokeWidth="2" strokeLinecap="round" />
      <path d="M20 40c0 4 3 6 6 6s6-2 6-6" stroke="#60A5FA" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="20" cy="40" r="2" fill="#93C5FD" />
      <ellipse cx="15" cy="44" rx="4" ry="2.5" fill="white" />
      <ellipse cx="43" cy="44" rx="4" ry="2.5" fill="white" />
      <rect x="25" y="30" width="8" height="7" rx="2" fill="#FDE68A" />
      <circle cx="29" cy="24" r="10" fill="#FDE68A" />
      <path d="M19 22c0-5.5 4.5-10 10-10s10 4.5 10 10" fill="#92400E" />
      <rect x="19" y="20" width="2.5" height="5" rx="1.2" fill="#92400E" />
      <rect x="36.5" y="20" width="2.5" height="5" rx="1.2" fill="#92400E" />
      <circle cx="25" cy="24" r="1.4" fill="#1F2937" />
      <circle cx="33" cy="24" r="1.4" fill="#1F2937" />
      <circle cx="25.6" cy="23.4" r="0.5" fill="white" />
      <circle cx="33.6" cy="23.4" r="0.5" fill="white" />
      <path d="M23 21.5c0.8-0.8 2-0.8 3 0" stroke="#92400E" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path d="M31 21.5c0.8-0.8 2-0.8 3 0" stroke="#92400E" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path d="M25.5 28c0.8 1.5 2.5 2 3.5 1.5s2-1.5 2-1.5" stroke="#D97706" strokeWidth="1" strokeLinecap="round" fill="none" />
      <path d="M28 26c0.3 0.5 0.7 0.5 1 0" stroke="#D97706" strokeWidth="0.8" strokeLinecap="round" fill="none" />
      <path d="M20 36l9-4 9 4" stroke="#DBEAFE" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <rect x="33" y="40" width="6" height="5" rx="1" fill="#BFDBFE" />
    </svg>
  );
}

export function EmergencyIllus() {
  return (
    <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="29" cy="52" rx="12" ry="3" fill="#EF4444" fillOpacity="0.2" />
      <rect x="14" y="8" width="30" height="44" rx="6" fill="#EF4444" />
      <rect x="14" y="8" width="5" height="44" rx="6" fill="white" fillOpacity="0.15" />
      <rect x="23" y="12" width="12" height="2.5" rx="1.25" fill="#DC2626" />
      <circle cx="37" cy="13.2" r="1.5" fill="#DC2626" />
      <rect x="17" y="18" width="24" height="28" rx="2" fill="#DC2626" fillOpacity="0.5" />
      <rect x="25" y="26" width="8" height="2.5" rx="1.25" fill="white" />
      <rect x="27.75" y="23.5" width="2.5" height="8" rx="1.25" fill="white" />
      <circle cx="29" cy="48" r="2.5" fill="#DC2626" />
      <circle cx="29" cy="48" r="1.5" fill="#EF4444" />
      <rect x="44" y="20" width="2" height="7" rx="1" fill="#DC2626" />
      <rect x="44" y="30" width="2" height="5" rx="1" fill="#DC2626" />
      <rect x="12" y="18" width="2" height="6" rx="1" fill="#DC2626" />
      <rect x="12" y="26" width="2" height="6" rx="1" fill="#DC2626" />
    </svg>
  );
}

/* ═══════════════════════════════════════
   3. PRODUCT BOX ILLUSTRATIONS
   ═══════════════════════════════════════ */

export function AdolBox() {
  return (
    <svg width="90" height="100" viewBox="0 0 90 100" fill="none">
      <rect x="5" y="5" width="80" height="90" rx="6" fill="#1A3A8F" />
      <rect x="5" y="5" width="80" height="30" rx="6" fill="#1E4DB7" />
      <rect x="5" y="30" width="80" height="5" fill="#0F2775" />
      <text x="45" y="28" textAnchor="middle" fontSize="18" fontWeight="900" fill="white" fontFamily="serif" fontStyle="italic">adol</text>
      <text x="45" y="42" textAnchor="middle" fontSize="7" fill="#93C5FD" fontFamily="sans-serif">CAPLETS</text>
      <rect x="15" y="50" width="60" height="30" rx="3" fill="#1E40AF" fillOpacity="0.4" />
      <text x="45" y="68" textAnchor="middle" fontSize="7.5" fill="#BFDBFE" fontFamily="sans-serif">Paracetamol 500mg</text>
      <text x="45" y="80" textAnchor="middle" fontSize="8" fontWeight="bold" fill="white" fontFamily="sans-serif">24 Caplets</text>
      <rect x="60" y="8" width="20" height="20" rx="2" fill="#E2E8F0" />
      <text x="70" y="22" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#1A3A8F" fontFamily="sans-serif">24</text>
    </svg>
  );
}

export function SolpadeineBox() {
  return (
    <svg width="90" height="100" viewBox="0 0 90 100" fill="none">
      <rect x="5" y="5" width="80" height="90" rx="6" fill="#DC2626" />
      <rect x="5" y="5" width="80" height="25" rx="6" fill="#B91C1C" />
      <text x="45" y="22" textAnchor="middle" fontSize="11" fontWeight="900" fill="white" fontFamily="serif">Solpadeine</text>
      <text x="45" y="33" textAnchor="middle" fontSize="7" fill="#FCA5A5" fontFamily="sans-serif" letterSpacing="2">CAPSULES</text>
      <path d="M25 75 C25 55 35 50 40 45 C38 55 45 52 45 45 C50 55 55 50 60 42 C62 55 55 65 65 75 Z" fill="#F97316" />
      <path d="M30 75 C30 60 38 56 42 52 C40 60 46 57 47 52 C51 60 55 57 58 50 C59 60 55 68 62 75 Z" fill="#FCD34D" />
      <text x="45" y="92" textAnchor="middle" fontSize="8" fill="white" fontFamily="sans-serif">Soluble 20 tablets</text>
      <rect x="62" y="8" width="18" height="18" rx="2" fill="white" fillOpacity="0.2" />
      <text x="71" y="21" textAnchor="middle" fontSize="10" fontWeight="bold" fill="white" fontFamily="sans-serif">20</text>
    </svg>
  );
}

export function DrKidsBox() {
  return (
    <svg width="90" height="100" viewBox="0 0 90 100" fill="none">
      <rect x="5" y="5" width="80" height="90" rx="6" fill="white" stroke="#E5E7EB" strokeWidth="1" />
      <rect x="5" y="5" width="80" height="28" rx="6" fill="#1D4ED8" />
      <rect x="5" y="26" width="80" height="5" fill="#1D4ED8" />
      <text x="45" y="15" textAnchor="middle" fontSize="8" fontWeight="bold" fill="white" fontFamily="sans-serif">Dr·Kids</text>
      <text x="45" y="26" textAnchor="middle" fontSize="7" fill="#BFDBFE" fontFamily="sans-serif">Recommended &amp; Travel Approved</text>
      <text x="45" y="55" textAnchor="middle" fontSize="14" fontWeight="900" fill="#1D4ED8" fontFamily="sans-serif">Pain+</text>
      <text x="45" y="70" textAnchor="middle" fontSize="14" fontWeight="900" fill="#DC2626" fontFamily="sans-serif">Fever</text>
      <circle cx="20" cy="80" r="12" fill="#DC2626" fillOpacity="0.15" />
      <text x="20" y="84" textAnchor="middle" fontSize="9" fontWeight="bold" fill="#DC2626" fontFamily="sans-serif">20</text>
      <text x="58" y="88" textAnchor="middle" fontSize="7" fill="#6B7280" fontFamily="sans-serif">24 Tablets</text>
    </svg>
  );
}

export function TylenolBox() {
  return (
    <svg width="90" height="100" viewBox="0 0 90 100" fill="none">
      <rect x="5" y="5" width="80" height="90" rx="6" fill="#DC2626" />
      <rect x="5" y="5" width="80" height="32" rx="6" fill="white" />
      <rect x="5" y="30" width="80" height="5" fill="#DC2626" />
      <text x="45" y="22" textAnchor="middle" fontSize="13" fontWeight="900" fill="#DC2626" fontFamily="sans-serif" letterSpacing="1">TYLENOL</text>
      <text x="45" y="43" textAnchor="middle" fontSize="11" fontWeight="900" fill="white" fontFamily="sans-serif">Pain+</text>
      <text x="45" y="57" textAnchor="middle" fontSize="11" fontWeight="900" fill="white" fontFamily="sans-serif">Fever</text>
      <circle cx="62" cy="75" r="10" fill="#FB7185" />
      <circle cx="70" cy="68" r="8" fill="#F43F5E" />
      <path d="M66 65 C66 58 58 54 58 54" stroke="#16A34A" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <text x="30" y="85" textAnchor="middle" fontSize="7" fill="#FCA5A5" fontFamily="sans-serif">Cherry</text>
      <text x="45" y="95" textAnchor="middle" fontSize="7" fill="#FCA5A5" fontFamily="sans-serif">Soluble 20 tablets</text>
    </svg>
  );
}

export function AmoxilImg() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect width="56" height="56" rx="8" fill="#EBF3FF" />
      <rect x="8" y="10" width="40" height="36" rx="4" fill="#1A3A8F" />
      <rect x="8" y="10" width="40" height="14" rx="4" fill="#1E4DB7" />
      <text x="28" y="22" textAnchor="middle" fontSize="8" fontWeight="900" fill="white" fontFamily="serif" fontStyle="italic">amoxil</text>
      <text x="28" y="34" textAnchor="middle" fontSize="6" fill="#A0C4FF" fontFamily="sans-serif">500mg</text>
      <text x="28" y="42" textAnchor="middle" fontSize="5" fill="#7BA8E8" fontFamily="sans-serif">20 tablets</text>
    </svg>
  );
}

export function PanadolImg() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect width="56" height="56" rx="8" fill="#F0F0F0" />
      <rect x="8" y="8" width="40" height="40" rx="4" fill="#E8E8E8" />
      <rect x="8" y="8" width="40" height="16" rx="4" fill="#D32F2F" />
      <text x="28" y="20" textAnchor="middle" fontSize="8" fontWeight="900" fill="white" fontFamily="sans-serif">PANADOL</text>
      <text x="28" y="33" textAnchor="middle" fontSize="6" fill="#555" fontFamily="sans-serif">Extra</text>
      <text x="28" y="43" textAnchor="middle" fontSize="5" fill="#888" fontFamily="sans-serif">Soluble tabs</text>
    </svg>
  );
}

export function SolpadineImg() {
  return (
    <svg width="56" height="56" viewBox="0 0 56 56" fill="none">
      <rect width="56" height="56" rx="8" fill="#FFF0F0" />
      <rect x="6" y="6" width="44" height="44" rx="5" fill="#C62828" />
      <text x="28" y="24" textAnchor="middle" fontSize="7" fontWeight="900" fill="white" fontFamily="serif" fontStyle="italic">Solpadeine</text>
      <path d="M14 28 Q28 22 42 28 Q28 34 14 28Z" fill="#FF8A80" opacity="0.6" />
      <text x="28" y="40" textAnchor="middle" fontSize="5" fill="#FFCDD2" fontFamily="sans-serif">500mg • 20 tabs</text>
    </svg>
  );
}

/* ═══════════════════════════════════════
   4. PAYMENT METHOD CARDS
   ═══════════════════════════════════════ */

export function VisaIcon() {
  return (
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
      <rect width="44" height="28" rx="4" fill="#1A1F71" />
      <text x="22" y="19" textAnchor="middle" fill="white" fontSize="13" fontWeight="bold" fontFamily="Arial, sans-serif" letterSpacing="1">VISA</text>
    </svg>
  );
}

export function MastercardIcon() {
  return (
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
      <rect width="44" height="28" rx="4" fill="white" />
      <circle cx="16" cy="14" r="9" fill="#EB001B" />
      <circle cx="28" cy="14" r="9" fill="#F79E1B" />
      <path d="M22 7.5a9 9 0 0 1 0 13A9 9 0 0 1 22 7.5z" fill="#FF5F00" />
    </svg>
  );
}

export function ApplePayIcon() {
  return (
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
      <rect width="44" height="28" rx="4" fill="black" />
      <g transform="translate(8, 4)">
        <path d="M14 4.5c.8-1 1.3-2.4 1.1-3.8-1.2.1-2.6.8-3.5 1.8-.7.9-1.4 2.3-1.1 3.6 1.3.1 2.6-.6 3.5-1.6z" fill="white"/>
        <path d="M15 6.4c-1.9-.1-3.5 1.1-4.4 1.1-.9 0-2.3-1-3.8-1-2 0-3.8 1.1-4.8 2.9-2 3.5-.5 8.7 1.4 11.6 1 1.4 2.1 2.9 3.6 2.8 1.4-.1 1.9-.9 3.6-.9s2.2.9 3.7.8c1.5 0 2.5-1.4 3.4-2.8.7-1 1.3-2.1 1.6-3.2-4.1-1.6-4.8-7.7-.3-9.3z" fill="white"/>
      </g>
      <text x="30" y="18" textAnchor="middle" fill="white" fontSize="8" fontFamily="Arial, sans-serif" fontWeight="600">Pay</text>
    </svg>
  );
}

export function StripeIcon() {
  return (
    <svg width="44" height="28" viewBox="0 0 44 28" fill="none">
      <rect width="44" height="28" rx="4" fill="#635BFF" />
      <text x="22" y="19" textAnchor="middle" fill="white" fontSize="11" fontWeight="bold" fontFamily="Arial, sans-serif" letterSpacing="0.5">stripe</text>
    </svg>
  );
}

/* ═══════════════════════════════════════
   5. GENERAL UI ICONS
   ═══════════════════════════════════════ */

export function PinIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M11 2a6.5 6.5 0 0 1 6.5 6.5c0 5-6.5 11.5-6.5 11.5S4.5 13.5 4.5 8.5A6.5 6.5 0 0 1 11 2z"
        fill={`hsl(var(--primary) / 0.12)`} stroke={"hsl(var(--primary))"} strokeWidth="1.4" />
      <path d="M11 7v4M9 9h4" stroke={"hsl(var(--primary))"} strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function HeaderLocationPinIcon() {
  return (
    <svg width="12" height="15" viewBox="0 0 12 15" fill="none">
      <path d="M6 0A5.5 5.5 0 0 0 .5 5.5C.5 9.5 6 15 6 15s5.5-5.5 5.5-9.5A5.5 5.5 0 0 0 6 0z" fill="white" fillOpacity="0.25" />
      <circle cx="6" cy="5.5" r="2" fill="white" />
    </svg>
  );
}

export function ChevronDownIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M3 4l2 2 2-2" stroke="white" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function OutlineHeartIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M8 14s-5.5-3.3-5.5-8a5.5 5.5 0 0 1 11 0C13.5 10.7 8 14 8 14z" stroke="white" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

export function BellIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <path d="M13 11V7A5 5 0 0 0 3 7v4l-1.5 2h13L13 11z" fill="white" fillOpacity="0.2" stroke="white" strokeWidth="1.4" />
      <path d="M6.5 13.5a1.5 1.5 0 0 0 3 0" stroke="white" strokeWidth="1.3" />
    </svg>
  );
}

export function SearchIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <circle cx="7.5" cy="7.5" r="5.5" stroke="#9CA3AF" strokeWidth="1.7" />
      <path d="M12 12l3.5 3.5" stroke="#9CA3AF" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function MicrophoneIcon() {
  return (
    <svg width="18" height="20" viewBox="0 0 18 20" fill="none">
      <rect x="5" y="0.5" width="8" height="12" rx="4" fill={"hsl(var(--primary))"} fillOpacity="0.2" stroke={"hsl(var(--primary))"} strokeWidth="1.4" />
      <path d="M2 9c0 4 3.1 7 7 7s7-3 7-7" stroke={"hsl(var(--primary))"} strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <line x1="9" y1="16" x2="9" y2="19.5" stroke={"hsl(var(--primary))"} strokeWidth="1.5" strokeLinecap="round" />
      <line x1="6" y1="19.5" x2="12" y2="19.5" stroke={"hsl(var(--primary))"} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function SolidPinIcon() {
  return (
    <svg width="11" height="13" viewBox="0 0 11 13" fill={"hsl(var(--primary))"}>
      <path d="M5.5 0A5 5 0 0 0 .5 5c0 3.7 5 8 5 8s5-4.3 5-8A5 5 0 0 0 5.5 0z" />
      <circle cx="5.5" cy="5" r="2" fill="white" />
    </svg>
  );
}

export function RatingStarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="#FBBF24">
      <path d="M6 1l1.4 2.8 3.1.5-2.25 2.2.53 3.1L6 8.1 3.22 9.6l.53-3.1L1.5 4.3l3.1-.5L6 1z" />
    </svg>
  );
}

export function MiniClockIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <circle cx="5" cy="5" r="4" stroke="#9CA3AF" strokeWidth="1" />
      <path d="M5 3v2.5l1.5 1.5" stroke="#9CA3AF" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

export function RedPinIcon() {
  return (
    <svg width="22" height="28" viewBox="0 0 22 28" fill="none">
      <path d="M11 0A11 11 0 0 0 0 11c0 8 11 17 11 17s11-9 11-17A11 11 0 0 0 11 0z" fill="#EF4444" />
      <circle cx="11" cy="11" r="5" fill="white" />
    </svg>
  );
}

export function BackArrowIcon({ stroke = "#111" }: { stroke?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M13 16L7 10l6-6" stroke={stroke} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function MiniSearchIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
      <circle cx="6.5" cy="6.5" r="5" stroke="#9CA3AF" strokeWidth="1.5" />
      <path d="M10.5 10.5l3 3" stroke="#9CA3AF" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function FilterIcon() {
  return (
    <svg width="12" height="11" viewBox="0 0 12 11" fill="none">
      <path d="M1 1h10M3 5.5h6M5 10h2" stroke="#6B7280" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function CloseCrossIcon({ stroke = "hsl(var(--primary))" }: { stroke?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M2 2l6 6M8 2l-6 6" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path
        d="M10 17s-7-4.3-7-9.3A4 4 0 0 1 10 5a4 4 0 0 1 7 2.7C17 12.7 10 17 10 17z"
        fill={filled ? "#EF4444" : "none"}
        stroke={filled ? "#EF4444" : "#D1D5DB"}
        strokeWidth="1.5"
      />
    </svg>
  );
}

export function MiniStarIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="#FBBF24">
      <path d="M5.5 1l1.1 3.4H10L7.2 6.6l1.1 3.4L5.5 8.2 2.7 10l1.1-3.4L1 4.4h3.4z" />
    </svg>
  );
}

export function PlusPlusIcon({ stroke = "white" }: { stroke?: string }) {
  return (
    <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
      <path d="M2.5 6.5h8M6.5 2.5v8" stroke={stroke} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ShareIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M15 7l-5-5-5 5M10 2v11" stroke="#111" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M4 13v4a1 1 0 0 0 1 1h10a1 1 0 0 0 1-1v-4" stroke="#111" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function StarIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill={filled ? "#FBBF24" : "#E5E7EB"}>
      <path d="M7 1l1.5 4.3H13L9.3 7.9l1.5 4.3L7 9.6 3.2 12.2l1.5-4.3L1 5.3h4.5z" />
    </svg>
  );
}

export function WarningCircleIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" className="flex-shrink-0 mt-0.5">
      <circle cx="9" cy="9" r="8" stroke="#F97316" strokeWidth="1.5" />
      <path d="M9 5v5" stroke="#F97316" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="9" cy="13" r="1" fill="#F97316" />
    </svg>
  );
}

export function CartIcon({ stroke = "white", fill = "none" }: { stroke?: string; fill?: string }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill={fill}>
      <path d="M2 2h2l2.2 9.8a2 2 0 0 0 2 1.2h7.2a2 2 0 0 0 1.9-1.4L19 6H5"
        stroke={stroke} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="8.5" cy="17" r="1.5" fill={stroke} />
      <circle cx="15.5" cy="17" r="1.5" fill={stroke} />
    </svg>
  );
}

export function BackArrowNavIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
      <path d="M14 17l-6-6 6-6" stroke="#1C1C1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function BasketIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="4" width="14" height="10" rx="2" fill="white" opacity="0.3" />
      <path d="M4 4V3a4 4 0 0 1 8 0v1" stroke="white" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M8 9v2M7 10h2" stroke="white" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function TinyStarIcon({ fill = "hsl(var(--primary))" }: { fill?: string }) {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill={fill}>
      <path d="M5 0.5l.9 2.6h2.7L6.4 4.7l.9 2.6L5 5.9 2.7 7.3l.9-2.6L1.4 3.1H4.1z" />
    </svg>
  );
}

export function TrashMinusIcon() {
  return (
    <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
      <path d="M2 7h10M4 4l-2 3 2 3M10 4l2 3-2 3" stroke="#9CA3AF" strokeWidth="1.3" strokeLinecap="round" />
      <path d="M3 2h8a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1z" stroke="#9CA3AF" strokeWidth="1.2" />
    </svg>
  );
}

export function RxTrashIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 14 14" fill="none">
      <rect x="1" y="1" width="12" height="12" rx="2" stroke="#9CA3AF" strokeWidth="1.2" />
      <path d="M4.5 5l2 3 2-3" stroke="#9CA3AF" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function RxWarningIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 17 17" fill="none">
      <circle cx="8.5" cy="8.5" r="7.5" stroke="#F97316" strokeWidth="1.5" />
      <path d="M8.5 5.5v4" stroke="#F97316" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="8.5" cy="12" r="0.85" fill="#F97316" />
    </svg>
  );
}

export function ExpressDeliveryIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
      <path d="M10 1.5l1.6 4.7H16L12.3 9l1.6 4.7L10 11l-3.9 2.7L7.7 9 4 6.2h4.4z" fill="#6366F1" />
    </svg>
  );
}

export function LargeBackArrowIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M15 18l-6-6 6-6" stroke="#1C1C1E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function AddressPinIcon({ fill = "hsl(var(--primary))" }: { fill?: string }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" fill={fill}/>
      <circle cx="12" cy="9" r="2.5" fill="white"/>
    </svg>
  );
}

export function SmallPlusIcon() {
  return (
    <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
      <path d="M5 2v6M2 5h6" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  );
}

export function CheckboxCheckIcon() {
  return (
    <svg width="13" height="10" viewBox="0 0 13 10" fill="none">
      <path d="M1.5 5L5 8.5L11.5 1.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  );
}

export function ScooterIllus() {
  return (
    <svg width="130" height="110" viewBox="0 0 130 110" fill="none">
      {/* ground shadow */}
      <ellipse cx="72" cy="103" rx="45" ry="6" fill="#B0D8EC" />

      {/* rear wheel */}
      <circle cx="38" cy="88" r="16" fill="#2563EB" fillOpacity="0.15" stroke="#3B82F6" strokeWidth="2.5" />
      <circle cx="38" cy="88" r="9" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="38" cy="88" r="3" fill="#3B82F6" />

      {/* front wheel */}
      <circle cx="100" cy="88" r="16" fill="#2563EB" fillOpacity="0.15" stroke="#3B82F6" strokeWidth="2.5" />
      <circle cx="100" cy="88" r="9" fill="#BFDBFE" stroke="#3B82F6" strokeWidth="1.5" />
      <circle cx="100" cy="88" r="3" fill="#3B82F6" />

      {/* scooter body */}
      <path d="M34 75c0-6 5-10 10-10h30l14 8v8H34V75z" fill="#60A5FA" />
      <path d="M88 73l14 10h-10l-8-7 4-3z" fill="#3B82F6" />
      {/* footrest */}
      <path d="M34 81h20" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />
      {/* seat */}
      <ellipse cx="72" cy="64" rx="18" ry="5" fill="#2563EB" />
      {/* exhaust */}
      <path d="M36 83l-12 2" stroke="#93C5FD" strokeWidth="2" strokeLinecap="round" />

      {/* handlebar */}
      <path d="M100 73l8-10" stroke="#1D4ED8" strokeWidth="2.5" strokeLinecap="round" />
      <rect x="106" y="60" width="8" height="4" rx="2" fill="#1D4ED8" />

      {/* delivery box on back */}
      <rect x="46" y="50" width="22" height="18" rx="3" fill="#F97316" />
      <rect x="48" y="52" width="18" height="14" rx="2" fill="#FB923C" />
      <path d="M46 59h22" stroke="#EA580C" strokeWidth="1" />
      <path d="M57 50v18" stroke="#EA580C" strokeWidth="1" />
      {/* box lid */}
      <path d="M46 50l4-5h14l4 5H46z" fill="#EA580C" />

      {/* rider body */}
      <ellipse cx="85" cy="56" rx="9" ry="11" fill="#D1FAE5" stroke="#6EE7B7" strokeWidth="1" />
      {/* rider arm */}
      <path d="M93 58l12-5" stroke="#FDE68A" strokeWidth="3" strokeLinecap="round" />

      {/* head */}
      <circle cx="85" cy="36" r="10" fill="#FDE68A" />
      {/* helmet */}
      <path d="M75 34c0-5.5 4.5-10 10-10s10 4.5 10 10v4H75v-4z" fill="#16A34A" />
      <rect x="73" y="37" width="24" height="5" rx="2.5" fill="#15803D" />
      {/* helmet visor */}
      <rect x="77" y="38" width="16" height="3" rx="1.5" fill="#D1FAE5" fillOpacity="0.5" />
      {/* face */}
      <circle cx="82" cy="40" r="1" fill="#92400E" />
      <circle cx="88" cy="40" r="1" fill="#92400E" />
      <path d="M82 43.5c1 1 3 1 4 0" stroke="#92400E" strokeWidth="1" strokeLinecap="round" fill="none" />
    </svg>
  );
}

/* ═══════════════════════════════════════
   6. CUSTOM DYNAMIC NAVIGATION ICONS
   ═══════════════════════════════════════ */

export function HomeNavIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M3 11L12 3l9 8v10a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V11z"
        fill={active ? "hsl(var(--primary))" : "none"} stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M9 22v-7h6v7" stroke={active ? "white" : "#9CA3AF"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function HealthNavIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <polyline points="2,12 6,12 8,6 10,18 13,9 15,14 17,12 22,12"
        stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function OrdersNavIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M6 2L3 7h18l-3-5" stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="2" y="7" width="20" height="13" rx="2"
        fill={active ? "hsl(var(--primary))" : "none"} stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" />
      <path d="M9 11v5M12 11v5M15 11v5"
        stroke={active ? "white" : "#9CA3AF"} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export function CartNavIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M2 2h2l2.6 11.6a2 2 0 0 0 2 1.4h8.4a2 2 0 0 0 1.96-1.6L21 7H6"
        stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9.5" cy="19.5" r="1.5" fill={active ? "hsl(var(--primary))" : "#9CA3AF"} />
      <circle cx="17.5" cy="19.5" r="1.5" fill={active ? "hsl(var(--primary))" : "#9CA3AF"} />
    </svg>
  );
}

export function ProfileNavIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="8" r="4"
        fill={active ? "hsl(var(--primary))" : "none"} stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" />
      <path d="M4 20c0-4.4 3.6-8 8-8s8 3.6 8 8"
        stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function MapNavIcon({ active }: { active: boolean }) {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        fill={active ? "hsl(var(--primary))" : "none"} stroke={active ? "hsl(var(--primary))" : "#9CA3AF"} strokeWidth="1.8" />
      <circle cx="12" cy="9" r="2.5" fill={active ? "white" : "#9CA3AF"} />
    </svg>
  );
}

export function EmergencyNavIcon(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={EmergencyIcon} alt="Emergency" className="w-full h-full object-contain" {...props} />;
}

export function DoctorNavIcon(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={DoctorIcon} alt="Doctor" className="w-full h-full object-contain" {...props} />;
}

export function PrescriptionNavIcon(props: React.ImgHTMLAttributes<HTMLImageElement>) {
  return <img src={PrescriptionIcon} alt="Prescription" className="w-full h-full object-contain" {...props} />;
}

/* ═══════════════════════════════════════
   7. BANNER SVGs
   ═══════════════════════════════════════ */

export function BlueBannerIcon({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <BlueBannerSvg width={width} height={height} className={className} />;
}

export function OrangeBannerIcon({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <OrangeBannerSvg width={width} height={height} className={className} />;
}

export function BubbleIconBlue({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <BubbleIconB width={width} height={height} className={className} />;
}


export function BubbleIconPurple({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <BubbleIconP width={width} height={height} className={className} />;
}


export function BubbleIconOrange({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <BubbleIconO width={width} height={height} className={className} />;
}


export function BubbleIconYellow({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <BubbleIconY width={width} height={height} className={className} />;
}

export function HeartWhite({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <HeartGBWhite width={width} height={height} className={className} />;
}


export function MarkerPinIcon({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <MarkerPin width={width} height={height} className={className} />;
}

export function MarkerPinIconGrey({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
  return <MarkerPinGrey width={width} height={height} className={className} />;
}

// export function MarkerPinIcon({ width, height, className }: { width?: number | string; height?: number | string; className?: string }) {
//   return <MarkerPin width={width} height={height} className={className} />;
// }

export function BubbleQuickBlueIcon(props: React.SVGProps<SVGSVGElement>) {
  return <BubbleQuickBlue {...props} />;
}

export function BubbleQuickRedIcon(props: React.SVGProps<SVGSVGElement>) {
  return <BubbleQuickRed {...props} />;
}
export function BubbleQuickOrangeIcon(props: React.SVGProps<SVGSVGElement>) {
  return <BubbleQuickOrange {...props} />;
}

/* ═══════════════════════════════════════
   8. DYNAMIC ICON (path-based)
   ═══════════════════════════════════════ */

interface DynamicIconProps {
  /** Absolute or relative URL / imported asset path to the icon file (PNG, SVG, JPG, etc.) */
  src: string;
  /** Alt text for accessibility */
  alt?: string;
  /** Width of the icon in pixels (default: 24) */
  width?: number | string;
  /** Height of the icon in pixels (default: 24) */
  height?: number | string;
  /** Additional CSS class names */
  className?: string;
  /** Inline style overrides */
  style?: React.CSSProperties;
}

/**
 * Renders any icon by its file path / URL.
 *
 * Usage:
 *   import { DynamicIcon } from "@/components/Icons";
 *   import myIcon from "./svg/my-icon.svg";          // Vite asset import
 *
 *   <DynamicIcon src={myIcon} width={32} height={32} alt="My icon" />
 *   <DynamicIcon src="/icons/star.png" width={20} alt="Star" />
 */
export function DynamicIcon({
  src,
  alt = "",
  width = 24,
  height = 24,
  className,
  style,
}: DynamicIconProps) {
  return (
    <img
      src={src}
      alt={alt}
      width={width}
      height={height}
      className={className}
      style={{ display: "inline-block", objectFit: "contain", ...style }}
    />
  );
}