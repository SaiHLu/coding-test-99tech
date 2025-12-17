### Firstly, the code is not runnable, I've refactored it to be runnable without any issues.

## The following list are the issues that I've found in the original codes.

- `any` data type for `getPriority` parameter, should use `string`
- Move `getPriority` outside the component as it's pure function 
- Nested `if/else` check in `sortedBalances`, simply return `balancePriority > -99 && balance.amount > 0`
- Unnecessary `if/else` check in `sortedBalances` sort function, simply return `rightPriority - leftPriority`
- Remove `prices` dependency in `sortedBalances`, since the `prices` never used inside the function and it will cause re-calculation of `sortedBalances` when the `prices` changes happen
- Undeclared variable `lhsPriority` in `sortedBalances`
- Inconsistent `FormattedWalletBalance` interface, can extend `WalletBalance` instead of re-writing everything
- Use `useMemo` hook for `formattedBalances` since it's expensive calculation
- Avoid using `index` number for react element key
- `classes.row` is used, but `classes.row` isn't defined
- Unnecessary `props` usage, since I make it as a page instead of component
