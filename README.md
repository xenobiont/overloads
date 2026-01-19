# overload

Create a function called formatValue that formats data differently depending on how it is called.

The function must support exactly three valid call signatures:

✅ Required Call Signatures

1 String input

```ts
formatValue(value: string): string;
```

Returns the string wrapped in double quotes

Example output: "hello"

2 Number input with precision

```ts
formatValue(value: number, precision: number): string;
```

Returns the number formatted to the given number of decimal places

Example output: "3.14"

3 Date input with locale

```ts
formatValue(value: Date, locale: string): string;
```

Returns a localized date string

Example output: "31.12.2025"

🚫 Invalid Calls (Must Produce TypeScript Errors)

```ts
formatValue(true);
formatValue(10);
formatValue('test', 2);
formatValue(new Date());
```
