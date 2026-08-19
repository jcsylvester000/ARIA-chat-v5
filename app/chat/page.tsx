import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { ChatExperience } from "@/components/ChatExperience";

export const dynamic = "force-dynamic";

export default async function ChatPage() {
  const session = await getSession();
  if (!session) redirect("/login");

  return <ChatExperience userEmail={session.email} />;
}
