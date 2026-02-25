export abstract class Event<T> {
  constructor(public readonly payload: T) {}

  public serialize(): string {
    return JSON.stringify({
      payload: this.payload,
    });
  }

  public static deserialize<T>(payload: string): Event<T> {
    return JSON.parse(payload) as Event<T>;
  }
}
