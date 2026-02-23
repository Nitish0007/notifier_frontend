import { useEffect, useMemo, useState } from "react";
import { Navigate, useParams } from "react-router-dom";
import { Plus, Settings2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ConfigurationItem } from "@/features/configurations/components/configuration-item";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { getSessionAccountId } from "@/features/auth/model/auth-session";
import {
  useGetConfigurationsQuery,
  useCreateConfigurationMutation,
  useUpdateConfigurationMutation,
  useDeleteConfigurationMutation,
} from "@/features/configurations/services/settings-api";
import { defaultConfigData, notificationTypes, type Configuration } from "@/features/configurations/types";
import { getApiErrorMessage } from "@/shared/lib/get-api-error-message";
import { useAppSelector } from "@/shared/store/hooks";

const TMP_PREFIX = "tmp-";

function isTmp(id: number | string) {
  return String(id).startsWith(TMP_PREFIX);
}

export function ConfigurationsPage() {
  const { accountId } = useParams();
  const session = useAppSelector((state) => state.auth.session);
  const sessionAccountId = getSessionAccountId(session);
  const resolvedAccountId = sessionAccountId ?? accountId ?? "";

  const [configurations, setConfigurations] = useState<Configuration[]>([]);
  const [savingIds, setSavingIds] = useState<Set<number | string>>(new Set());
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newConfigType, setNewConfigType] = useState<Configuration["config_type"]>("smtp");

  const { data, isLoading, isError, refetch } = useGetConfigurationsQuery(
    { accountId: resolvedAccountId },
    { skip: !sessionAccountId },
  );

  const [createConfiguration] = useCreateConfigurationMutation();
  const [updateConfiguration] = useUpdateConfigurationMutation();
  const [deleteConfiguration] = useDeleteConfigurationMutation();

  useEffect(() => {
    if (!data) return;
    setConfigurations(data);
  }, [data]);

  const pageLoading = useMemo(() => isLoading && !data, [data, isLoading]);

  if (!sessionAccountId) return <Navigate replace to="/login" />;
  if (accountId && accountId !== sessionAccountId)
    return <Navigate replace to={`/${sessionAccountId}/configurations`} />;

  function handleOpenAddModal() {
    setNewConfigType("smtp");
    setIsAddModalOpen(true);
  }

  function handleConfirmAdd() {
    const newConfig: Configuration = {
      id: `${TMP_PREFIX}${crypto.randomUUID()}` as unknown as number,
      account_id: 0,
      default_configuration: false,
      config_type: newConfigType,
      configuration_data: defaultConfigData(newConfigType),
      created_at: "",
      updated_at: "",
    };
    setConfigurations((prev) => [newConfig, ...prev]);
    setIsAddModalOpen(false);
  }

  async function handleDeleteConfiguration(id: number) {
    if (isTmp(id)) {
      setConfigurations((prev) => prev.filter((c) => c.id !== id));
      return;
    }

    try {
      await deleteConfiguration({ accountId: resolvedAccountId, configurationId: id }).unwrap();
      refetch();
    } catch (error) {
      alert(getApiErrorMessage(error, "Unable to delete configuration."));
    }
  }

  function handleUpdateConfiguration(updated: Configuration) {
    setConfigurations((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
  }

  async function handleSaveIndividual(id: number | string) {
    const config = configurations.find((c) => c.id === id);
    if (!config) return;

    setSavingIds((prev) => new Set(prev).add(id));
    try {
      if (isTmp(id)) {
        await createConfiguration({
          accountId: resolvedAccountId,
          payload: {
            config_type: config.config_type,
            default_configuration: config.default_configuration,
            configuration_data: config.configuration_data,
          },
        }).unwrap();
      } else {
        await updateConfiguration({
          accountId: resolvedAccountId,
          configurationId: id as number,
          payload: {
            config_type: config.config_type,
            default_configuration: config.default_configuration,
            configuration_data: config.configuration_data,
          },
        }).unwrap();
      }
      await refetch();
    } catch (error) {
      alert(getApiErrorMessage(error, "Unable to save configuration."));
    } finally {
      setSavingIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
    }
  }

  const isConfigurationDirty = (current: Configuration) => {
    if (isTmp(current.id)) return true;
    const original = data?.find((d) => d.id === current.id);
    if (!original) return false;

    return (
      current.default_configuration !== original.default_configuration ||
      JSON.stringify(current.configuration_data) !== JSON.stringify(original.configuration_data) ||
      current.config_type !== original.config_type
    );
  };

  if (pageLoading) {
    return (
      <div className="flex h-full items-center justify-center">
        <p className="text-muted-foreground text-sm animate-pulse">Loading configurations…</p>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="p-6">
        <Card>
          <CardHeader>
            <CardTitle>Unable to load configurations</CardTitle>
            <CardDescription>Check your API connection and retry.</CardDescription>
          </CardHeader>
          <CardContent>
            <Button onClick={() => refetch()}>Retry</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 p-6">
      {/* Toolbar */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-sm font-bold uppercase tracking-widest text-muted-foreground/60">
            Channel Management
          </h2>
          <p className="text-[10px] text-muted-foreground font-medium uppercase mt-0.5">
            {configurations.length} {configurations.length === 1 ? "Configuration" : "Configurations"} Active
          </p>
        </div>
        <Button size="sm" onClick={handleOpenAddModal} className="gap-2">
          <Plus className="size-4" />
          Add Configuration
        </Button>
      </div>

      {/* Grid of config cards */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {configurations.map((configuration, index) => (
          <ConfigurationItem
            key={String(configuration.id)}
            canDelete={true}
            configuration={configuration}
            index={index}
            isDirty={isConfigurationDirty(configuration)}
            isSaving={savingIds.has(configuration.id)}
            onDelete={() => handleDeleteConfiguration(configuration.id as number)}
            onSave={handleSaveIndividual}
            onUpdate={handleUpdateConfiguration}
          />
        ))}
        {configurations.length === 0 && (
          <div className="col-span-full py-20 text-center border-2 border-dashed rounded-xl border-muted/50">
            <Settings2 className="size-10 text-muted/30 mx-auto mb-3" />
            <p className="text-muted-foreground text-sm font-medium">No configurations found.</p>
            <Button variant="link" onClick={handleOpenAddModal} className="text-primary mt-1">
              Create your first configuration
            </Button>
          </div>
        )}
      </div>

      {/* Add Modal */}
      <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Add Configuration</DialogTitle>
            <DialogDescription>
              Choose a notification channel type to get started. You can configure the details after adding it.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-4 py-4">
            <div className="grid gap-2">
              <Label htmlFor="type" className="text-xs uppercase font-bold text-muted-foreground/80">Channel Type</Label>
              <Select
                value={newConfigType}
                onValueChange={(v) => setNewConfigType(v as Configuration["config_type"])}
              >
                <SelectTrigger id="type">
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {notificationTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type === "in_app" ? "In-App" : type.toUpperCase()}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirmAdd}>
              Add to Workspace
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
