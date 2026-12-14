import { getCollection, type CollectionEntry } from 'astro:content';
import { formatDate } from './dates';
import { getVoteState, type VoteState } from './vote-state';

export type Vote = CollectionEntry<'votaciones'>;

export function voteStateOf(vote: Vote): VoteState {
  return getVoteState(vote.data.opensAt, vote.data.closesAt);
}

export function voteSchedule(vote: Vote): string {
  return `Del ${formatDate(vote.data.opensAt)} al ${formatDate(vote.data.closesAt)}`;
}

export async function getVotes(): Promise<Vote[]> {
  const votes = await getCollection('votaciones');
  return votes.sort((a, b) => b.data.opensAt.getTime() - a.data.opensAt.getTime());
}
