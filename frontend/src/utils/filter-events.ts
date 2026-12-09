import type { CampusEvent } from "../types/campus-event";

export function findEventById(
  list: CampusEvent[],
  id: string
): CampusEvent | undefined {
  return list.find((e) => e._id === id);
}