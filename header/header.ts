namespace $ {

	export type $yuf_header_rec = Record<string, string | readonly (string | null | undefined)[] | null | undefined >

	export function $yuf_header_assign(target: Headers, rec?: $yuf_header_rec | null) {
		for (let k in rec) {
			const values = rec[k]

			for (const val of Array.isArray(values) ? values : [ values ]) {
				if (val === null || val === undefined) target.delete(k)
				else if (Array.isArray(values)) target.set(k, val)
				else target.append(k, val)
			}
		}

		return target
	}

	export function $yuf_header_normalize(headers: RequestInit['headers'] | $yuf_header_rec | null) {
		if (headers instanceof Headers) return headers
		if (Array.isArray(headers)) return new Headers(headers)
		return $yuf_header_assign(new Headers(), headers)
	}

	export function $yuf_header_merge( main_raw: RequestInit['headers'] | $yuf_header_rec | null | undefined, extra?: typeof main_raw) {
		const main = $yuf_header_normalize(main_raw)
		if ( ! ( extra instanceof Headers) && ! (Array.isArray(extra) ) ) {
			return $yuf_header_assign(new Headers(main), extra)
		}

		return new Headers([
			...main.entries(),
			... extra instanceof Headers ? extra.entries(): extra
		])
	}

	export type $yuf_header_std_rec = {
		id?: string | null
		deadline?: number | null
		client_id?: string | null
		count_prefer?: 'exact' | 'planned' | null
		auth_token?: string | null // null - auth disabled
		content_type?: string | null
		accept?: string | null
		body?: RequestInit['body'] | null
	}

	export function $yuf_header_std(h: $yuf_header_std_rec) {
		const deadline = h.deadline ?? undefined
		const ct = h.content_type
		return {
			'Content-Type': ct ? [ ct ] : ct === undefined ? content_type_from_body(h.body) : undefined,
			'Accept': h.accept ? [ h.accept ] : h.accept === undefined ? 'application/json' : undefined,
			'Authorization': h.auth_token ? `Bearer ${h.auth_token}` : undefined,
			'Range-Unit': h.count_prefer ? 'items' : undefined,
			'Prefer': h.count_prefer ? `count=${h.count_prefer}` : undefined,
			'X-Request-ID': h.id === null ? undefined : ( h.id ?? $mol_guid() ),
			'X-Request-Deadline': deadline ? `${deadline.toFixed(0)}ms` : undefined,
			'X-Client-ID': h.client_id || undefined,
		}
	}

	function content_type_from_body(body: unknown) {
		if ( body instanceof URLSearchParams ) return 'application/x-www-form-urlencoded'
		if ( typeof body === 'string' ) return 'application/json'
		return undefined
	}

}
