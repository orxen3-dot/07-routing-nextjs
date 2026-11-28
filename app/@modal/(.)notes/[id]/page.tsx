
import NotePreview from "@/components/NotePreview/NotePreview";

type NotePreviewPageProps = {
    params: Promise<{ id: string }>;
};

export default function NotePreviewPage({
    params,
}: NotePreviewPageProps) {
    return <NotePreview params={params} />;
}
