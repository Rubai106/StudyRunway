import ChatWorkspace from "@/components/chat/ChatWorkspace";
import { GoogleSignIn } from "@/components/auth/GoogleSignIn";
import { auth } from "@/auth";
import { getGoogleAuthConfiguration, isGuestDemoEnabled } from "@/lib/auth/config";
import { cookies } from "next/headers";
import { createHash } from "node:crypto";

export const dynamic = "force-dynamic";

export default async function Home() {
  const configuration = getGoogleAuthConfiguration();
  if (isGuestDemoEnabled() && !configuration.configured) {
    const guest = (await cookies()).get("sr-guest")?.value ?? "anonymous";
    const storageScope = createHash("sha256").update(`guest:${guest}`).digest("hex").slice(0, 32);
    return (
      <>
        <p role="note" style={{ padding: "8px 16px", fontSize: 13, textAlign: "center" }}>
          Guest demo — no sign-in. Figures you enter stay in this browser; sample
          data is labelled as sample. This is not financial advice and no real
          payment is sent.
        </p>
        <ChatWorkspace storageScope={storageScope} />
      </>
    );
  }
  if (!configuration.configured) {
    return <GoogleSignIn configured={false} missing={configuration.missing} />;
  }

  const session = await auth();
  if (!session?.user) return <GoogleSignIn configured />;

  const storageScope = createHash("sha256")
    .update(session.user.id)
    .digest("hex")
    .slice(0, 32);
  return <ChatWorkspace storageScope={storageScope} />;
}
