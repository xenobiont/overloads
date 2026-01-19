function formatValue(value: string): string;
function formatValue(value: number, precision: number): string;
function formatValue(value: Date, locale: string): string;

function formatValue(
	value: string | number | Date,
	option?: number | string
): string {
	if (typeof value === 'string') {
		return `"${value}"`;
	}

	if (typeof value === 'number' && typeof option === 'number') {
		return value.toFixed(option);
	}

	if (value instanceof Date && typeof option === 'string') {
		return value.toLocaleDateString(option);
	}

	// Exhaustive safety check
	throw new Error('Invalid arguments passed to formatValue');
}

formatValue('hello'); // => "hello"
formatValue(3.14159, 2); // => "3.14"
formatValue(new Date(), 'de-DE'); // => "31.12.2025"
