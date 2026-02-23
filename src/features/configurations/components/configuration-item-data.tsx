import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  Configuration,
  ConfigurationData,
  SmtpConfigurationData,
  InAppConfigurationData,
} from "@/features/configurations/types";

type Props = {
  config: Configuration;
  onChange: (data: ConfigurationData) => void;
};

export function ConfigurationItemData({ config, onChange }: Props) {
  if (config.config_type === "smtp") {
    const data = config.configuration_data as SmtpConfigurationData;

    function set<K extends keyof SmtpConfigurationData>(key: K, value: SmtpConfigurationData[K]) {
      onChange({ ...data, [key]: value });
    }

    return (
      <>
        <div className="space-y-1.5">
          <Label className="text-xs">From address</Label>
          <Input className="h-8 text-xs" placeholder="no-reply@example.com" value={data.from} onChange={(e) => set("from", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Host</Label>
          <Input className="h-8 text-xs" placeholder="smtp.example.com" value={data.host} onChange={(e) => set("host", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Port</Label>
          <Input className="h-8 text-xs" type="number" placeholder="587" value={data.port} onChange={(e) => set("port", Number(e.target.value))} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Username</Label>
          <Input className="h-8 text-xs" placeholder="user@provider.com" value={data.username} onChange={(e) => set("username", e.target.value)} />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs">Password</Label>
          <Input className="h-8 text-xs" type="password" placeholder="••••••••" value={data.password} onChange={(e) => set("password", e.target.value)} />
        </div>
      </>
    );
  }

  // in_app
  const data = config.configuration_data as InAppConfigurationData;

  function set<K extends keyof InAppConfigurationData>(key: K, value: InAppConfigurationData[K]) {
    onChange({ ...data, [key]: value });
  }

  return (
    <>
      <div className="space-y-1.5">
        <Label className="text-xs">Web app URL</Label>
        <Input className="h-8 text-xs" placeholder="https://your-app.com/notify" value={data.web_app_url} onChange={(e) => set("web_app_url", e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs">Token</Label>
        <Input className="h-8 text-xs" placeholder="Token" value={data.web_app_token} onChange={(e) => set("web_app_token", e.target.value)} />
      </div>
      <div className="space-y-1.5">
        <Label className="text-xs">Secret</Label>
        <Input className="h-8 text-xs" type="password" placeholder="Secret" value={data.web_app_secret} onChange={(e) => set("web_app_secret", e.target.value)} />
      </div>
    </>
  );
}