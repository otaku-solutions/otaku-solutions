/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as authAdapter from "../authAdapter.js";
import type * as ideas from "../ideas.js";
import type * as mastra from "../mastra.js";
import type * as playgroundAnalytics from "../playgroundAnalytics.js";
import type * as playgroundAttachments from "../playgroundAttachments.js";
import type * as playgroundCheckpoints from "../playgroundCheckpoints.js";
import type * as playgroundMessages from "../playgroundMessages.js";
import type * as playgroundSessions from "../playgroundSessions.js";
import type * as testimonialInvites from "../testimonialInvites.js";
import type * as testimonials from "../testimonials.js";
import type * as toolConfirmation from "../toolConfirmation.js";
import type * as tutorialVotes from "../tutorialVotes.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  authAdapter: typeof authAdapter;
  ideas: typeof ideas;
  mastra: typeof mastra;
  playgroundAnalytics: typeof playgroundAnalytics;
  playgroundAttachments: typeof playgroundAttachments;
  playgroundCheckpoints: typeof playgroundCheckpoints;
  playgroundMessages: typeof playgroundMessages;
  playgroundSessions: typeof playgroundSessions;
  testimonialInvites: typeof testimonialInvites;
  testimonials: typeof testimonials;
  toolConfirmation: typeof toolConfirmation;
  tutorialVotes: typeof tutorialVotes;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {};
