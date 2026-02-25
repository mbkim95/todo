import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";
import type {Tag} from "@/app/ui/models/Tag.ts";

export function tagSelectors(
    tagsById: Record<string, TagEntity>,
): Tag[] {
    return Object.values(tagsById).map(t => ({
        id: t.id,
        title: t.title,
    }));
}