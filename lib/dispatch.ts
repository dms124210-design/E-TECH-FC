import { ID_TO_ACTION, ACTION_IDS } from './action-ids';
import { callAction } from './actions';

/** Run an action addressed by its Next Server-Action id (what the browser sends). */
export async function runById(id: string, args: any[]) {
  const name = ID_TO_ACTION[id];
  if (!name) return { success: false, error: 'Unknown action id: ' + id };
  return callAction(name, args);
}

/** Run an action addressed by name (REST endpoint / server-side use). */
export async function runByName(name: string, args: any[]) {
  if (!(name in ACTION_IDS)) return { success: false, error: 'Unknown action: ' + name };
  return callAction(name, args);
}
