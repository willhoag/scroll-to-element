declare function scrollToElement(
  target: string | Element | null,
  options?: scrollToElement.Options
): scrollToElement.Tween | undefined;

declare namespace scrollToElement {
  interface Options {
    offset?: number;
    align?: 'top' | 'middle' | 'bottom';
    ease?: string | ((progress: number) => number);
    duration?: number;
  }

  interface Tween {
    on(event: 'stop' | 'end', listener: (this: Tween) => void): this;
    once(event: 'stop' | 'end', listener: (this: Tween) => void): this;
    off(event?: string, listener?: () => void): this;
    stop(): this;
    duration(ms: number): this;
    ease(fn: NonNullable<Options['ease']>): this;
  }
}

export = scrollToElement;
