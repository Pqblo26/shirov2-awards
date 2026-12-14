export type VoteState = 'proxima' | 'abierta' | 'cerrada';

export const voteStateLabels: Record<VoteState, string> = {
  proxima: 'Próximamente',
  abierta: 'Abierta',
  cerrada: 'Cerrada',
};

export function getVoteState(opensAt: Date, closesAt: Date, now = new Date()): VoteState {
  if (now < opensAt) return 'proxima';
  return now < closesAt ? 'abierta' : 'cerrada';
}
