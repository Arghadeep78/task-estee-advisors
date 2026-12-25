import { Injectable } from "@nestjs/common";

@Injectable()
export class SubscriptionRegistry {
  private readonly byClient = new Map<string, Set<string>>();

  set(clientId: string, symbols: Iterable<string>): void {
    this.byClient.set(clientId, new Set(symbols));
  }

  removeClient(clientId: string): void {
    this.byClient.delete(clientId);
  }

  entries(): IterableIterator<[string, Set<string>]> {
    return this.byClient.entries();
  }

  stats() {
    let subscriptions = 0;
    const watched = new Set<string>();
    for (const set of this.byClient.values()) {
      subscriptions += set.size;
      for (const s of set) watched.add(s);
    }
    return {
      clients: this.byClient.size,
      subscriptions,
      symbolsWatched: watched.size,
    };
  }
}
