import type { NextConfig } from "next";

const config: NextConfig = {
  outputFileTracingIncludes: { "/voucher": ["./voucher.enc"] },
};

export default config;
