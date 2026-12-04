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

		@ $mol_mem_key
		static range_match([min, max]: [ min: number, max: number ]) {
			$mol_wire_solid()
			return this.$.$mol_media.match(this.range(min, max))
		}

		static mobile() { return this.range_match([0, 480]) }
		static pad_lo() { return this.range_match([481, 767]) }
		static pad_hi() { return this.range_match([768, 1024]) }
		static desktop() { return this.range_match([1025, Number.POSITIVE_INFINITY]) }
	}
}
