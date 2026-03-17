import { Button } from "@/components/ui/button";
import { useQueryClient } from "@tanstack/react-query";
import { Clock, XCircle } from "lucide-react";
import { motion } from "motion/react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface PendingApprovalProps {
  isRejected?: boolean;
}

export default function PendingApproval({
  isRejected = false,
}: PendingApprovalProps) {
  const { clear } = useInternetIdentity();
  const queryClient = useQueryClient();

  const handleLogout = async () => {
    await clear();
    queryClient.clear();
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="text-center max-w-md"
        data-ocid={
          isRejected ? "pending.rejected_state" : "pending.loading_state"
        }
      >
        {isRejected ? (
          <>
            <XCircle className="h-16 w-16 text-destructive mx-auto mb-5" />
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Access Not Granted
            </h2>
            <p className="text-muted-foreground mb-6">
              Unfortunately, your request to join Friends Photo Vault was not
              approved. Please reach out to the admin if you think this was a
              mistake.
            </p>
          </>
        ) : (
          <>
            <div className="h-16 w-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-5">
              <Clock className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Awaiting Approval
            </h2>
            <p className="text-muted-foreground mb-6">
              Your request has been submitted and is waiting for admin review.
              You'll get access as soon as it's approved. Check back later!
            </p>
          </>
        )}
        <Button
          variant="outline"
          onClick={handleLogout}
          className="rounded-xl"
          data-ocid="pending.logout.button"
        >
          Logout
        </Button>
      </motion.div>
    </div>
  );
}
