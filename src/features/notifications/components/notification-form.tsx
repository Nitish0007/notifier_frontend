import * as React from "react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { NOTIFICATION_CHANNELS } from "@/shared/types/notification";
import type { NotificationChannel, CreateNotificationPayload } from "@/shared/types/notification";

interface Props {
  initialData?: CreateNotificationPayload["notification"];
  onSubmit: (data: CreateNotificationPayload) => void;
  isLoading?: boolean;
  onCancel?: () => void;
}

export function NotificationForm({ initialData, onSubmit, isLoading, onCancel }: Props) {
  const normalizeChannel = (ch: any): NotificationChannel => {
    if (ch === NOTIFICATION_CHANNELS.EMAIL || ch === 0) return NOTIFICATION_CHANNELS.EMAIL;
    if (ch === NOTIFICATION_CHANNELS.IN_APP || ch === 1) return NOTIFICATION_CHANNELS.IN_APP;
    return NOTIFICATION_CHANNELS.EMAIL;
  };

  const [channel, setChannel] = React.useState<NotificationChannel>(
    normalizeChannel(initialData?.channel)
  );
  const [recipient, setRecipient] = React.useState(initialData?.recipient ?? "");
  const [subject, setSubject] = React.useState(initialData?.subject ?? "");
  const [body, setBody] = React.useState(initialData?.body ?? "");

  // Metadata states
  const [metadata, setMetadata] = React.useState<any>(initialData?.metadata ?? {});

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      notification: {
        channel,
        recipient,
        subject,
        body,
        metadata,
      },
    });
  };

  const handleChannelChange = (val: string) => {
    const newChannel = val as NotificationChannel;
    setChannel(newChannel);
    // Reset or initialize metadata based on channel if needed
    if (newChannel === NOTIFICATION_CHANNELS.EMAIL) {
      setMetadata({
        from_email: "",
        from_name: "",
        reply_to_email: "",
        reply_to_name: "",
        to_name: "",
      });
    } else {
      setMetadata({
        webhook_url: "",
        webhook_secret: "",
        webhook_token: "",
      });
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Send Notification</CardTitle>
        <CardDescription>
          Choose a channel and fill in the details of the notification you want to send.
        </CardDescription>
      </CardHeader>
      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="channel">Channel</Label>
            <Select value={String(channel)} onValueChange={handleChannelChange}>
              <SelectTrigger id="channel">
                <SelectValue placeholder="Select channel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value={String(NOTIFICATION_CHANNELS.EMAIL)}>Email</SelectItem>
                <SelectItem value={String(NOTIFICATION_CHANNELS.IN_APP)}>In-App / Webhook</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="recipient">Recipient</Label>
            <Input
              id="recipient"
              placeholder={channel === NOTIFICATION_CHANNELS.EMAIL ? "recipient@example.com" : "Webhook recipient ID"}
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="subject">Subject</Label>
            <Input
              id="subject"
              placeholder="Notification subject"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              required
            />
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="body">Body (Plain Text)</Label>
            <Textarea
              id="body"
              placeholder="Enter the notification content here..."
              className="min-h-[100px]"
              value={body}
              onChange={(e) => setBody(e.target.value)}
              required
            />
          </div>

          {/* Dynamic Metadata Section */}
          <div className="pt-4 border-t space-y-4">
            <h3 className="text-sm font-semibold capitalize">
              {Object.keys(NOTIFICATION_CHANNELS).find(key => NOTIFICATION_CHANNELS[key as keyof typeof NOTIFICATION_CHANNELS] === channel)?.toLowerCase().replace("_", " ")} Details
            </h3>

            {channel === NOTIFICATION_CHANNELS.EMAIL ? (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">From Name</Label>
                  <Input
                    className="h-8 text-xs"
                    value={metadata.from_name || ""}
                    onChange={(e) => setMetadata({ ...metadata, from_name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">From Email</Label>
                  <Input
                    className="h-8 text-xs"
                    value={metadata.from_email || ""}
                    onChange={(e) => setMetadata({ ...metadata, from_email: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Reply To Name</Label>
                  <Input
                    className="h-8 text-xs"
                    value={metadata.reply_to_name || ""}
                    onChange={(e) => setMetadata({ ...metadata, reply_to_name: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs">Reply To Email</Label>
                  <Input
                    className="h-8 text-xs"
                    value={metadata.reply_to_email || ""}
                    onChange={(e) => setMetadata({ ...metadata, reply_to_email: e.target.value })}
                  />
                </div>
                <div className="space-y-1.5 col-span-2">
                  <Label className="text-xs">To Name</Label>
                  <Input
                    className="h-8 text-xs"
                    value={metadata.to_name || ""}
                    onChange={(e) => setMetadata({ ...metadata, to_name: e.target.value })}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <Label className="text-xs">Webhook URL</Label>
                  <Input
                    className="h-8 text-xs"
                    placeholder="https://hooks.example.com/..."
                    value={metadata.webhook_url || ""}
                    onChange={(e) => setMetadata({ ...metadata, webhook_url: e.target.value })}
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <Label className="text-xs">Webhook Token</Label>
                    <Input
                      className="h-8 text-xs"
                      value={metadata.webhook_token || ""}
                      onChange={(e) => setMetadata({ ...metadata, webhook_token: e.target.value })}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label className="text-xs">Webhook Secret</Label>
                    <Input
                      className="h-8 text-xs"
                      type="password"
                      value={metadata.webhook_secret || ""}
                      onChange={(e) => setMetadata({ ...metadata, webhook_secret: e.target.value })}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="flex justify-between border-t py-4">
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Sending..." : "Create & Send"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}
