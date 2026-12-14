import { getCollection, getEntry } from 'astro:content';

export async function getCurrentTask() {
  const [task] = (await getCollection('trabajo')).sort((a, b) => b.data.updatedAt.getTime() - a.data.updatedAt.getTime());
  if (!task) return undefined;
  const translation = await getEntry(task.data.translation);
  return translation ? { task, translation } : undefined;
}
