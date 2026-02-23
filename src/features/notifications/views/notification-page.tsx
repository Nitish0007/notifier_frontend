import { useNavigate } from "react-router-dom";
import { useGetNotificationsQuery } from "../services/notifications-service";
import { useAppSelector } from "@/shared/store/hooks";
import { getSessionAccountId } from "@/features/auth/model/auth-session";
import { ResourceIndexPage } from "@/components/shared/resource-index-page";
import type { Column } from "@/components/shared/data-table";
import type { Notification } from "@/shared/types/notification";
import { NOTIFICATION_CHANNELS, NOTIFICATION_STATUSES } from "@/shared/types/notification";
import { Badge } from "@/components/ui/badge";

export function NotificationsPage() {
  const session = useAppSelector((state) => state.auth.session);
  const sessionAccountId = getSessionAccountId(session);
  const navigate = useNavigate();

  const { data: notifications, isLoading } = useGetNotificationsQuery(
    { accountId: sessionAccountId || "" },
    { skip: !sessionAccountId }
  );

  const getChannelDisplay = (channel: any) => {
    if (typeof channel === "string") return channel.replace("_", " ");

    // Map number to string if possible
    const channelKey = Object.keys(NOTIFICATION_CHANNELS).find(
      (key) => NOTIFICATION_CHANNELS[key as keyof typeof NOTIFICATION_CHANNELS] === channel ||
        // Also handle indices if the API sends 0, 1 etc as literal indices
        (typeof channel === "number" && (
          (key === "EMAIL" && channel === 0) ||
          (key === "IN_APP" && channel === 1)
        ))
    );

    if (channelKey) {
      return NOTIFICATION_CHANNELS[channelKey as keyof typeof NOTIFICATION_CHANNELS].replace("_", " ");
    }

    return String(channel);
  };

  const getStatusDisplay = (status: any) => {
    if (typeof status === "string") return status.toUpperCase();

    const statusKey = Object.keys(NOTIFICATION_STATUSES).find(
      (key) => NOTIFICATION_STATUSES[key as keyof typeof NOTIFICATION_STATUSES] === status
    );

    return statusKey || String(status);
  };

  const columns: Column<Notification>[] = [
    {
      header: "Subject",
      accessorKey: "subject",
      className: "font-medium",
    },
    {
      header: "Recipient",
      accessorKey: "recipient",
    },
    {
      header: "Channel",
      accessorKey: (n) => (
        <span className="capitalize">
          {getChannelDisplay(n.channel)}
        </span>
      ),
    },
    {
      header: "Status",
      accessorKey: (n) => {
        const statusName = getStatusDisplay(n.status);
        const variants: Record<string, "default" | "secondary" | "outline" | "destructive"> = {
          SENT: "default",
          PENDING: "secondary",
          SENDING: "outline",
          FAILED: "destructive",
        };
        const variant = statusName in variants ? variants[statusName as keyof typeof variants] : "secondary";
        return (
          <Badge variant={variant}>
            {statusName}
          </Badge>
        );
      },
    },
    {
      header: "Sent At",
      accessorKey: (n) => n.sent_at ? new Date(n.sent_at).toLocaleString() : "-",
    },
  ];

  return (
    <ResourceIndexPage
      title="Notifications"
      description="Manage and track your notification delivery status."
      data={notifications || []}
      columns={columns}
      isLoading={isLoading}
      onRowClick={(n) => navigate(`/${sessionAccountId}/notifications/${n.id}`)}
      createLabel="Send Notification"
      onCreate={() => navigate(`/${sessionAccountId}/notifications/new`)}
    />
  );
}