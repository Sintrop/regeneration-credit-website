"use client";

import { QRCode } from "react-qrcode-logo";
import { CONTRACTS } from "@/lib/contracts";

export function QrToken() {
  return (
    <QRCode
      value={CONTRACTS.RegenerationCredit}
      size={130}
      logoImage={process.env.NEXT_PUBLIC_RCTOKEN_IMAGE_URL}
      logoWidth={30}
      logoHeight={30}
      logoPadding={1}
      logoPaddingStyle="circle"
      qrStyle="dots"
    />
  );
}
