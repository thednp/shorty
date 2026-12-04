/** A single User-Agent Client Hints brand entry. */
export declare interface NavigatorUABrand {
  readonly brand: string;
  readonly version: string;
}

/**
 * The User-Agent Client Hints data for the current browser.
 *
 * @see https://github.com/lukewarlow/user-agent-data-types/blob/master/index.d.ts
 */
export declare interface NavigatorUAData {
  readonly brands: NavigatorUABrand[];
  readonly mobile: boolean;
  readonly platform: string;
}

/** A `Navigator` that exposes the User-Agent Client Hints API. */
export declare interface NavigatorUA extends Navigator {
  readonly userAgentData: NavigatorUAData;
}
