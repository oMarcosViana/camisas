"use client";

import { Check, Plus, Save, Shield, Trash2 } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import type { CheckoutGroup, SiteConfig } from "@/lib/site-config/types";

const blankGroup = (products: SiteConfig["products"], index: number): CheckoutGroup => ({
  id: `group-${Date.now()}-${index}`,
  label: `Group ${index}`,
  productLinks: Object.fromEntries(products.map((product) => [product.id, "#offer"])),
});

export function ConfigClient() {
  const [mounted, setMounted] = useState(false);
  const [password, setPassword] = useState("");
  const [config, setConfig] = useState<SiteConfig | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "saving">("idle");
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      setMounted(true);
      setPassword(localStorage.getItem("config_password") ?? "");
    }, 0);

    return () => window.clearTimeout(timeout);
  }, []);

  const isMultipleProducts = (config?.products.length ?? 0) > 1;

  async function loadConfig(nextPassword = password) {
    setStatus("loading");
    setMessage("");

    const response = await fetch(`/api/config?admin=1&password=${encodeURIComponent(nextPassword)}`, {
      cache: "no-store",
    });

    if (!response.ok) {
      setStatus("idle");
      setMessage("Invalid password or unavailable panel.");
      return;
    }

    const nextConfig = (await response.json()) as SiteConfig;
    localStorage.setItem("config_password", nextPassword);
    setConfig(nextConfig);
    setStatus("idle");
  }

  async function saveConfig() {
    if (!config) {
      return;
    }

    setStatus("saving");
    setMessage("");

    const response = await fetch("/api/config", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ password, config }),
    });

    const data = (await response.json()) as { error?: string };
    setStatus("idle");

    if (!response.ok) {
      setMessage(data.error ?? "Unable to save.");
      return;
    }

    setMessage("Configuration saved. The landing page is already using these values.");
  }

  const productCountLabel = useMemo(() => {
    if (!config) {
      return "0 products";
    }

    return `${config.products.length} products`;
  }, [config]);

  if (!mounted) {
    return <main id="white" className="min-h-screen bg-background" />;
  }

  if (!config) {
    return (
      <main id="white" className="min-h-screen bg-background px-4 py-8 text-foreground">
        <div className="mx-auto flex min-h-[calc(100vh-4rem)] max-w-md items-center">
          <Card className="w-full rounded-lg">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield data-icon="inline-start" />
                Configuration panel
              </CardTitle>
              <CardDescription>Sign in to edit prices, checkouts, and the UTMFY script.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="password">Admin password</Label>
                <Input
                  id="password"
                  onChange={(event) => setPassword(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      loadConfig();
                    }
                  }}
                  type="password"
                  value={password}
                />
              </div>
              {message ? (
                <Alert variant="destructive">
                  <AlertTitle>Access denied</AlertTitle>
                  <AlertDescription>{message}</AlertDescription>
                </Alert>
              ) : null}
              <Button disabled={status === "loading"} onClick={() => loadConfig()} size="lg">
                <Shield data-icon="inline-start" />
                {status === "loading" ? "Signing in..." : "Sign in"}
              </Button>
            </CardContent>
          </Card>
        </div>
      </main>
    );
  }

  return (
    <main id="white" className="min-h-screen bg-background px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col gap-6">
        <Card className="rounded-lg">
          <CardHeader>
            <CardTitle className="text-xl">Worldwide panel</CardTitle>
            <CardDescription>
              Configure USD prices, checkout rotation, and the UTMFY script without editing JSON.
            </CardDescription>
            <CardAction>
              <Badge variant="secondary">{productCountLabel}</Badge>
            </CardAction>
          </CardHeader>
          <CardContent className="flex flex-col gap-4">
            {message ? (
              <Alert>
                <AlertTitle>Status</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            ) : null}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="text-sm text-muted-foreground">
                Product names are locked so they match the landing page exactly.
              </div>
              <Button disabled={status === "saving"} onClick={saveConfig}>
                <Save data-icon="inline-start" />
                {status === "saving" ? "Saving..." : "Save"}
              </Button>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="products">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="products">Products</TabsTrigger>
            <TabsTrigger value="checkout">Checkouts</TabsTrigger>
            <TabsTrigger value="scripts">UTMFY script</TabsTrigger>
          </TabsList>

          <TabsContent className="mt-6" value="products">
            <div className="grid gap-4 lg:grid-cols-2">
              {config.products.map((product, index) => (
                <Card className="rounded-lg" key={product.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{product.name}</CardTitle>
                    <CardDescription>{product.id}</CardDescription>
                  </CardHeader>
                  <CardContent className="grid gap-4 sm:grid-cols-2">
                    <div className="flex flex-col gap-2">
                      <Label htmlFor={`price-${product.id}`}>New price in USD</Label>
                      <Input
                        id={`price-${product.id}`}
                        min="0"
                        onChange={(event) => {
                          const value = Number(event.target.value);
                          setConfig((current) =>
                            current
                              ? {
                                  ...current,
                                  products: current.products.map((item, itemIndex) =>
                                    itemIndex === index ? { ...item, priceUsd: value } : item,
                                  ),
                                }
                              : current,
                          );
                        }}
                        step="0.01"
                        type="number"
                        value={product.priceUsd}
                      />
                    </div>
                    <div className="flex flex-col gap-2">
                      <Label htmlFor={`old-price-${product.id}`}>Old price in USD</Label>
                      <Input
                        id={`old-price-${product.id}`}
                        min="0"
                        onChange={(event) => {
                          const value = Number(event.target.value);
                          setConfig((current) =>
                            current
                              ? {
                                  ...current,
                                  products: current.products.map((item, itemIndex) =>
                                    itemIndex === index ? { ...item, oldPriceUsd: value } : item,
                                  ),
                                }
                              : current,
                          );
                        }}
                        step="0.01"
                        type="number"
                        value={product.oldPriceUsd}
                      />
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent className="mt-6" value="checkout">
            {isMultipleProducts ? (
              <div className="flex flex-col gap-4">
                {config.checkoutGroups.map((group) => (
                  <Card className="rounded-lg" key={group.id}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2 text-base">
                        {group.label}
                        {config.activeCheckoutGroupId === group.id ? (
                          <Badge>
                            <Check data-icon="inline-start" />
                            Active
                          </Badge>
                        ) : null}
                      </CardTitle>
                      <CardDescription>{group.id}</CardDescription>
                      <CardAction className="flex gap-2">
                        <Button
                          onClick={() =>
                            setConfig((current) =>
                              current ? { ...current, activeCheckoutGroupId: group.id } : current,
                            )
                          }
                          size="sm"
                          variant={config.activeCheckoutGroupId === group.id ? "default" : "outline"}
                        >
                          Activate
                        </Button>
                        <Button
                          disabled={config.checkoutGroups.length <= 1}
                          onClick={() =>
                            setConfig((current) =>
                              current
                                ? {
                                    ...current,
                                    checkoutGroups: current.checkoutGroups.filter((item) => item.id !== group.id),
                                    activeCheckoutGroupId:
                                      current.activeCheckoutGroupId === group.id
                                        ? current.checkoutGroups.find((item) => item.id !== group.id)?.id ?? group.id
                                        : current.activeCheckoutGroupId,
                                  }
                                : current,
                            )
                          }
                          size="icon-sm"
                          variant="destructive"
                        >
                          <Trash2 />
                        </Button>
                      </CardAction>
                    </CardHeader>
                    <CardContent className="flex flex-col gap-4">
                      <div className="flex flex-col gap-2">
                        <Label htmlFor={`group-label-${group.id}`}>Group name</Label>
                        <Input
                          id={`group-label-${group.id}`}
                          onChange={(event) =>
                            setConfig((current) =>
                              current
                                ? {
                                    ...current,
                                    checkoutGroups: current.checkoutGroups.map((item) =>
                                      item.id === group.id ? { ...item, label: event.target.value } : item,
                                    ),
                                  }
                                : current,
                            )
                          }
                          value={group.label}
                        />
                      </div>
                      <Separator />
                      <div className="grid gap-4 lg:grid-cols-2">
                        {config.products.map((product) => (
                          <div className="flex flex-col gap-2" key={product.id}>
                            <Label htmlFor={`checkout-${group.id}-${product.id}`}>
                              Checkout {product.name}
                            </Label>
                            <Input
                              id={`checkout-${group.id}-${product.id}`}
                              onChange={(event) =>
                                setConfig((current) =>
                                  current
                                    ? {
                                        ...current,
                                        checkoutGroups: current.checkoutGroups.map((item) =>
                                          item.id === group.id
                                            ? {
                                                ...item,
                                                productLinks: {
                                                  ...item.productLinks,
                                                  [product.id]: event.target.value,
                                                },
                                              }
                                            : item,
                                        ),
                                      }
                                    : current,
                                )
                              }
                              value={group.productLinks[product.id] ?? ""}
                            />
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                ))}
                <Button
                  onClick={() =>
                    setConfig((current) =>
                      current
                        ? {
                            ...current,
                            checkoutGroups: [
                              ...current.checkoutGroups,
                              blankGroup(current.products, current.checkoutGroups.length + 1),
                            ],
                          }
                        : current,
                    )
                  }
                  variant="outline"
                >
                  <Plus data-icon="inline-start" />
                  Add group
                </Button>
              </div>
            ) : (
              <Card className="rounded-lg">
                <CardHeader>
                  <CardTitle className="text-base">Checkout links</CardTitle>
                  <CardDescription>Use this list when the landing page has only one product.</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-4">
                  {config.checkoutLinks.map((link, index) => (
                    <div className="grid gap-3 rounded-lg border p-3 sm:grid-cols-[1fr_2fr_auto]" key={link.id}>
                      <Input
                        aria-label="Checkout label"
                        onChange={(event) =>
                          setConfig((current) =>
                            current
                              ? {
                                  ...current,
                                  checkoutLinks: current.checkoutLinks.map((item, itemIndex) =>
                                    itemIndex === index ? { ...item, label: event.target.value } : item,
                                  ),
                                }
                              : current,
                          )
                        }
                        value={link.label}
                      />
                      <Input
                        aria-label="Checkout URL"
                        onChange={(event) =>
                          setConfig((current) =>
                            current
                              ? {
                                  ...current,
                                  checkoutLinks: current.checkoutLinks.map((item, itemIndex) =>
                                    itemIndex === index ? { ...item, url: event.target.value } : item,
                                  ),
                                }
                              : current,
                          )
                        }
                        value={link.url}
                      />
                      <Button
                        onClick={() =>
                          setConfig((current) =>
                            current ? { ...current, activeCheckoutLinkId: link.id } : current,
                          )
                        }
                        variant={config.activeCheckoutLinkId === link.id ? "default" : "outline"}
                      >
                        Activate
                      </Button>
                    </div>
                  ))}
                  <Button
                    onClick={() =>
                      setConfig((current) =>
                        current
                          ? {
                              ...current,
                              checkoutLinks: [
                                ...current.checkoutLinks,
                                {
                                  id: `link-${Date.now()}`,
                                  label: `Checkout ${current.checkoutLinks.length + 1}`,
                                  url: "#offer",
                                },
                              ],
                            }
                          : current,
                      )
                    }
                    variant="outline"
                  >
                    <Plus data-icon="inline-start" />
                    Add link
                  </Button>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent className="mt-6" value="scripts">
            <Card className="rounded-lg">
              <CardHeader>
                <CardTitle className="text-base">UTMFY script</CardTitle>
                <CardDescription>Save one tag per field. The layout injects scripts into the head.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-4">
                {config.globalScripts.map((script, index) => (
                  <div className="flex flex-col gap-2" key={`script-${index}`}>
                    <Label htmlFor={`script-${index}`}>Script {index + 1}</Label>
                    <Textarea
                      className="min-h-36 font-mono text-xs"
                      id={`script-${index}`}
                      onChange={(event) =>
                        setConfig((current) =>
                          current
                            ? {
                                ...current,
                                globalScripts: current.globalScripts.map((item, itemIndex) =>
                                  itemIndex === index ? event.target.value : item,
                                ),
                              }
                            : current,
                        )
                      }
                      value={script}
                    />
                    <Button
                      onClick={() =>
                        setConfig((current) =>
                          current
                            ? {
                                ...current,
                                globalScripts: current.globalScripts.filter((_, itemIndex) => itemIndex !== index),
                              }
                            : current,
                        )
                      }
                      size="sm"
                      variant="destructive"
                    >
                      <Trash2 data-icon="inline-start" />
                      Remove
                    </Button>
                  </div>
                ))}
                <Button
                  onClick={() =>
                    setConfig((current) =>
                      current ? { ...current, globalScripts: [...current.globalScripts, ""] } : current,
                    )
                  }
                  variant="outline"
                >
                  <Plus data-icon="inline-start" />
                  Add script
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </main>
  );
}
