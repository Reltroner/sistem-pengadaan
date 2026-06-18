import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default function DashboardPage() {
  return (
    <PageContainer>
      <PagePlaceholder
        title="Dashboard"
        description="High-level overview of procurement metrics and recent activities."
        items={[
          "Summary statistics (Total SPK, Active PO, etc)",
          "Recent activity feed",
          "Quick action links"
        ]}
      />
    </PageContainer>
  );
}
