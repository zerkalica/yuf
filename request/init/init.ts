namespace $ {
	export type $yuf_request_init = Omit<RequestInit, 'headers'> & {
		headers?: [string, string][] | Headers | $yuf_header_rec | null
	} & $yuf_header_std_rec

	export function $yuf_request_init_merge(
		base?: $yuf_request_init,
		extra?: $yuf_request_init
	): RequestInit {
		const body = extra?.body ?? base?.body
		const method = extra?.method ?? base?.method ?? (body ? 'POST' : 'GET')
		const base_headers = $yuf_header_normalize(base?.headers)
		const headers = ! extra?.headers ? base_headers : $yuf_header_merge(base_headers, extra.headers)
		
		return { ...base, ...extra, method, headers }
	}
}

