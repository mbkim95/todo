import type {TagEntity} from "@/app/domain/entities/TagEntity.ts";
import type {Tag} from "@/app/view-models/Tag.ts";

export function tagSelectors(
    tags: TagEntity[],
): Tag[] {
    return tags.map((tag) => ({
        id: tag.id,
        title: tag.title,
    }));
}