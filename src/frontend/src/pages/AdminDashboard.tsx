import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { Principal } from "@icp-sdk/core/principal";
import {
  Check,
  Clock,
  Loader2,
  UserCheck,
  UserX,
  Users,
  X,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";
import { ApprovalStatus, type UserApprovalInfo } from "../backend";
import Footer from "../components/Footer";
import {
  useGetUserProfile,
  useListApprovals,
  useSetApproval,
} from "../hooks/useQueries";

function UserRow({
  info,
  onApprove,
  onReject,
  isActing,
}: {
  info: UserApprovalInfo;
  onApprove?: () => void;
  onReject?: () => void;
  isActing: boolean;
}) {
  const { data: profile } = useGetUserProfile(info.principal as Principal);
  const shortPrincipal = `${info.principal.toString().slice(0, 12)}...`;

  return (
    <div
      className="flex items-center justify-between p-4 rounded-xl border border-border bg-card"
      data-ocid="admin.users.row"
    >
      <div className="flex items-center gap-3">
        <div className="h-10 w-10 rounded-full bg-accent flex items-center justify-center text-primary font-semibold text-sm">
          {profile?.name?.[0]?.toUpperCase() ?? "?"}
        </div>
        <div>
          <p className="font-medium text-foreground text-sm">
            {profile?.name ?? "Unknown"}
          </p>
          <p className="text-xs text-muted-foreground font-mono">
            {shortPrincipal}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-2">
        {onApprove && (
          <Button
            size="sm"
            onClick={onApprove}
            disabled={isActing}
            className="rounded-lg gap-1.5"
            data-ocid="admin.approve.button"
          >
            {isActing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <Check className="h-3.5 w-3.5" />
            )}
            Approve
          </Button>
        )}
        {onReject && (
          <Button
            size="sm"
            variant="destructive"
            onClick={onReject}
            disabled={isActing}
            className="rounded-lg gap-1.5"
            data-ocid="admin.reject.delete_button"
          >
            {isActing ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
            ) : (
              <X className="h-3.5 w-3.5" />
            )}
            Reject
          </Button>
        )}
        {!onApprove && !onReject && (
          <Badge
            variant={
              info.status === ApprovalStatus.approved
                ? "default"
                : "destructive"
            }
          >
            {info.status === ApprovalStatus.approved ? "Approved" : "Rejected"}
          </Badge>
        )}
      </div>
    </div>
  );
}

export default function AdminDashboard() {
  const { data: approvals, isLoading } = useListApprovals();
  const setApproval = useSetApproval();

  const pending =
    approvals?.filter((a) => a.status === ApprovalStatus.pending) ?? [];
  const approved =
    approvals?.filter((a) => a.status === ApprovalStatus.approved) ?? [];
  const rejected =
    approvals?.filter((a) => a.status === ApprovalStatus.rejected) ?? [];

  const handleSetApproval = async (
    principal: Principal,
    status: ApprovalStatus,
  ) => {
    try {
      await setApproval.mutateAsync({ user: principal, status });
      toast.success(
        status === ApprovalStatus.approved
          ? "User approved!"
          : "User rejected.",
      );
    } catch {
      toast.error("Action failed. Please try again.");
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1 mx-auto max-w-[1200px] px-6 py-10 w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground">
            Admin Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage user access to Friends Photo Vault
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-8">
          {[
            {
              label: "Pending",
              count: pending.length,
              icon: <Clock className="h-5 w-5" />,
              color: "text-yellow-600",
            },
            {
              label: "Approved",
              count: approved.length,
              icon: <UserCheck className="h-5 w-5" />,
              color: "text-green-600",
            },
            {
              label: "Rejected",
              count: rejected.length,
              icon: <UserX className="h-5 w-5" />,
              color: "text-red-600",
            },
          ].map((s) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-card rounded-2xl border border-border shadow-card p-5"
            >
              <div className={`${s.color} mb-2`}>{s.icon}</div>
              <p className="text-2xl font-bold text-foreground">{s.count}</p>
              <p className="text-sm text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <Tabs defaultValue="pending" data-ocid="admin.users.tab">
          <TabsList className="mb-6 rounded-xl">
            <TabsTrigger
              value="pending"
              className="rounded-lg"
              data-ocid="admin.pending.tab"
            >
              <Clock className="h-4 w-4 mr-1.5" />
              Pending ({pending.length})
            </TabsTrigger>
            <TabsTrigger
              value="approved"
              className="rounded-lg"
              data-ocid="admin.approved.tab"
            >
              <UserCheck className="h-4 w-4 mr-1.5" />
              Approved ({approved.length})
            </TabsTrigger>
            <TabsTrigger
              value="rejected"
              className="rounded-lg"
              data-ocid="admin.rejected.tab"
            >
              <UserX className="h-4 w-4 mr-1.5" />
              Rejected ({rejected.length})
            </TabsTrigger>
          </TabsList>

          {isLoading ? (
            <div className="space-y-3" data-ocid="admin.loading_state">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-16 w-full rounded-xl" />
              ))}
            </div>
          ) : (
            <>
              <TabsContent value="pending">
                {pending.length === 0 ? (
                  <div
                    className="text-center py-16 text-muted-foreground"
                    data-ocid="admin.pending.empty_state"
                  >
                    <Users className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p>No pending requests</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {pending.map((info) => (
                      <UserRow
                        key={info.principal.toString()}
                        info={info}
                        isActing={setApproval.isPending}
                        onApprove={() =>
                          handleSetApproval(
                            info.principal as Principal,
                            ApprovalStatus.approved,
                          )
                        }
                        onReject={() =>
                          handleSetApproval(
                            info.principal as Principal,
                            ApprovalStatus.rejected,
                          )
                        }
                      />
                    ))}
                  </div>
                )}
              </TabsContent>
              <TabsContent value="approved">
                {approved.length === 0 ? (
                  <div
                    className="text-center py-16 text-muted-foreground"
                    data-ocid="admin.approved.empty_state"
                  >
                    <UserCheck className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p>No approved users yet</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {approved.map((info) => (
                      <UserRow
                        key={info.principal.toString()}
                        info={info}
                        isActing={setApproval.isPending}
                        onReject={() =>
                          handleSetApproval(
                            info.principal as Principal,
                            ApprovalStatus.rejected,
                          )
                        }
                      />
                    ))}
                  </div>
                )}
              </TabsContent>
              <TabsContent value="rejected">
                {rejected.length === 0 ? (
                  <div
                    className="text-center py-16 text-muted-foreground"
                    data-ocid="admin.rejected.empty_state"
                  >
                    <UserX className="h-10 w-10 mx-auto mb-3 opacity-40" />
                    <p>No rejected users</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {rejected.map((info) => (
                      <UserRow
                        key={info.principal.toString()}
                        info={info}
                        isActing={setApproval.isPending}
                        onApprove={() =>
                          handleSetApproval(
                            info.principal as Principal,
                            ApprovalStatus.approved,
                          )
                        }
                      />
                    ))}
                  </div>
                )}
              </TabsContent>
            </>
          )}
        </Tabs>
      </main>
      <Footer />
    </div>
  );
}
