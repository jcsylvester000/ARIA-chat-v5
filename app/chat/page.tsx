import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ChatApp } from "@/components/ChatApp";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return <ChatApp userEmail={session.email} />;
}
