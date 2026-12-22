import { GUEST_COOKIE } from "@/lib/guest/constants";

export function enterGuestMode(): void {
  document.cookie = `${GUEST_COOKIE}=1; Path=/; Max-Age=31536000; SameSite=Lax`;
}

export function clearGuestMode(): void {
  document.cookie = `${GUEST_COOKIE}=; Path=/; Max-Age=0; SameSite=Lax`;
}
