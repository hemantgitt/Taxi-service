import { PhoneFrame } from "@/components/rider/phone-frame";

export default function RiderLayout({ children }: { children: React.ReactNode }) {
  return <PhoneFrame>{children}</PhoneFrame>;
}
