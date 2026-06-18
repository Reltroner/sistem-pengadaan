import PageContainer from "@/components/layout/PageContainer";
import PagePlaceholder from "@/components/data-display/PagePlaceholder";

export default async function SpkDetailPage({ params }: { params: Promise<{ spkId: string }> }) {
  const { spkId } = await params;
  
  return (
    <PageContainer>
      <PagePlaceholder
        title={`SPK Details: ${spkId}`}
        description="Detailed view of a specific Surat Perintah Kerja."
        items={[
          "SPK Metadata and Status",
          "Line items and pricing",
          "Approval history",
          "Linked documents (PO, BAST, etc)"
        ]}
      />
    </PageContainer>
  );
}
