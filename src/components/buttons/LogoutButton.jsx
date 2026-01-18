"use client";
import { useRouter } from "next/navigation";
import { handleLogout } from "@/actions/server/products";

export default function LogoutButton() {
  const router = useRouter();

  const handleLogoutClick = async () => {
    await handleLogout();
    router.push("/login");
  };

  return (
    <button
      onClick={handleLogoutClick}
      className="btn btn-outline border-green-600 text-green-600 hover:bg-green-600 hover:border-green-600 hover:text-white rounded-full px-8 transition-all"
    >
      Logout
    </button>
  );
}
