import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default function ProcurementPipelinePage() {
  return (
    <PageContainer>
      <PagePlaceholder
        title="Procurement Pipeline"
        description="Kanban-style or list view of procurement workflow stages."
        items={[
          "Stages: Planning, Sourcing, Negotiation, Contracting",
          "Drag and drop support (future)",
          "Lead time analytics"
        ]}
      />
    </PageContainer>
  );
}
