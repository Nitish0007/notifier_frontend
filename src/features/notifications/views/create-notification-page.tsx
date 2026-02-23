import { useNavigate, useParams } from "react-router-dom";
import { NotificationForm } from "../components/notification-form";
import { useCreateNotificationMutation } from "../services/notifications-service";
import type { CreateNotificationPayload } from "@/shared/types/notification";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";

export function CreateNotificationPage() {
  const { accountId = "" } = useParams();
  const navigate = useNavigate();
  const [createNotification, { isLoading }] = useCreateNotificationMutation();

  const handleSubmit = async (payload: CreateNotificationPayload) => {
    try {
      await createNotification({ accountId, payload }).unwrap();
      navigate(`/${accountId}/notifications`);
    } catch (error) {
      alert(getApiErrorMessage(error, "Failed to create notification"));
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">New Notification</h2>
      </div>
      <NotificationForm
        isLoading={isLoading}
        onSubmit={handleSubmit}
        onCancel={() => navigate(`/${accountId}/notifications`)}
      />
    </div>
  );
}
