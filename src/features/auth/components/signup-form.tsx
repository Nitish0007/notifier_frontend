import { useState } from "react";
import type { FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { SignupPayload } from "@/features/auth/types";

type SignupFormProps = {
  isSubmitting: boolean;
  errorMessage: string;
  onSubmit: (payload: SignupPayload) => void;
  onSwitchToLogin: () => void;
};

export function SignupForm({
  isSubmitting,
  errorMessage,
  onSubmit,
  onSwitchToLogin,
}: SignupFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    onSubmit({
      account: {
        first_name: firstName,
        last_name: lastName,
        email,
        password,
        confirm_password: confirmPassword,
      },
    });
  }

  return (
    <Card className="w-full max-w-md shadow-lg">
      <CardHeader>
        <CardTitle>Create account</CardTitle>
      </CardHeader>
      <CardContent>
        <form className="space-y-4" onSubmit={handleSubmit}>
          <div className="space-y-2">
            <Label htmlFor="signup-first-name">First name</Label>
            <Input
              autoComplete="name"
              id="signup-first-name"
              placeholder="Alex"
              required
              value={firstName}
              onChange={(event) => setFirstName(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-last-name">Last name</Label>
            <Input
              autoComplete="name"
              id="signup-last-name"
              placeholder="Doe"
              required
              value={lastName}
              onChange={(event) => setLastName(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-email">Email</Label>
            <Input
              autoComplete="email"
              id="signup-email"
              placeholder="you@company.com"
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-password">Password</Label>
            <Input
              autoComplete="new-password"
              id="signup-password"
              minLength={6}
              required
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="signup-confirm-password">Confirm password</Label>
            <Input
              autoComplete="new-password"
              id="signup-confirm-password"
              minLength={6}
              required
              type="password"
              value={confirmPassword}
              onChange={(event) => setConfirmPassword(event.target.value)}
            />
          </div>

          {errorMessage && <p className="text-destructive text-sm">{errorMessage}</p>}

          <Button className="w-full" disabled={isSubmitting} type="submit">
            {isSubmitting ? "Creating account..." : "Create account"}
          </Button>
        </form>

        <p className="text-muted-foreground mt-4 text-sm">
          Already registered?{" "}
          <button
            className="text-primary font-medium hover:underline"
            type="button"
            onClick={onSwitchToLogin}
          >
            Sign in
          </button>
        </p>
      </CardContent>
    </Card>
  );
}
