import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default function ProcurementOverviewPage() {
  return (
    <PageContainer>
      <PagePlaceholder
        title="Procurement Overview"
        description="High-level view of all procurement activities."
        items={[
          "Aggregated spend data",
          "Vendor performance metrics",
          "Open tenders/negotiations"
        ]}
      />
    </PageContainer>
  );
}
