import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default function SpkListPage() {
  return (
    <PageContainer>
      <PagePlaceholder
        title="SPK List"
        description="List of all Surat Perintah Kerja (SPK) with status tracking."
        items={[
          "Data table with filtering and sorting",
          "Status badges",
          "Actions (View, Edit, Delete)"
        ]}
      />
    </PageContainer>
  );
}
