"use client";

import { CheckCircle } from "@/components/ui/check-circle";
import { AuthCard } from "@/components/ui/auth-card";
import { describeNext } from "../signinRules";
import { PROMPT_TITLES, withoutIntent, type SignInReason } from "@/lib/guestIntent";
import { BackToProducts } from "./BackToProducts";
import { useSigninFlow, type OAuthError } from "../hooks/useSigninFlow";
import { CodeStep } from "./CodeStep";
import { EmailStep } from "./EmailStep";
import { StartStep } from "./StartStep";
import { StatusStep } from "./StatusStep";

interface SigninFlowProps {
  next: string;
  initialOAuthError: OAuthError | null;
  // Set when a guest came here from an action in the catalog.
  reason: SignInReason | null;
  startOnEmail: boolean;
}

export function SigninFlow(props: SigninFlowProps) {
  const flow = useSigninFlow(props);
  const returnTo = describeNext(props.next);

  return (
    <main aria-label="Prijava" className="relative flex min-h-screen flex-1 items-center justify-center px-4 py-8">
      <AuthCard className="relative">
        {flow.step === "start" && props.reason && <BackToProducts href={withoutIntent(props.next)} />}
        {flow.step === "start" && (
          <StartStep
            reason={props.reason ? `${PROMPT_TITLES[props.reason]}.` : null}
            returnTo={returnTo}
            oauth={flow.oauth}
            oauthError={flow.oauthError}
            onOAuth={flow.startOAuth}
            onEmail={flow.toEmail}
          />
        )}
        {flow.step === "email" && <EmailStep email={flow.email} onBack={flow.toStart} onSubmit={flow.sendCode} />}
        {flow.step === "code" && <CodeStep email={flow.email.email} otp={flow.otp} onBack={flow.toEmail} />}
        {flow.step === "done" && (
          <StatusStep
            icon={<CheckCircle size="lg" />}
            title="Uspešna prijava"
            text={returnTo ? `Vraćamo te na ${returnTo}.` : "Vodimo te na proizvode."}
            status="Preusmeravamo te…"
          />
        )}
      </AuthCard>
    </main>
  );
}
