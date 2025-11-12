import { DrawingItem } from "@/components/drawing-item";
import { FileUploadZone } from "@/components/file-upload-zone";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Upload, Search } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import type { Drawing, Project } from "../../../server/src/db/schema";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useToast } from "@/hooks/use-toast";
import { Skeleton } from "@/components/ui/skeleton";

const uploadDrawingSchema = z.object({
  projectId: z.string().min(1, "Project is required"),
  name: z.string().min(1, "Drawing name is required"),
  revision: z.string().min(1, "Revision is required"),
});

export default function Drawings() {
  const { toast } = useToast();
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProjectFilter, setSelectedProjectFilter] =
    useState<string>("all");
  const [selectedStatusFilter, setSelectedStatusFilter] =
    useState<string>("all-status");

  // Fetch projects for the filter dropdown
  const { data: projects = [] } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  // Fetch drawings
  const { data: drawings = [], isLoading: drawingsLoading } = useQuery<
    Drawing[]
  >({
    queryKey: ["/api/drawings"],
  });

  const form = useForm<z.infer<typeof uploadDrawingSchema>>({
    resolver: zodResolver(uploadDrawingSchema),
    defaultValues: {
      projectId: "",
      name: "",
      revision: "",
    },
  });

  const createDrawingMutation = useMutation({
    mutationFn: async (data: z.infer<typeof uploadDrawingSchema>) => {
      // For MVP, simulate file upload with placeholder URL
      // Use first seeded user (John Doe - Project Manager) as default until auth is implemented
      const drawingPayload = {
        ...data,
        fileUrl: `https://example.com/drawings/${Date.now()}.pdf`,
        uploadedBy: "user-1", // Seeded user ID from server/seed.ts
        status: "pending" as const,
      };
      const response = await apiRequest(
        "POST",
        "/api/drawings",
        drawingPayload
      );
      return await response.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/drawings"] });
      toast({ title: "Success", description: "Drawing uploaded successfully" });
      setUploadDialogOpen(false);
      form.reset();
    },
    onError: (error: any) => {
      toast({
        variant: "destructive",
        title: "Error",
        description: error.message || "Failed to upload drawing",
      });
    },
  });

  const handleUpload = (data: z.infer<typeof uploadDrawingSchema>) => {
    createDrawingMutation.mutate(data);
  };

  // Filter drawings
  const filteredDrawings = drawings.filter((drawing) => {
    const matchesSearch = drawing.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesProject =
      selectedProjectFilter === "all" ||
      drawing.projectId === selectedProjectFilter;
    const matchesStatus =
      selectedStatusFilter === "all-status" ||
      drawing.status === selectedStatusFilter;
    return matchesSearch && matchesProject && matchesStatus;
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold">Drawings</h1>
          <p className="text-muted-foreground mt-1">
            Manage and review project drawings
          </p>
        </div>
        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button data-testid="button-upload-drawing">
              <Upload className="h-4 w-4 mr-2" />
              Upload Drawing
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Upload New Drawing</DialogTitle>
              <DialogDescription>
                Upload PDF or DWG files for AI analysis and review
              </DialogDescription>
            </DialogHeader>
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(handleUpload)}
                className="space-y-4"
              >
                <FormField
                  control={form.control}
                  name="projectId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Project</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger data-testid="select-upload-project">
                            <SelectValue placeholder="Select project" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {projects.map((project) => (
                            <SelectItem key={project.id} value={project.id}>
                              {project.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Drawing Name</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., HVAC Floor Plan - Level 1"
                          {...field}
                          data-testid="input-drawing-name"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="revision"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Revision</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="e.g., A1, B2, C3"
                          {...field}
                          data-testid="input-drawing-revision"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FileUploadZone
                  onFilesSelected={(files) =>
                    console.log("Files selected:", files)
                  }
                />
                <div className="flex justify-end gap-2">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setUploadDialogOpen(false)}
                    data-testid="button-cancel-upload"
                  >
                    Cancel
                  </Button>
                  <Button
                    type="submit"
                    disabled={createDrawingMutation.isPending}
                    data-testid="button-confirm-upload"
                  >
                    {createDrawingMutation.isPending
                      ? "Uploading..."
                      : "Upload"}
                  </Button>
                </div>
              </form>
            </Form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search drawings..."
            className="pl-9"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-search-drawings"
          />
        </div>
        <Select
          value={selectedProjectFilter}
          onValueChange={setSelectedProjectFilter}
        >
          <SelectTrigger className="w-48" data-testid="select-filter-project">
            <SelectValue placeholder="Filter by project" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Projects</SelectItem>
            {projects.map((project) => (
              <SelectItem key={project.id} value={project.id}>
                {project.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select
          value={selectedStatusFilter}
          onValueChange={setSelectedStatusFilter}
        >
          <SelectTrigger
            className="w-48"
            data-testid="select-filter-drawing-status"
          >
            <SelectValue placeholder="Filter by status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all-status">All Status</SelectItem>
            <SelectItem value="pending">Pending</SelectItem>
            <SelectItem value="reviewed">Reviewed</SelectItem>
            <SelectItem value="approved">Approved</SelectItem>
            <SelectItem value="rejected">Rejected</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {drawingsLoading ? (
        <div className="space-y-2">
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
          <Skeleton className="h-24 w-full" />
        </div>
      ) : (
        <Tabs defaultValue="all" className="space-y-4">
          <TabsList>
            <TabsTrigger value="all" data-testid="tab-all-drawings">
              All Drawings ({filteredDrawings.length})
            </TabsTrigger>
            <TabsTrigger value="pending" data-testid="tab-pending-drawings">
              Pending Review (
              {filteredDrawings.filter((d) => d.status === "pending").length})
            </TabsTrigger>
          </TabsList>
          <TabsContent value="all" className="space-y-2">
            {filteredDrawings.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No drawings found. Upload your first drawing to get started.
              </div>
            ) : (
              filteredDrawings.map((drawing) => (
                <DrawingItem
                  key={drawing.id}
                  id={drawing.id}
                  name={drawing.name}
                  revision={drawing.revision}
                  uploadDate={new Date(drawing.uploadDate)}
                  uploadedBy={drawing.uploadedBy}
                  status={
                    drawing.status as
                      | "pending"
                      | "reviewed"
                      | "approved"
                      | "rejected"
                  }
                  issuesCount={0}
                  onView={() => console.log("View drawing", drawing.id)}
                  onDownload={() => window.open(drawing.fileUrl, "_blank")}
                />
              ))
            )}
          </TabsContent>
          <TabsContent value="pending" className="space-y-2">
            {filteredDrawings.filter((d) => d.status === "pending").length ===
            0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No pending drawings to review.
              </div>
            ) : (
              filteredDrawings
                .filter((d) => d.status === "pending")
                .map((drawing) => (
                  <DrawingItem
                    key={drawing.id}
                    id={drawing.id}
                    name={drawing.name}
                    revision={drawing.revision}
                    uploadDate={new Date(drawing.uploadDate)}
                    uploadedBy={drawing.uploadedBy}
                    status={
                      drawing.status as
                        | "pending"
                        | "reviewed"
                        | "approved"
                        | "rejected"
                    }
                    issuesCount={0}
                    onView={() => console.log("View drawing", drawing.id)}
                    onDownload={() => window.open(drawing.fileUrl, "_blank")}
                  />
                ))
            )}
          </TabsContent>
        </Tabs>
      )}
    </div>
  );
}
