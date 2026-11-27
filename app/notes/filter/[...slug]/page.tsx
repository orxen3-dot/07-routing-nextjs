import { fetchNotes } from "@/lib/api";
import type { NoteTag } from "@/types/note";
import NoteList from "@/components/NoteList/NoteList";

type NotesByCategoryProps = {
    params: Promise<{
        slug: NoteTag[] | ["all"];
    }>;
};

const NotesByTag = async ({ params }: NotesByCategoryProps) => {
    const { slug } = await params;
    const tag = slug[0] === "all" ? undefined : slug[0];
    const response = await fetchNotes({ page: 1, perPage: 10, tag });

    return (
        <div>
            {response?.notes?.length > 0 && <NoteList notes={response.notes} />}
        </div>
    );
};

export default NotesByTag;
