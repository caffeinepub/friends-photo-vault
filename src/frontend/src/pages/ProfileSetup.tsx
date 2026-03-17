import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { CheckCircle2, Loader2, UserCircle } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import {
  useRequestApproval,
  useSaveCallerUserProfile,
} from "../hooks/useQueries";

interface ProfileSetupProps {
  onComplete: () => void;
}

export default function ProfileSetup({ onComplete }: ProfileSetupProps) {
  const [name, setName] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const saveProfile = useSaveCallerUserProfile();
  const requestApproval = useRequestApproval();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    try {
      await saveProfile.mutateAsync({ name: name.trim() });
      await requestApproval.mutateAsync();
      setSubmitted(true);
    } catch {
      toast.error("Failed to submit request. Please try again.");
    }
  };

  const isPending = saveProfile.isPending || requestApproval.isPending;

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-md"
      >
        {submitted ? (
          <Card
            className="border-border shadow-feature text-center"
            data-ocid="profile.success_state"
          >
            <CardContent className="pt-10 pb-8">
              <CheckCircle2 className="h-14 w-14 text-primary mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Request Submitted!
              </h2>
              <p className="text-muted-foreground mb-6">
                Your join request has been sent to the admin. You'll have access
                once they approve you.
              </p>
              <Button
                onClick={onComplete}
                variant="outline"
                className="rounded-xl"
              >
                Back to Home
              </Button>
            </CardContent>
          </Card>
        ) : (
          <Card
            className="border-border shadow-feature"
            data-ocid="profile.card"
          >
            <CardHeader className="pb-4">
              <div className="h-12 w-12 rounded-2xl bg-accent flex items-center justify-center mb-3">
                <UserCircle className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Set up your profile</CardTitle>
              <CardDescription>
                Enter your name to request access to the Friends Photo Vault.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <Label htmlFor="name">Your Name</Label>
                  <Input
                    id="name"
                    placeholder="e.g. Alex Johnson"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    disabled={isPending}
                    className="rounded-xl"
                    data-ocid="profile.input"
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full rounded-xl"
                  disabled={!name.trim() || isPending}
                  data-ocid="profile.submit_button"
                >
                  {isPending ? (
                    <>
                      <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    "Request Access"
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </motion.div>
    </div>
  );
}
