import css from "./SidebarNotes.module.css";
import Link from "next/link";
import { getTags } from "@/lib/api";

const SidebarNotes = async () => {
    const tags = await getTags();
    return (
        <ul className={css.menuList}>
            <li className={css.menuItem}>
                <link href={`/notes/filter/all`} className={css.menuLink}>
                    All notes
                </link>
            </li>
            {tags.map((tag) => (
                <li key={tag} className={css.menuItem}>
                    <Link href={`notes/filter/${tag}`} className={css.menuLink}>
                        {tag}
                    </Link>
                </li>
            ))}
        </ul>
    );
};

export default SidebarNotes;
