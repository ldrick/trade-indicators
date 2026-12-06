import * as R from 'effect/Result';

import { type IndicatorError, type Result } from '../types.js';

/**
 * Convert the internal Effect `Result` into the public `Result`.
 * @internal
 */
export const fromResult = <A>(result: R.Result<A, IndicatorError>): Result<A> =>
	R.isFailure(result)
		? { error: result.failure, ok: false }
		: { ok: true, value: result.success };
