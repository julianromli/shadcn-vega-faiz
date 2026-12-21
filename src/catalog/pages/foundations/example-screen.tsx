import { HugeiconsIcon } from "@hugeicons/react"
import { Key01Icon } from "@hugeicons/core-free-icons"

import {
  AlertDialog,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { Badge } from "@/components/ui/badge"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TextField } from "@/components/ui/text-field"
import { PageSection } from "@/catalog/pages/page"

// A project settings screen, built only from the system's components. The
// only plain markup is layout (flex, grid, gaps) and the page heading: the
// system has no page header component, so the heading uses text roles.

const frameworks = [
  { value: "nextjs", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "astro", label: "Astro" },
  { value: "sveltekit", label: "SvelteKit" },
]

const domains = [
  { name: "acme.store", status: "valid", branch: "main" },
  { name: "www.acme.store", status: "valid", branch: "main" },
  { name: "preview.acme.store", status: "pending", branch: "develop" },
] as const

export function ExampleScreenPage() {
  return (
    <PageSection>
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="#">Acme</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink href="#">acme-storefront</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Settings</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex flex-col gap-1">
        <h2 className="text-2xl tracking-[-0.01em]">Project settings</h2>
        <p className="text-sm text-muted-foreground">
          Changes apply to the next deployment.
        </p>
      </div>

      <Tabs defaultValue="general">
        <TabsList aria-label="Settings sections">
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="domains">Domains</TabsTrigger>
          <TabsTrigger value="environment">Environment variables</TabsTrigger>
        </TabsList>

        <TabsContent value="general" className="flex flex-col gap-6 pt-4">
          <GeneralSettings />
        </TabsContent>
        <TabsContent value="domains" className="pt-4">
          <DomainSettings />
        </TabsContent>
        <TabsContent value="environment" className="pt-4">
          <EnvironmentSettings />
        </TabsContent>
      </Tabs>
    </PageSection>
  )
}

function GeneralSettings() {
  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>General</CardTitle>
          <CardDescription>
            The project’s name, framework and how it deploys.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <FieldGroup>
            <TextField
              label="Project name"
              hint="Used in URLs and the dashboard."
              defaultValue="acme-storefront"
              maxLength={48}
            />
            <TextField
              label="Root directory"
              hint="The folder that holds your package.json."
              prefix="./"
              defaultValue="apps/web"
            />
            <Field>
              <FieldLabel htmlFor="settings-framework">Framework</FieldLabel>
              <Select defaultValue="nextjs">
                <SelectTrigger
                  id="settings-framework"
                  className="w-full sm:w-64"
                >
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {frameworks.map((framework) => (
                    <SelectItem key={framework.value} value={framework.value}>
                      {framework.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FieldDescription>
                Sets the build command and output folder.
              </FieldDescription>
            </Field>
            <FieldSeparator />
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="settings-auto-deploy">
                  Deploy on every push to main
                </FieldLabel>
                <FieldDescription>
                  Turn off to deploy production only by hand.
                </FieldDescription>
              </FieldContent>
              <Switch id="settings-auto-deploy" defaultChecked />
            </Field>
            <Field orientation="horizontal">
              <FieldContent>
                <FieldLabel htmlFor="settings-previews">
                  Preview deployments
                </FieldLabel>
                <FieldDescription>
                  Every branch gets its own URL for review.
                </FieldDescription>
              </FieldContent>
              <Switch id="settings-previews" defaultChecked />
            </Field>
          </FieldGroup>
        </CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="outline">Discard</Button>
          <Button>Save changes</Button>
        </CardFooter>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Delete project</CardTitle>
          <CardDescription>
            Removes every deployment, domain and environment variable. This
            can’t be undone.
          </CardDescription>
        </CardHeader>
        <CardFooter className="justify-end">
          <AlertDialog>
            <AlertDialogTrigger render={<Button variant="destructive" />}>
              Delete project
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Delete acme-storefront?</AlertDialogTitle>
                <AlertDialogDescription>
                  Its 214 deployments and 3 domains go with it. Nothing is
                  deleted in this preview.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogCancel variant="destructive">
                  Delete project
                </AlertDialogCancel>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardFooter>
      </Card>
    </>
  )
}

function DomainSettings() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Domains</CardTitle>
        <CardDescription>
          Each domain points at the latest deployment of its branch.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Domain</TableHead>
              <TableHead>Branch</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {domains.map((domain) => (
              <TableRow key={domain.name}>
                <TableCell>{domain.name}</TableCell>
                <TableCell className="font-mono text-xs">
                  {domain.branch}
                </TableCell>
                <TableCell className="text-right">
                  {domain.status === "valid" ? (
                    <Badge variant="success">Valid</Badge>
                  ) : (
                    <Badge variant="warning">Pending DNS</Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
      <CardFooter className="justify-end">
        <Button>Add domain</Button>
      </CardFooter>
    </Card>
  )
}

function EnvironmentSettings() {
  return (
    <Card>
      <CardContent>
        <Empty>
          <EmptyHeader>
            <EmptyMedia variant="icon">
              <HugeiconsIcon icon={Key01Icon} strokeWidth={2} />
            </EmptyMedia>
            <EmptyTitle>No environment variables yet</EmptyTitle>
            <EmptyDescription>
              Add API keys and settings here. They’re encrypted and available at
              build time.
            </EmptyDescription>
          </EmptyHeader>
          <EmptyContent>
            <Button>Add variable</Button>
          </EmptyContent>
        </Empty>
      </CardContent>
    </Card>
  )
}
