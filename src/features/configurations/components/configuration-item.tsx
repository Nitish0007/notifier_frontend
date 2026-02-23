import { Trash2, Save, Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ConfigurationItemData } from "@/features/configurations/components/configuration-item-data";
import {
  notificationTypes,
  defaultConfigData,
  type Configuration,
  type ConfigurationData,
} from "@/features/configurations/types";

type ConfigurationItemProps = {
  canDelete: boolean;
  configuration: Configuration;
  index: number;
  onDelete: (id: number) => void;
  onUpdate: (updated: Configuration) => void;
  onSave: (id: number | string) => void;
  isDirty: boolean;
  isSaving: boolean;
};

const typeStyles: Record<Configuration["config_type"], string> = {
  smtp: "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950 dark:text-blue-300",
  in_app: "bg-violet-50 text-violet-700 border-violet-200 dark:bg-violet-950 dark:text-violet-300",
};

const typeAccent: Record<Configuration["config_type"], string> = {
  smtp: "border-l-blue-500",
  in_app: "border-l-violet-500",
};

export function ConfigurationItem({
  canDelete,
  configuration,
  index,
  onDelete,
  onUpdate,
  onSave,
  isDirty,
  isSaving,
}: ConfigurationItemProps) {
  function handleTypeChange(type: Configuration["config_type"]) {
    onUpdate({ ...configuration, config_type: type, configuration_data: defaultConfigData(type) });
  }

  function handleDataChange(data: ConfigurationData) {
    onUpdate({ ...configuration, configuration_data: data });
  }

  function handleDefaultToggle(checked: boolean) {
    onUpdate({ ...configuration, default_configuration: checked });
  }

  return (
    <Card className={`relative border-l-4 ${typeAccent[configuration.config_type]} flex flex-col overflow-hidden transition-all duration-200 hover:shadow-md`}>
      {/* Delete Button - Top Right */}
      <Button
        disabled={!canDelete}
        size="icon"
        type="button"
        variant="ghost"
        title="Remove configuration"
        className="absolute right-1 top-1 size-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 shrink-0 z-10"
        onClick={() => onDelete(configuration.id)}
      >
        <Trash2 className="size-3.5" />
      </Button>

      <CardHeader className="flex-col items-start gap-2 space-y-0 p-4 pb-3">
        <div className="flex items-center gap-2">
          <p className="text-[10px] text-muted-foreground font-bold uppercase tracking-wider opacity-70">Config #{index + 1}</p>
          <span
            className={`inline-block rounded-full border px-2 py-0.5 text-[10px] font-black uppercase tracking-tight ${typeStyles[configuration.config_type]}`}
          >
            {configuration.config_type === "in_app" ? "In-App" : "SMTP"}
          </span>
          {isDirty && (
            <span className="flex h-1.5 w-1.5 rounded-full bg-blue-500" title="Unsaved changes" />
          )}
        </div>

        {/* Channel type selector */}
        <div className="w-full space-y-1">
          <Label className="text-[10px] uppercase font-black text-muted-foreground/60 tracking-wider">Channel type</Label>
          <Select
            value={configuration.config_type}
            onValueChange={(v) => handleTypeChange(v as Configuration["config_type"])}
          >
            <SelectTrigger className="h-8 text-xs px-2 bg-muted/30">
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {notificationTypes.map((type) => (
                <SelectItem key={type} value={type} className="text-xs">
                  {type === "in_app" ? "In-App" : type.toUpperCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="px-4 pb-4 flex flex-col gap-3">
        <div className="flex items-center justify-between gap-2 pt-1">
          <div className="flex items-center gap-2 group cursor-pointer select-none"
            onClick={() => handleDefaultToggle(!configuration.default_configuration)}>
            <Checkbox
              id={`config-default-${configuration.id}`}
              checked={configuration.default_configuration}
              onCheckedChange={(checked) => handleDefaultToggle(checked === true)}
              className="h-3.5 w-3.5"
            />
            <span className="text-[10px] text-muted-foreground font-bold uppercase tracking-wide group-hover:text-foreground transition-colors">Default</span>
          </div>

          <div className="flex items-center gap-1">
            <Dialog>
              <DialogTrigger asChild>
                <Button
                  size="sm"
                  variant="ghost"
                  className="h-7 px-2 text-[10px] font-bold uppercase tracking-wide text-primary hover:bg-primary/5 gap-1.5"
                >
                  <Settings2 className="size-3" />
                  Configure
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-[425px]">
                <DialogHeader>
                  <DialogTitle>Connection Details</DialogTitle>
                  <DialogDescription>
                    Configure the specific credentials and endpoints for this {configuration.config_type} channel.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <ConfigurationItemData config={configuration} onChange={handleDataChange} />
                </div>
                <DialogFooter>
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">
                      Close
                    </Button>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            {isDirty && (
              <Button
                size="sm"
                disabled={isSaving}
                className="h-7 px-2 text-[10px] font-bold uppercase tracking-wide gap-1.5"
                onClick={() => onSave(configuration.id)}
              >
                {isSaving ? (
                  <span className="h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
                ) : (
                  <Save className="size-3" />
                )}
                Save
              </Button>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
