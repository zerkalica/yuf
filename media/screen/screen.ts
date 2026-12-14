namespace $ {

	export class $yuf_media_screen extends $mol_object {

		static entry(prefix: `${'min' | 'max'}-${'width' | 'height'}`, val: number) {
			return ! val || Number.isNaN(val) || ! Number.isFinite(val)
				? ''
				: `(${prefix}: ${val}px)`
		}

		static width_min(val: number) { return this.entry('min-width', val) }
		static width_max(val: number) { return this.entry('max-width', val) }
		static join(op: string, ops: readonly string[]) { return ops.filter(Boolean).join(` ${op} `) }
		static and(ops: readonly string[]) { return this.join('and', ops) }
		static or(ops: readonly string[]) { return this.join('or', ops) }

		static range(min: number, max: number) { return this.and([ this.width_min(min), this.width_max(max) ]) }

		static ranges() { return {
			pad_lo: [ 481, 767 ],
			pad_hi: [ 768, 1024 ],
			desktop: [ 1025, Infinity ]
		} }

		static less_query(key: keyof ReturnType<typeof this.ranges>) {
			const [ min,  ] = this.ranges()[key]
			return `(max-width: ${min - 1}px)`
		}
		static less(key: keyof ReturnType<typeof this.ranges>) { return this.$.$mol_media.match(this.less_query(key)) }

		static bigger_query(key: Exclude<keyof ReturnType<typeof this.ranges>, 'desktop'>) {
			const [ , max ] = this.ranges()[key]
			return `(min-width: ${max + 1}px)`
		}

		static bigger(key: Exclude<keyof ReturnType<typeof this.ranges>, 'desktop'>) { return this.$.$mol_media.match(this.bigger_query(key)) }
	}
}
